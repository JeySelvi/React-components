export default function Button({ label, onClick }) {
  return (
    <button 
      onClick={onClick} 
      style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
    >
      {label}
    </button>
  );
}