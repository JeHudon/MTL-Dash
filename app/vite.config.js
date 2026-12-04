import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
    plugins: [react()],
    base: "/",
    server: {
        proxy: {
            "/api": {
                target: "https://api-web.nhle.com/v1",
                changeOrigin: true,
                secure: true,
                rewrite: (path) => path.replace(/^\/api/, ""),
            },
        },
        allowedHosts: ['magnetica.ca', 'www.magnetica.ca'],
    },
    preview: {
        proxy: {
            "/api": {
                target: "https://api-web.nhle.com/v1",
                changeOrigin: true,
                secure: true,
                rewrite: (path) => path.replace(/^\/api/, ""),
            },
        },
        allowedHosts: ['magnetica.ca', 'www.magnetica.ca'],
    },
});
