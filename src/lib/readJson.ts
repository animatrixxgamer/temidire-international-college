/**
 * Read a JSON response without assuming the body is JSON.
 *
 * When a route handler crashes, the host can answer with an empty body or an
 * HTML error page; `res.json()` then throws "Unexpected end of JSON input" and
 * the real problem is hidden. This returns `{}` instead so callers can fall
 * back to a status-based message.
 */
export async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    const text = await res.text();
    if (!text) return {};
    const data: unknown = JSON.parse(text);
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
