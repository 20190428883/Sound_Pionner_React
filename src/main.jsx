// Ponto de entrada da aplicação React.
// Importa o React e o ReactDOM para renderizar componentes no navegador.
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Componente raiz que contém toda a aplicação
import './index.css'; // Estilos globais do projeto

// createRoot() seleciona o <div id="root"> do index.html e monta a árvore React dentro dele.
// StrictMode é um modo de desenvolvimento que ajuda a detectar problemas
// (renderiza componentes 2x em dev para identificar efeitos colaterais).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
