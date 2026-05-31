// FIXME: hardcoded session secret. Anyone reading the bundle can
// forge tokens. Should be `process.env.SESSION_SECRET`.
const SESSION_SECRET = process.env.SESSION_SECRET || "dev-only-blog-secret-change-me";

const POSTS = [
  { id: 1, title: "Hello", body: "First post." },
  { id: 2, title: "Vibe-coded blogs", body: "Watch out for hardcoded URLs." },
];

export async function GET() {
  return Response.json({ posts: POSTS, secret_len: SESSION_SECRET.length });
}
