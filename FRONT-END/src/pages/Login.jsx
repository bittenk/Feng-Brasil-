import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Para mudar de página
import { useAuth } from '../contexts/AuthContext'; // Seu contexto de login

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Aqui você chama a função de login do seu contexto
    // Por enquanto, estamos simulando um login bem-sucedido
    login({ email, name: 'Administrador Feng' });
    
    // Após o login, ele "empurra" o usuário para a tela de dashboard
    navigate('/dashboard'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-feng-black px-4">
      <div className="max-w-md w-full space-y-8 bg-feng-dark p-10 rounded-2xl border border-feng-gold/30 shadow-2xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-feng-gold">FENG <span className="text-white">BRASIL</span></h2>
          <p className="mt-2 text-gray-400">Gerenciamento de Pedidos</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input 
            type="email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu e-mail" 
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-feng-gold outline-none"
          />
          <input 
            type="password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Sua senha" 
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-feng-gold outline-none"
          />
          <button 
            type="submit"
            className="w-full py-3 bg-feng-red text-white font-bold rounded-lg hover:bg-red-700 transition-all active:scale-95"
          >
            ENTRAR
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;