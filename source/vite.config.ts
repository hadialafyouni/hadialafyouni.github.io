import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Everything is inlined into dist/index.html so GitHub Pages only needs that file and the CV.
export default defineConfig({ plugins: [react(), viteSingleFile()] });
