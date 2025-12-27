import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'host',
            remotes: {
                calendar_app: 'http://localhost:5001/assets/remoteEntry.js',
                details_app: 'http://localhost:5002/assets/remoteEntry.js'
            },
            shared: ['react', 'react-dom', '@mui/material', 'lucide-react']
        })
    ],
    build: {
        target: 'esnext'
    },
    preview: {
        port: 5000,
        strictPort: true,
    },
    server: {
        port: 5000,
        strictPort: true
    }
});
