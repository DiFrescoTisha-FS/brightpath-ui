// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    // Essential: Tells Vite to build a library package
    lib: {
      entry: resolve(__dirname, 'src/index.ts'), // The entry file created in Step 2
      name: 'MytCreativeUI',
      fileName: 'mytcreative-ui',
    },
    // Ensures the final package doesn't bundle React/Tailwind/Lucide
    rollupOptions: {
      external: ['react', 'react-dom', 'tailwindcss', 'lucide-react'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'tailwindcss': 'tailwind',
          'lucide-react': 'lucideReact',
        },
      },
    },
  },
});