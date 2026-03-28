import type { Post } from '../lib/cms-client.js';

export default function HomeView({ posts }: { posts: Post[] }) {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '40px 20px' }}>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: 32, borderBottom: '1px solid #eee', paddingBottom: 24 }}>
            <a href={`/blog/${post.slug}`} style={{ fontSize: 22, fontWeight: 600, textDecoration: 'none', color: 'inherit' }}>
              {post.title}
            </a>
            {post.excerpt && <p style={{ color: '#666', marginTop: 8 }}>{post.excerpt}</p>}
            <time style={{ fontSize: 13, color: '#999' }}>
              {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}
            </time>
          </li>
        ))}
      </ul>
    </main>
  );
}
