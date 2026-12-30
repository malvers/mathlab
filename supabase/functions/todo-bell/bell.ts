// The DocDo bell (Doc, 30.12.2026: "wenn ich irgendwie eine Glocke drücke, sodass [sie] da dran erinnert wird in der App,
// dass sie da mal reingucken muss") - the handler of the Edge Function todo-bell, kept apart from Deno.serve (index.ts)
// so that the tests run it in node with a fake database and a fake Google.
//
// Who may ring: whoever can READ the share and the item with their own login - the function asks PostgREST with the
// caller's token, so the row-level security of todo_share / todo / todo_guest (Doc's uid only) decides; no uid in here.
// The text comes from the database, never from the request. A surprise (private) is never rung: she does not see it.
// The guest's phones (todo_bell_device), the repeat guard (todo_bell_take) and the log need the service role.
//
// Client contract (POST, Authorization: Bearer <Doc's login token>, apikey: <publishable key>):
//   { list: 'doc' | 'own', id: 123 }   that item (Doc's list or the guest's own one)
//   {}                                 the whole list ("schau mal rein")
//   -> 200 { ok: true, sent: n, devices: m, label }
//   -> 401 no login | 404 no share / no such item | 409 { code: 'locked' | 'not_enabled' | 'surprise' }
//   -> 429 { code: 'again', wait: seconds } | 502 Google refused every phone | 500 a secret is missing
import { parseServiceAccount, seal, sendOne } from './fcm.ts';

export const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
// Doc as the guest knows him on her page (HTML/todo/index.html: OWNER_LABEL)
const OWNER = 'Michi';
const TITLE = OWNER + ' bittet dich, in DocDo reinzuschauen';

function json(obj: unknown, status = 200): Response {
  return new Response(JSON.stringify(obj), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}

/* the item's text for a notification: one line, at most 200 characters */
export function short(text: string): string {
  const t = text.replace(/\s+/g, ' ').trim();
  return t.length > 200 ? t.slice(0, 199) + '…' : t;
}

type Env = (name: string) => string | undefined;

export async function handle(req: Request, env: Env, fetchFn: typeof fetch = fetch): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);

  const auth = req.headers.get('authorization') || '';
  if (!/^Bearer\s+\S+/.test(auth)) return json({ error: 'nicht angemeldet' }, 401);
  const b = await req.json().catch(() => ({}));
  const whole = b.id === undefined || b.id === null;
  const id = Number(b.id);
  const list = b.list === 'own' ? 'own' : 'doc';
  if (!whole && (!Number.isInteger(id) || id <= 0 || (b.list !== 'doc' && b.list !== 'own'))) {
    return json({ error: 'keine gültige Aufgabe' }, 400);
  }

  const url = env('SUPABASE_URL');
  const service = env('SUPABASE_SERVICE_ROLE_KEY');
  const anon = req.headers.get('apikey') || env('SUPABASE_ANON_KEY') || '';
  const sa = parseServiceAccount(env('FCM_SERVICE_ACCOUNT'));
  if (!url || !service) return json({ error: 'SUPABASE_URL / SERVICE_ROLE_KEY fehlt' }, 500);
  if (!sa) return json({ error: 'Secret FCM_SERVICE_ACCOUNT fehlt oder ist kein Service-Account-JSON' }, 500);

  // read with the caller's own token: row-level security decides
  const asCaller = (path: string) => fetchFn(`${url}/rest/v1/${path}`, { headers: { apikey: anon, Authorization: auth } });
  const asService = (path: string, init: RequestInit = {}) => fetchFn(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: service, Authorization: 'Bearer ' + service, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const rows = async (r: Response) => {
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error('nicht angemeldet'), { status: 401 });
    if (!r.ok) throw Object.assign(new Error('Datenbank nicht lesbar (HTTP ' + r.status + ')'), { status: 502 });
    const d = await r.json().catch(() => null);
    return Array.isArray(d) ? d : [];
  };

  try {
    const shares = await rows(await asCaller('todo_share?select=id,label,token_sha256&order=id.asc&limit=1'));
    const share = shares[0];
    if (!share) return json({ error: 'Die Liste ist mit niemandem geteilt' }, 404);
    if (!share.token_sha256) return json({ error: 'Der Zugang ist gesperrt', code: 'locked' }, 409);

    let target = 'list', body = '';
    if (!whole) {
      const found = await rows(await asCaller(list === 'doc'
        ? `todo?id=eq.${id}&select=id,text,private`
        : `todo_guest?id=eq.${id}&share_id=eq.${share.id}&select=id,text`));
      const item = found[0];
      if (!item || typeof item.text !== 'string') return json({ error: 'Aufgabe nicht gefunden' }, 404);
      if (item.private === true) return json({ error: 'Eine Überraschung – die sieht ' + share.label + ' nicht', code: 'surprise' }, 409);
      target = (list === 'doc' ? 'd' : 'o') + item.id;
      body = short(item.text);
    }

    const phones = await rows(await asService(`todo_bell_device?share_id=eq.${share.id}&select=id,fcm_token,key_b64&order=id.asc`));
    if (!phones.length) {
      return json({ error: share.label + ' hat die Glocke noch nicht eingeschaltet', code: 'not_enabled', devices: 0, label: share.label }, 409);
    }

    const tr = await asService('rpc/todo_bell_take', { method: 'POST', body: JSON.stringify({ p_share: share.id, p_target: target }) });
    if (!tr.ok) return json({ error: 'Datenbank (HTTP ' + tr.status + ')' }, 502);
    const take = await tr.json();
    if (!take.ok) return json({ error: 'Eben schon geklingelt', code: 'again', wait: take.wait, devices: phones.length, label: share.label }, 429);

    // the notification: title + the item (empty for the whole list) + which item a tap opens
    const message = JSON.stringify({ t: TITLE, b: body, i: target });
    let sent = 0;
    const gone: number[] = [], failed: string[] = [];
    for (const p of phones) {
      try {
        const box = await seal(p.key_b64, message);
        const r = await sendOne(sa, p.fcm_token, { v: '1', n: box.n, c: box.c }, 'bell-' + target, fetchFn);
        if (r.result === 'sent') sent++;
        else if (r.result === 'gone') gone.push(p.id);
        else failed.push(r.status + (r.detail ? ' ' + r.detail : ''));
      } catch (e) {
        failed.push(String((e as Error).message || e));
      }
    }
    if (gone.length) await asService(`todo_bell_device?id=in.(${gone.join(',')})`, { method: 'DELETE' }).catch(() => null);
    await asService(`todo_bell_log?id=eq.${take.log}`, { method: 'PATCH', body: JSON.stringify({ sent }) }).catch(() => null);

    const devices = phones.length - gone.length;
    if (!sent) {
      return devices
        ? json({ error: 'Google hat nicht zugestellt (' + failed.join(', ') + ')', devices, label: share.label }, 502)
        : json({ error: share.label + 's Gerät ist nicht mehr angemeldet – sie muss die Glocke neu einschalten', code: 'not_enabled', devices: 0, label: share.label }, 409);
    }
    return json({ ok: true, sent, devices, label: share.label });
  } catch (e) {
    const status = (e as { status?: number }).status || 502;
    return json({ error: String((e as Error).message || e) }, status);
  }
}
