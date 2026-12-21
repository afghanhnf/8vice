import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('react-dom') || id.includes('/react/') || id.includes('\\react\\') || id.includes('scheduler')) {
                            return 'vendor-react';
                        }
                        if (id.includes('axios') || id.includes('/qs/') || id.includes('\\qs\\')) {
                            return 'vendor-axios';
                        }
                        if (id.includes('@inertiajs')) {
                            return 'vendor-inertia';
                        }
                    }
                },
            },
        },
    },
});
