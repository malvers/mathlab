#!/bin/sh
# Offers ~/Documents/docmusik-app/ - only that folder - for download for a few minutes, so the Pixel fetches
# docmusik.apk in Chrome, without a cable and without adb. Prints two links:
#   same Wi-Fi:  http://<Mac in the Wi-Fi>:8799/docmusik.apk
#   tailnet:     http://<Mac's Tailscale IP>:8799/docmusik.apk  (phone anywhere, Tailscale on; tailscaled runs in
#                userspace mode here and hands such connections to this port on the Mac)
# The APK holds no secret (the token is pasted on the phone), so a short open window in the Wi-Fi is fine.
#   sh docmusik-app/apk-teilen.sh [minutes]      default 15, Ctrl-C stops earlier
DIR="$HOME/Documents/docmusik-app"
PORT=8799
MIN=${1:-15}
[ -f "$DIR/docmusik.apk" ] || { echo "kein $DIR/docmusik.apk - erst docmusik-app/build.sh nur-bauen"; exit 1; }
LAN=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)
TS=$(command -v tailscale || echo /opt/homebrew/bin/tailscale)
TSIP=$("$TS" --socket "$HOME/Library/Application Support/de.docalvers.tailscale/tailscaled.sock" ip -4 2>/dev/null | head -1)
[ -n "$LAN" ] && echo "im selben WLAN:  http://$LAN:$PORT/docmusik.apk"
[ -n "$TSIP" ] && echo "über Tailscale:  http://$TSIP:$PORT/docmusik.apk"
echo "offen für $MIN Minuten (Strg-C beendet früher)"
# the APK's own MIME type, so Chrome on Android hands it to the package installer and not to a file viewer
python3 - "$DIR" "$PORT" <<'PY' &
import functools, http.server, sys
d, port = sys.argv[1], int(sys.argv[2])
class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.apk': 'application/vnd.android.package-archive'}
http.server.ThreadingHTTPServer(('0.0.0.0', port), functools.partial(Handler, directory=d)).serve_forever()
PY
PID=$!
trap 'kill $PID 2>/dev/null; echo "Download-Link geschlossen"' EXIT
trap 'exit 0' INT TERM
sleep $((MIN * 60))
