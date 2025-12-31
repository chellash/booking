import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    base: '/details-remote/',
    plugins: [
        react(),
        federation({
            name: 'details_app',
            filename: 'remoteEntry.js',
            remotes: {
                workflow_app: '/workflow-remote/assets/remoteEntry.js'
            },
            exposes: {
                './OrderDetailsPanel': './src/components/OrderDetailsPanel.jsx',
                './EmptyState': './src/components/EmptyState.jsx'
            },
            shared: ['react', 'react-dom', '@mui/material', 'lucide-react', 'mermaid']
        })
    ],
    build: {
        target: 'esnext' // Needed for top-level await support in federation
    },
    preview: {
        port: 5002,
        strictPort: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
    },
    server: {
        port: 5002,
        strictPort: true
    }
});
