import type { Category, Post } from '../lib/cms-client.js';

export default function CategoryView({ category, posts }: { category: Category; posts: Post[] }) {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '40px 20px' }}>
      <a href="/" style={{ fontSize: 13, color: '#666' }}>← Back</a>
      <h1 style={{ marginTop: 16 }}>{category.name}</h1>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 24 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: 16 }}>
            <a href={`/blog/${post.slug}`} style={{ fontWeight: 500, textDecoration: 'none', color: 'inherit' }}>
              {post.title}
            </a>
          </li>
        ))}
      </ul>
      {posts.length === 0 && <p style={{ color: '#666' }}>No posts in this category.</p>}
    </main>
  );
}
