import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/EMS/',   // Repo name
  plugins: [react()],
});
