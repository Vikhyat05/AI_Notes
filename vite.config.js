import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  root: ".", // Sets the root directory
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "home.html"), // Set home.html as the entry point
        editor: resolve(__dirname, "editor.html"), // Include editor.html for build
        chat: resolve(__dirname, "chat.html"), // Include chat.html for build
      },
    },
  },
  server: {
    port: 5175,
    open: "/home.html", // Automatically opens home.html when dev server starts
  },
  resolve: {
    alias: {
      "@scripts": resolve(__dirname, "./scripts"),
      "@style": resolve(__dirname, "./style"),
      "@data": resolve(__dirname, "./data"),
    },
  },
});
