import tailwindcss from '@tailwindcss/vite'
import {defineConfig} from 'astro/config'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
 site:'https://systemslab.site',
 vite:{plugins:[tailwindcss()]},
 integrations:[mdx(),react(),sitemap({filter:page=>new URL(page).pathname!=='/certificate/'})],
 devToolbar:{enabled:false}
})
