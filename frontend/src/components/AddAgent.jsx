import React, { useState } from 'react';
import { apiFetch } from '../services/api';

function AddAgent({ onAdded }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    try {
      await apiFetch('/agents', {
        method: 'POST',
        body: JSON.stringify({ name, email, phone, password })
      });
      setMsg('Agent added');
      setName(''); setEmail(''); setPhone(''); setPassword('');
      if (onAdded) onAdded();
    } catch (e) {
      setMsg(e.message);
    }
  }

  return (
    <form onSubmit={submit} style={{ marginTop: 12 }}>
      <h4>Add Agent</h4>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="+91XXXXXXXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
      <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Add Agent</button>
      {msg && <div style={{ marginTop: 8 }}>{msg}</div>}
    </form>
  );
}

export default AddAgent;
