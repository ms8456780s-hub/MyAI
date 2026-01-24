import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askBhai = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setResponse(data.answer);
    } catch (err) {
      setResponse("Bhai, server se connection mein kuch locha hai.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '30px', textAlign: 'center', backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#00ffcc' }}>MY DESI AI 🚀</h1>
      <p style={{ fontStyle: 'italic' }}>"Desi Bhai Mode: ON"</p>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Apne bhai se kuch pucho..." 
        style={{ padding: '15px', width: '85%', borderRadius: '10px', border: 'none', marginBottom: '10px', fontSize: '16px', color: '#000' }} 
      />
      <br />
      <button onClick={askBhai} disabled={loading} style={{ padding: '12px 25px', borderRadius: '25px', border: 'none', backgroundColor: '#00ffcc', fontWeight: 'bold', cursor: 'pointer' }}>
        {loading ? 'Bhai soch raha hai...' : 'Pucho Bhai se'}
      </button>
      <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #333', borderRadius: '15px', backgroundColor: '#111', textAlign: 'left' }}>
        <strong style={{ color: '#00ffcc' }}>MY DESI AI:</strong>
        <p style={{ whiteSpace: 'pre-wrap' }}>{response || "Bhai, sawal pucho tabhi toh jawab milega!"}</p>
      </div>
    </div>
  );
}
