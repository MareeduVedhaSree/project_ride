
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// // https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react()],
//  base: "/Project_Ridesharing/",
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Dev: use "/" so you open just http://localhost:5173/
  // Build: use "/Project_Ridesharing/" for nginx/K8s
  base: mode === "production" ? "/Project_Ridesharing/" : "/",
}));
