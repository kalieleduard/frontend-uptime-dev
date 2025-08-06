import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { execSync } from 'child_process';

function getGitVersion(): string {
    try {
        const latestTag = execSync('git describe --tags --abbrev=0', { encoding: 'utf8' }).trim();
        return latestTag.replace(/^v/, '');
    } catch (error) {
        try {
            const commitHash = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
            return `dev-${commitHash}`;
        } catch (fallbackError) {
            console.warn('Não foi possível obter a versão do Git, usando versão padrão');
            return '1.0.0';
        }
    }
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), visualizer({ filename: 'results/stats.html' })],

    define: {
        APP_VERSION: JSON.stringify(getGitVersion()),
    },

    build: {
        outDir: 'build',
        sourcemap: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    'vendor.common': ['@sentry/browser', 'framer-motion', 'oidc-client-ts'],
                },
            },
        },
    },

    server: {
        port: 3000,
    },

    test: {
        environment: 'jsdom',
        globals: true,
        globalSetup: 'src/__test__/globalSetup.ts',
        setupFiles: 'src/__test__/setupTests.ts',
        restoreMocks: true,
        include: ['**/__test__/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    },
});
