import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsxInJsPlugin = () => ({
    name: 'jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
        if (!/\/src\/.*\.js$/.test(id.replace(/\\/g, '/'))) return null;
        return transformWithOxc(code, id, { lang: 'jsx' });
    }
});

const htmlEnvPlugin = () => ({
    name: 'html-env-plugin',
    transformIndexHtml(html, ctx) {
        const isProduction = ctx.bundle != null;
        return html
            .replace('%TITLE_PREFIX%', isProduction ? '' : 'Test - ')
            .replace('%CSP_EVAL%', isProduction ? '' : " 'unsafe-eval'");
    }
});

export default defineConfig({
    plugins: [
        jsxInJsPlugin(),
        react({
            include: /\.(js|jsx)$/
        }),
        htmlEnvPlugin()
    ],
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
    optimizeDeps: {
        rolldownOptions: {
            moduleTypes: {
                '.js': 'jsx'
            }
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
