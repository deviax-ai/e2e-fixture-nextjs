async function getPosts() {
  // Server component fetch — runs on the Next.js server, not in the
  // browser. The hardcoded URL below is the bug we're seeding for the
  // Deviax fixture matrix.
  const res = await fetch(
    process.env.UPSTREAM_API_URL || "http://localhost:4000/api/posts",
    {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  let posts: { id: number; title: string; body: string }[] = [];
  try {
    posts = await getPosts();
  } catch {
    // Fallback to baked-in posts if upstream is unreachable so the
    // page still renders something during local dev / qa probing.
    posts = [
      {
        id: 1,
        title: "Welcome",
        body: "This is a tiny Next.js blog used as a Deviax fixture.",
      },
      {
        id: 2,
        title: "Server components",
        body: "We fetch on the server. The upstream URL is hardcoded — fix me.",
      },
    ];
  }
  return (
    <main>
      <h1>Next Blog</h1>
      {posts.map((p) => (
        <article key={p.id} style={{ marginBottom: 24 }}>
          <h2>{p.title}</h2>
          <p>{p.body}</p>
        </article>
      ))}
    </main>
  );
}
