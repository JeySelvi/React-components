export default function Header({ title }) {
  return (
    <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px', textAlign: 'center' }}>
      <h1>{title}</h1>
    </header>
  );
}
