// Página Login — tela de login e cadastro em um único componente.
// Usa localStorage para simular autenticação (sem backend real).

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  // loginMode: true = tela de login, false = tela de cadastro.
  const [loginMode, setLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // message guarda o texto e a cor da mensagem de feedback (sucesso ou erro).
  const [message, setMessage] = useState({ text: '', color: '' });
  const navigate = useNavigate();

  // Alterna entre modo login e cadastro ao clicar no link.
  function handleToggle(e) {
    e.preventDefault(); // Evita que o link recarregue a página
    setLoginMode(prev => !prev); // Inverte o booleano
    setMessage({ text: '', color: '' }); // Limpa mensagem anterior
  }

  // Lida com o envio do formulário (tanto login quanto cadastro).
  function handleSubmit(e) {
    e.preventDefault(); // Impede o reload padrão do formulário

    if (loginMode) {
      // === MODO LOGIN ===
      // Busca o usuário salvo no localStorage.
      const user = JSON.parse(localStorage.getItem('user') || 'null');

      // Compara email e senha com os dados salvos.
      if (user && user.email === email && user.password === password) {
        // Login bem-sucedido: salva o usuário logado e redireciona para a home.
        localStorage.setItem('loggedUser', JSON.stringify(user));
        setMessage({ text: 'Login realizado com sucesso!', color: '#3A8DFF' });
        setTimeout(() => navigate('/'), 1200);
      } else {
        setMessage({ text: 'E-mail ou senha incorretos', color: '#ff4444' });
      }
    } else {
      // === MODO CADASTRO ===
      const trimmedName = name.trim(); // Remove espaços extras

      if (!trimmedName) {
        setMessage({ text: 'Digite seu nome', color: '#ff4444' });
        return;
      }

      // Salva os dados do novo usuário no localStorage.
      localStorage.setItem('user', JSON.stringify({ name: trimmedName, email, password }));
      setMessage({ text: 'Conta criada com sucesso! Faça login.', color: '#3A8DFF' });
      // Após cadastro, volta para modo login e limpa os campos.
      setLoginMode(true);
      setName('');
      setEmail('');
      setPassword('');
    }
  }

  return (
    <main>
      <section className="login-area">
        <div className="login-box">
          {/* Título muda dinamicamente conforme o modo */}
          <h1>{loginMode ? 'Entrar' : 'Criar conta'}</h1>
          <form onSubmit={handleSubmit}>
            {/* Campo nome: recebe classe 'hidden' (display:none) no modo login,
                ficando invisível sem ser removido do DOM. */}
            <input
              type="text"
              placeholder="Nome completo"
              className={loginMode ? 'hidden' : ''}
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="E-mail"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Senha"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button type="submit">{loginMode ? 'Entrar' : 'Criar conta'}</button>
          </form>
          {/* Renderização condicional: só mostra a mensagem se message.text não for vazio.
              style={{ color: message.color }} aplica a cor inline (azul = sucesso, vermelho = erro). */}
          {message.text && <p style={{ color: message.color }}>{message.text}</p>}
          {/* Link para alternar entre login/cadastro */}
          <a href="#" onClick={handleToggle}>
            {loginMode ? 'Criar uma conta' : 'Já tenho uma conta'}
          </a>
        </div>
      </section>
    </main>
  );
}
