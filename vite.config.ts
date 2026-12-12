import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({base: process.env.BASE_PATH || '/', plugins:[react(), VitePWA({registerType:'autoUpdate',includeAssets:['apple-touch-icon.png','icon.svg','favicon.png'],manifest:{name:'moosh — Your everyday, understood',short_name:'moosh',description:'A little space to notice your patterns.',theme_color:'#f5f6f2',background_color:'#f5f6f2',display:'standalone',start_url:'.',scope:'.',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]},workbox:{globPatterns:['**/*.{js,css,html,png,svg,woff2}']}})]});
