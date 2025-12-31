import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    base: '/workflow-remote/',
    plugins: [
        react(),
        federation({
            name: 'workflow_app',
            filename: 'remoteEntry.js',
            exposes: {
                './WorkflowPanel': './src/components/WorkflowPanel.jsx',
            },
            shared: ['react', 'react-dom', 'mermaid', '@mui/material']
        })
    ],
    build: {
        target: 'esnext' // Needed for top-level await support in federation
    },
    preview: {
        port: 5003,
        strictPort: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
    },
    server: {
        port: 5003,
        strictPort: true
    }
});
