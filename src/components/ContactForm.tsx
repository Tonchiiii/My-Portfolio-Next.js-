// src/components/ContactForm.tsx
'use client'; // This is a client component

import { useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(''); // For success/error messages

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });

    if (res.ok) {
      setStatus('Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-gray-800 p-8 rounded-lg">
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-300 mb-2">Name</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-cyan-500" />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-300 mb-2">Email</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-cyan-500" />
      </div>
      <div className="mb-6">
        <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
        <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-cyan-500"></textarea>
      </div>
      <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
        Send Message
      </button>
      {status && <p className="mt-4 text-center text-gray-400">{status}</p>}
    </form>
  );
}