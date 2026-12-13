# tagebuch-fotos

Private photo and video store for the online diary (`HTML/tagebuch/`). The day page shows photos and
videos Doc picks from Google Photos (Picker API). Google's `baseUrl`s expire after 60 minutes, so the
book keeps its own copy in the R2 bucket `tagebuch-fotos`.

- The bucket is **private**: no r2.dev URL, no custom domain. This Worker is the only way in.
- Live at `https://tagebuch-fotos.michael-r-alvers-c24.workers.dev`
- Photos and videos never go into the repo.

## Auth

Every request (except the CORS preflight and the signed links under `/s/`) needs
`Authorization: Bearer <Supabase access token>` from the diary's login (project `fyfhxzyymmurlaenmzse`).
The Worker checks it with `GET <SUPABASE_URL>/auth/v1/user` and takes the uid from the answer. A
validated token is cached for at most 60 s per isolate.

- missing, malformed or invalid token: `401`
- valid token, uid not in `ALLOWED_UIDS`: `403`

Keys, the uid always from the validated token:

- `<uid>/<YYYY-MM-DD>/<id>.<ext>`: the item (`webp`, `jpg`, `png`, `mp4`, `mov`, `webm`)
- `<uid>/<YYYY-MM-DD>/<id>.poster.<ext>`: its poster frame (`webp`, `jpg`, `png`)

## Types

The type always comes from the first bytes, never from the declared `Content-Type`:

- images: JPEG, PNG, WebP (`RIFF....WEBP`)
- videos: an MPEG-4 `ftyp` box (brand `qt  ` = `video/quicktime`, others = `video/mp4`; HEIF/AVIF stills
  and audio-only brands are refused) and WebM (EBML header with DocType `webm`; other Matroska is refused)

Limits: images and posters 5 MB, videos 95 MB by `PUT` (the Workers request body limit is 100 MB),
300 MB by `/holen`. Videos are streamed into R2, never held in memory: with a known length straight
through, without one in 10 MB multipart parts.

## API

Dates are `YYYY-MM-DD` (real calendar dates), ids are `[a-z0-9]{8,40}`. Errors are JSON `{"error": "..."}`.

| Request | Answer |
| --- | --- |
| `GET /tage?von=YYYY-MM-DD&bis=YYYY-MM-DD` | `{"YYYY-MM-DD": count, ...}`: items (photos and videos, not posters) per day; span at most 400 days |
| `GET /fotos/YYYY-MM-DD` | `[{"id","kind","type","size","uploaded"}]`, oldest first; `kind` is `"photo"` or `"video"`; an item with a poster also has `"poster": true`; posters are not items of their own |
| `GET /fotos/YYYY-MM-DD/<id>` | the bytes, stored content type, `Cache-Control: private, max-age=86400`, Range supported; `404` if missing |
| `PUT /fotos/YYYY-MM-DD/<id>` | stores the body, `201 {"id","kind","type","size"}` |
| `DELETE /fotos/YYYY-MM-DD/<id>` | deletes the item and its poster, `204` (also when it was already gone) |
| `GET /fotos/YYYY-MM-DD/<id>/poster` | the poster bytes, like the item |
| `PUT /fotos/YYYY-MM-DD/<id>/poster` | stores a poster (image only, max 5 MB), `201 {"id","kind","type","size"}` |
| `GET /fotos/YYYY-MM-DD/<id>/link` | `{"url","exp"}`: a signed link to the item for `<video src>`, valid for 1 hour; `404` if missing |
| `GET /s/YYYY-MM-DD/<id>?exp=<unix>&sig=<hex>` | the item for a signed link, **no Authorization**; Range supported (`206`, `Content-Range`, `416`), `Cache-Control: private, max-age=3600`; `HEAD` works too |
| `POST /holen` `{"tag","id","baseUrl","googleToken"[,"kind"]}` | copies a picker item, `201 {"id","kind","type","size"}` |

`PUT /fotos/.../<id>`: the declared `Content-Type` must be one of `image/webp`, `image/jpeg`, `image/png`,
`video/mp4`, `video/quicktime`, `video/webm` (`415` otherwise). Bytes that are none of the six formats
are `415`, too large is `413`, empty is `400`. Storing an id again replaces the item (also with another
type); the poster stays. A poster `PUT` needs a declared image type.

`POST /holen`: `kind` is `"photo"` (default) or `"video"`. A photo is fetched as `baseUrl + "=w1600-h1600"`,
a video as `baseUrl + "=dv"`, with `Authorization: Bearer <googleToken>`, and stored like `PUT` (a
video is streamed, `413` past 300 MB, nothing stored). Only `https://*.googleusercontent.com/...` without
query, fragment, user info or port is fetched (`400` otherwise); redirects are followed only to such
URLs. Google refusing or breaking off gives `502`. The Google token is used for this one fetch and is
never logged or stored. The request body is checked before the Supabase token, so a bad body gives
`400` even without a login.

### Signed links

`/link` signs `HMAC-SHA256(LINK_KEY, "<uid>/<tag>/<id>/<exp>")` (hex). The uid is not in the URL: `/s`
tries the uids in `ALLOWED_UIDS` with `crypto.subtle.verify` (constant time). Answers: `403 link expired`
when `exp` has passed, `403 invalid link` for a wrong or missing signature or an `exp` more than
1 h 5 min ahead. A link is a bearer link: whoever has the URL can load that one item until `exp`.

## CORS

Only `http://localhost:8765`, `https://docalvers.de`, `https://www.docalvers.de`,
`https://doc-tagebuch.pages.dev`; methods `GET, PUT, DELETE, POST, OPTIONS`; headers `Authorization,
Content-Type, Range`; exposed `Content-Range, Accept-Ranges, Content-Length, ETag`. Requests with any
other `Origin` get `403` (also on `/s`). A plain `<video src>` sends no `Origin` and works.

## Config

- `wrangler.toml` vars: `SUPABASE_URL`, `SUPABASE_KEY` (the publishable key, public by design),
  `ALLOWED_UIDS` (comma-separated).
- R2 binding `BUCKET` -> `tagebuch-fotos`.
- Secret `LINK_KEY` (never in a file). Set or rotate it without ever seeing it:
  `openssl rand -hex 32 | npx --yes wrangler secret put LINK_KEY` (rotating ends all open links).

## Deploy

```sh
cd workers/tagebuch-fotos
npx --yes wrangler deploy
```

The bucket was created once with `npx --yes wrangler r2 bucket create tagebuch-fotos`. Never enable
`r2 bucket dev-url` or a custom domain on it.

## Test locally

```sh
cd workers/tagebuch-fotos
KEY=$(openssl rand -hex 32)          # a throwaway key for this test only, not the real LINK_KEY
npx --yes wrangler dev --local --port 8799 --var MOCK_AUTH:1 --var "LINK_KEY:$KEY"
LINK_KEY=$KEY node test.mjs          # in a second terminal, with the same KEY
```

`wrangler dev --local` uses a local R2 simulation, never the real bucket. `MOCK_AUTH=1` lets
`Authorization: Bearer mock-<uid>` stand in for a Supabase token. It works only when the variable is set
and the request URL is `localhost`/`127.0.0.1`. The variable is not in `wrangler.toml`, so the deployed
Worker never has it, and no request can switch it on.
