import type { Post } from '../lib/cms-client.js';

export default function PostView({ post }: { post: Post }) {
  const content = typeof post.content === 'string' ? post.content : JSON.stringify(post.content);
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '40px 20px' }}>
      <a href="/" style={{ fontSize: 13, color: '#666' }}>← Back</a>
      <h1 style={{ marginTop: 16 }}>{post.title}</h1>
      {post.excerpt && <p style={{ color: '#666', fontSize: 16 }}>{post.excerpt}</p>}
      <time style={{ fontSize: 13, color: '#999' }}>
        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}
      </time>
      <article style={{ marginTop: 32, lineHeight: 1.7 }}>
        <p style={{ whiteSpace: 'pre-wrap' }}>{content}</p>
      </article>
    </main>
  );
}
