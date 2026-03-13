import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Connexion</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Mot de passe" className="w-full p-3 border rounded-lg" onChange={e => setPassword(e.target.value)} required />
          
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center"><input type="checkbox" className="mr-2"/> Mémoriser 30 jours</label>
            <a href="#" className="text-blue-600 hover:underline">Mot de passe oublié ?</a>
          </div>

          <button className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition">Connexion</button>
        </form>

        <div className="mt-6 space-y-3">
          <button className="w-full border p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50">Continuer avec Google</button>
          <button className="w-full border p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50">Continuer avec Facebook</button>
        </div>
        <p className="mt-4 text-center text-sm">Pas de compte ? <Link to="/register" className="text-blue-600">S'inscrire</Link></p>
      </div>
    </div>
  );
}