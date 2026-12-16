# Run the UI and the data server apart

The app normally runs on one computer: the page and the data server share one origin, `127.0.0.1`. You can also put the page on a
static host (Cloudflare Pages, Netlify, any web server) and keep the data server at another address, for example behind a Cloudflare
Tunnel or on a small VPS:

```
browser ──https://app.example.com──▶ the UI (static files)
        └─https://api.example.com──▶ the data server ──▶ qwerty.db
```

Every call already goes to `/api/...`, so the only things to set are the address of the data server in the page, and an access token
the page has to present.

## 1. Build the UI with the address of the data server

```bash
VITE_API_URL=https://api.example.com yarn build
```

Upload the `build` folder to the static host. `VITE_API_URL` is read at build time, so build again whenever the address changes.
Leave it unset for the normal one-origin setup.

## 2. Make a token

```bash
openssl rand -hex 32
```

The token is at least 32 characters. Keep it somewhere safe: it is the only thing standing between the internet and your data.

## 3. Start the data server

```bash
QWERTY_API_TOKEN=<the token> \
QWERTY_ALLOWED_ORIGINS=https://app.example.com \
QWERTY_PUBLIC_HOSTS=api.example.com \
yarn stable:start
```

| Setting                  | What it does                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `QWERTY_API_TOKEN`       | The token every `/api` request must carry. Required as soon as the server is not on loopback.              |
| `QWERTY_ALLOWED_ORIGINS` | The pages allowed to call the server from another origin, comma separated, each an exact origin.           |
| `QWERTY_PUBLIC_HOSTS`    | The hostnames a request may name in its `Host` header, comma separated. A tunnel forwards the public name. |
| `QWERTY_HOST`            | The address to listen on. Only needed on a VPS; a tunnel connects to `127.0.0.1`, so leave it out there.   |

A Cloudflare Tunnel already sends `api.example.com` as the `Host` header, so `QWERTY_PUBLIC_HOSTS` is enough. A VPS that serves the
server directly needs `QWERTY_HOST=0.0.0.0` as well, and a reverse proxy in front of it.

The same settings have flags, except the token: `--host`, `--allow-origin`, `--public-host`. The token has no flag on purpose, since
a flag would show in the process list. With no token, no allowed origin and no public host, the server behaves exactly as before:
loopback only, no token.

The server prints what it is doing at start-up, never the token itself:

```
Data server (stable) is serving /Users/you/qwerty-data at http://127.0.0.1:4173
Access token required for /api (QWERTY_API_TOKEN)
Allowed origins: https://app.example.com
Public hosts: api.example.com
```

## 4. Enter the token once per browser

Open the page. It says "This data server needs an access token" and asks for it. Paste the token and press **Connect**. It is kept in
that browser's `localStorage` and sent with every request from then on. Another browser, or a browser whose data was cleared, asks
again.

## 5. The MCP server

An agent that works on the data through [the MCP server](mcp.md) needs the same token:

```bash
QWERTY_URL=https://api.example.com QWERTY_API_TOKEN=<the token> node_modules/.bin/vite-node -c vitest.config.ts server/mcp/cli.ts
```

Without the token the data server answers `401` and the MCP server says so.

## Security notes

- **Never expose the server without the token.** The token is the only authentication: anyone who has it can read and change every
  word record, card and set, and can use the AI quota of the computer that runs the server.
- **The token lives in this browser's `localStorage`.** Any script running on the page can read it, so keep the UI free of third-party
  scripts. It is not sent to the static host: only requests to the data server carry it.
- **The live-update stream carries the token in its URL.** `EventSource` cannot send headers, so `/api/events?access_token=...` is
  used, and a URL can end up in a proxy's access log. Keep those logs private, or keep the stream on a network you trust.
- **Serve the UI over HTTPS.** A page on `https://` can only call `https://`, and a token sent over plain HTTP can be read on the way.
- **A token is not a user account.** There is one token and no per-person permissions: everyone who has it shares the same data.
