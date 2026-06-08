import { useState } from 'react';
import Button from './Button';

export default function Form() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! A message was sent to: ${email}`);
    setEmail(""); // Clears the form after submission
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '30px 0', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <h3>Subscribe to Newsletter</h3>
      <input 
        type="email" 
        placeholder="Enter your email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: '10px', width: '70%', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        required
      />
      <Button label="Subscribe" type="submit" />
    </form>
  );
}