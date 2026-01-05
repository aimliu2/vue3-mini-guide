import { defineConfig } from 'vitepress'
import sidebar from './sidebar.js'
import navbar from './navbar.js'
import link from './link_icons.js'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Vue3-mini-guide",
  description: "can also be use as Cursor prompt!",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: navbar,
    sidebar: sidebar,
    socialLinks: link
  }
})
