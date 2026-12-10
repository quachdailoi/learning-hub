// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Quy trình deploy truyền SITE và BASE qua biến môi trường.
const site = process.env.SITE || 'http://localhost:4321';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'Learning Hub',
      description: 'Ghi chép kỹ thuật cá nhân về bảo mật, xác thực và kiến trúc hệ thống.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Tiếng Việt', lang: 'vi' },
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
          },
        },
      ],
      lastUpdated: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        {
          label: 'Bảo mật & Xác thực',
          items: [{ autogenerate: { directory: 'security' } }],
        },
        {
          label: 'Hướng dẫn ghi chép',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
      ],
    }),
  ],
});
