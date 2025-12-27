import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'calendar_app',
            filename: 'remoteEntry.js',
            exposes: {
                './Header': './src/components/Header.jsx',
                './CalendarPanel': './src/components/CalendarPanel.jsx',
                './StatsPanel': './src/components/StatsPanel.jsx',
                './constants': './src/constants.js'
            },
            shared: ['react', 'react-dom', '@mui/material', 'lucide-react']
        })
    ],
    build: {
        target: 'esnext'
    },
    preview: {
        port: 5001,
        strictPort: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
    },
    server: {
        port: 5001,
        strictPort: true
    }
});
