import Button from './Button';

export default function Card({ title, description }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', marginBottom: '15px' }}>
      <h3>{title}</h3>
      <p>{description}</p>
      <Button label="View Details" onClick={() => alert(`Opening ${title}`)} />
    </div>
  );
}