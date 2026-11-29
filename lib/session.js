// Minimal stand-in session helper for the demo repo.
export async function getSession(req) {
  const token = req.headers.authorization;
  if (!token) return null;
  return { userId: "demo-user", token };
}
