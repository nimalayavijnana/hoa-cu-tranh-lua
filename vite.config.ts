import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH: "/" (tên miền riêng hoặc user.github.io) hoặc "/ten-repo/" (GitHub Pages dạng project).
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react()] });
