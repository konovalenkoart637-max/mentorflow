import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
    base: "/mentorflow/",
    plugins: [react()],
    build: { copyPublicDir: !isSsrBuild }
}));
