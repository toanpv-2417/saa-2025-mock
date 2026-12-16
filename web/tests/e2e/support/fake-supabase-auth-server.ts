import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import {
  FAKE_AUTH_PORT,
  FAKE_USER,
  fakeSession,
  UNAVAILABLE_ACCESS_TOKEN,
  NO_AVATAR_ACCESS_TOKEN,
  VALID_ACCESS_TOKEN,
  VALID_AUTH_CODE,
  VALID_REFRESH_TOKEN,
} from "./fake-auth-session";

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  let body = "";
  for await (const chunk of request) body += chunk;
  try {
    return JSON.parse(body || "{}");
  } catch {
    return {};
  }
}

function send(response: ServerResponse, status: number, body?: unknown) {
  response.writeHead(status, { "content-type": "application/json", "access-control-allow-origin": "*" });
  response.end(body === undefined ? undefined : JSON.stringify(body));
}

const invalidGrant = { error: "invalid_grant", error_description: "Invalid credentials", code: "invalid_grant" };

async function handle(request: IncomingMessage, response: ServerResponse) {
  const url = new URL(request.url ?? "/", `http://localhost:${FAKE_AUTH_PORT}`);

  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "*",
      "access-control-allow-methods": "GET,POST,OPTIONS",
    });
    return response.end();
  }

  if (url.pathname === "/auth/v1/authorize") {
    const redirectTo = new URL(url.searchParams.get("redirect_to") ?? "");
    redirectTo.searchParams.set("code", VALID_AUTH_CODE);
    response.writeHead(302, { location: redirectTo.toString() });
    return response.end();
  }

  if (url.pathname === "/auth/v1/user") {
    if (request.headers.authorization === `Bearer ${UNAVAILABLE_ACCESS_TOKEN}`) {
      return send(response, 503, { code: 503, msg: "service unavailable" });
    }
    const authorized = [VALID_ACCESS_TOKEN, NO_AVATAR_ACCESS_TOKEN].some(
      (token) => request.headers.authorization === `Bearer ${token}`,
    );
    return authorized ? send(response, 200, FAKE_USER) : send(response, 401, { code: 401, msg: "invalid JWT" });
  }

  if (url.pathname === "/auth/v1/token") {
    const body = await readJson(request);
    const grant = url.searchParams.get("grant_type");
    const pkceOk = grant === "pkce" && body.auth_code === VALID_AUTH_CODE && Boolean(body.code_verifier);
    const refreshOk = grant === "refresh_token" && body.refresh_token === VALID_REFRESH_TOKEN;
    return pkceOk || refreshOk ? send(response, 200, fakeSession()) : send(response, 400, invalidGrant);
  }

  if (url.pathname === "/auth/v1/logout") return send(response, 204);

  send(response, 404, { error: "not_found" });
}

export function startFakeSupabaseAuthServer(): Promise<() => Promise<void>> {
  const server = createServer((request, response) => {
    handle(request, response).catch(() => send(response, 500, { error: "fake_server_error" }));
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(FAKE_AUTH_PORT, "localhost", () => {
      resolve(() => new Promise<void>((done) => server.close(() => done())));
    });
  });
}
