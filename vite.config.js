import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function htmlTransformPlugin() {
    let isProduction = false;
    return {
        name: 'html-transform',
        configResolved(config) {
            isProduction = config.mode === 'production';
        },
        transformIndexHtml(html) {
            const title = isProduction
                ? 'Nick Sneed | Web Developer & Designer'
                : 'Test - Nick Sneed | Web Developer & Designer';
            const csp = isProduction
                ? `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://fdo.rocketlaunch.live/;">`
                : `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://fdo.rocketlaunch.live/;">`;
            return html
                .replace('<title>Nick Sneed | Web Developer & Designer</title>', `<title>${title}</title>`)
                .replace('</head>', `    ${csp}\n</head>`);
        }
    };
}

export default defineConfig({
    plugins: [react(), htmlTransformPlugin()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src')
        }
    },
    css: {
        modules: {
            generateScopedName: '[name]__[local]--[hash:base64:5]'
        }
    },
    build: {
        outDir: 'dist',
        sourcemap: true
    },
    server: {
        port: 3000,
        open: false,
        allowedHosts: ['nickpc']
    },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './vitest.setup.js'
    }
});
