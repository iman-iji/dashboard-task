import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-core",
              test: /node_modules[\\/](?:react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              priority: 40,
            },
            {
              name: "mui",
              test: /node_modules[\\/](?:@mui|@emotion)[\\/]/,
              priority: 30,
            },
            {
              name: "forms",
              test: /node_modules[\\/](?:formik|yup|property-expr|tiny-case|toposort)[\\/]/,
              priority: 25,
            },
            {
              name: "query",
              test: /node_modules[\\/]@tanstack[\\/]/,
              priority: 20,
            },
            {
              name: "rtl-runtime",
              test: /node_modules[\\/](?:stylis|stylis-plugin-rtl)[\\/]/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
});
