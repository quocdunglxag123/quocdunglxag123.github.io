import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/' is for a GitHub user site (repo named <username>.github.io), served at the domain root.
// For a project site (https://<username>.github.io/<repo>/) set VITE_BASE=/<repo>/ when building.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
