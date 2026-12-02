import { defineManifest } from '@crxjs/vite-plugin'
import pkg from './package.json'

export default defineManifest({
  manifest_version: 3,
  name: pkg.name,
  description: pkg.description,
  version: pkg.version,
  action: {
  },
  content_scripts: [{
    js: ['src/content.ts'],
    matches: ['https://*/*'],
  }],
})
