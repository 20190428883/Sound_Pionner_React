// Configuração do Vite — ferramenta de build e servidor de desenvolvimento.
// O plugin @vitejs/plugin-react habilita o suporte a JSX, Fast Refresh
// (atualização instantânea ao salvar) e outras funcionalidades do React.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
