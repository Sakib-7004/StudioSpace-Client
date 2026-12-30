import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
export const categories = ["Photo Studio", "Film Stage", "Podcast Lounge", "Music Suite", "Workshop"];

export async function api(path, method = "GET", body) {
  const send = () => fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  let res = await send();
  if (res.status === 401) {
    // get a fresh JWT cookie, then try once more
    await fetch("/api/jwt", { method: "POST" });
    res = await send();
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
