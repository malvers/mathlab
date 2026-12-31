#!/bin/bash
# AEMET OpenData key: from Doc's mail straight into the Supabase secret AEMET_KEY of the Edge Function "wetter-extra".
# The key is never printed, never written to a file and never put on a command line (printf is a shell builtin, the CLI
# reads it from stdin); any error text is masked before it is shown. So it lands neither in a chat, nor in a log, nor in
# the repo. Prints only the key's end date (from the key itself, a JWT, or else the dates written in the mail) for the
# reminder in DocCal. Doc, 22.12.2026: "AEMET auch einbauen, ich melde mich an".
#
#   tools/wetter/aemet-key-to-supabase.sh          # newest mail from AEMET in Mail.app
#
# Needs: Mail.app with the AEMET mail (the key is a long text starting with eyJ), the Supabase CLI logged in
# (supabase login). New AEMET keys run 3 months - run this again with the next key.
set -u
PROJECT=fyfhxzyymmurlaenmzse
mask() { sed -E 's/eyJ[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*/[Schlüssel]/g'; }

# the newest message from AEMET, its text only
body=$(osascript 2>/dev/null <<'OSA'
tell application "Mail"
    set best to missing value
    repeat with m in (messages of inbox whose sender contains "aemet")
        if best is missing value then
            set best to m
        else if date received of m > date received of best then
            set best to m
        end if
    end repeat
    if best is missing value then return ""
    return content of best
end tell
OSA
)
# the key: the longest JWT-shaped text in the mail (three base64url parts)
key=$(printf '%s' "$body" | tr -d '\r' | grep -oE 'eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}' | awk '{ print length, $0 }' | sort -rn | head -1 | cut -d' ' -f2)
# dates written in the mail (e.g. "válida hasta 22/03/2027"), the key itself masked
maildates=$(printf '%s' "$body" | mask | grep -oE '[0-9]{1,2}/[0-9]{1,2}/[0-9]{4}|[0-9]{4}-[0-9]{2}-[0-9]{2}' | sort -u | tr '\n' ' ')
unset body
if [ -z "$key" ]; then echo "Keine AEMET-Mail mit Schlüssel gefunden (Mail.app, Absender enthält „aemet“)."; exit 1; fi

# the end date, from the key's middle part (base64url JSON with "exp")
exp=$(printf '%s' "$key" | cut -d. -f2 | tr '_-' '/+' | python3 -I -c 'import sys,base64,json,datetime
s=sys.stdin.read().strip(); s+="="*(-len(s)%4)
e=json.loads(base64.b64decode(s)).get("exp")
print(datetime.datetime.fromtimestamp(e).strftime("%d.%m.%Y") if e else "")' 2>/dev/null)

err=$(printf 'AEMET_KEY=%s\n' "$key" | supabase secrets set --env-file /dev/stdin --project-ref "$PROJECT" 2>&1 >/dev/null)
rc=$?
unset key
if [ $rc -ne 0 ]; then echo "Setzen fehlgeschlagen: $(printf '%s' "$err" | mask | tail -3)"; exit 1; fi
echo "AEMET-Schlüssel gesetzt (Supabase-Secret AEMET_KEY)."
echo "Gültig bis (laut Schlüssel): ${exp:-steht nicht im Schlüssel}"
echo "Daten in der Mail: ${maildates:-keine}"
