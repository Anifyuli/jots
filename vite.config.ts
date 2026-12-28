import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { posts } from './scripts/posts.ts'

// https://vite.dev/config/
export default defineConfig({
    base: '/jots/',
    define: { __BUILD_YEAR__: new Date().getFullYear() },
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
    plugins: [
        posts(),
        tailwindcss(),
        react(),
        babel({ presets: [reactCompilerPreset()] }),
    ],
})
