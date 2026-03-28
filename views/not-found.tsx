export default function NotFoundView() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 64, margin: 0, color: '#ddd' }}>404</h1>
      <p style={{ color: '#666' }}>Page not found.</p>
      <a href="/" style={{ color: '#333' }}>← Home</a>
    </main>
  );
}
