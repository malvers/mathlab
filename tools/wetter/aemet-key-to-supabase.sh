#!/bin/bash
# AEMET OpenData key: from Doc's mail straight into the Supabase secret AEMET_KEY of the Edge Function "wetter-extra".
# The key is never printed, never written to a file and never put on a command line (the CLI reads it from stdin), so it
# lands neither in a chat, nor in a log, nor in the repo. Prints only the key's end date (from the key itself, a JWT) for
# the reminder in DocCal. Doc, 22.12.2026: "AEMET auch einbauen, ich melde mich an".
#
#   tools/wetter/aemet-key-to-supabase.sh          # newest mail from AEMET in Mail.app
#
# Needs: Mail.app with the AEMET mail ("AEMET OpenData", the key is a long text starting with eyJ), the Supabase CLI
# logged in (supabase login). New AEMET keys run 3 months - run this again with the next key.
set -u
PROJECT=fyfhxzyymmurlaenmzse

# the newest message from AEMET, its text only
body=$(osascript <<'OSA'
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
key=$(printf '%s' "$body" | grep -oE 'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+' | head -1)
unset body
if [ -z "$key" ]; then echo "Keine AEMET-Mail mit Schlüssel gefunden."; exit 1; fi

# the end date, from the key's middle part (base64url JSON with "exp")
exp=$(printf '%s' "$key" | cut -d. -f2 | tr '_-' '/+' | python3 -c 'import sys,base64,json,datetime
s=sys.stdin.read().strip(); s+="="*(-len(s)%4)
e=json.loads(base64.b64decode(s)).get("exp")
print(datetime.datetime.fromtimestamp(e).strftime("%d.%m.%Y") if e else "unbekannt")' 2>/dev/null)

printf 'AEMET_KEY=%s\n' "$key" | supabase secrets set --env-file /dev/stdin --project-ref "$PROJECT" >/dev/null || { unset key; echo "Setzen fehlgeschlagen (supabase login?)."; exit 1; }
unset key
echo "AEMET-Schlüssel gesetzt (Supabase-Secret AEMET_KEY). Gültig bis: ${exp:-unbekannt}"
