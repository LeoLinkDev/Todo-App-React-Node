import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
/** @type {import('vite').UserConfig} */ //use IDE's intellisense
export default defineConfig({
  base: process.env.PAGES_BASE_PATH
    ? `${process.env.PAGES_BASE_PATH.replace(/\/+$/, '')}/`
    : '/',
  plugins: [react()],
})
