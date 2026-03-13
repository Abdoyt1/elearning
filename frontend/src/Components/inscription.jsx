import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({ nom: '', prenom: '', email: '', password: '', date: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      alert("Compte créé ! Connectez-vous.");
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Inscription</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Nom" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, nom: e.target.value})} required />
            <input type="text" placeholder="Prénom" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, prenom: e.target.value})} required />
          </div>
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" onChange={e => setFormData({...formData, email: e.target.value})} required />
          <input type="password" placeholder="Mot de passe" className="w-full p-3 border rounded-lg" onChange={e => setFormData({...formData, password: e.target.value})} required />
          <input type="date" className="w-full p-3 border rounded-lg text-gray-500" onChange={e => setFormData({...formData, date: e.target.value})} required />
          
          <button className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition">S'inscrire</button>
        </form>
        <p className="mt-4 text-center text-sm">Déjà un compte ? <Link to="/connect" className="text-blue-600">Se connecter</Link></p>
      </div>
    </div>
  );
}