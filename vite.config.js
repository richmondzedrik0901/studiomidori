import { defineConfig } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    {
      name: 'shop-social-previews',
      // Social crawlers need the correct domain in the initial HTML, before JS runs.
      async writeBundle({ dir }) {
        for (const page of ['index', 'order']) {
          const html = await readFile(resolve(dir, page + '.html'), 'utf8');
          const shopHtml = html.replaceAll('https://studio-midori.vercel.app/', 'https://www.studiomidori.shop/');
          await writeFile(resolve(dir, 'shop-' + page + '.html'), shopHtml);
        }
      },
    },
    {
      name: 'admin-route-rewrite',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url || '';
          const [pathname, search] = url.split('?');
          if (pathname === '/admin' || pathname === '/admin/') {
            req.url = '/admin.html' + (search ? `?${search}` : '');
          } else if (pathname === '/order' || pathname === '/order/') {
            req.url = '/order.html' + (search ? `?${search}` : '');
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        order: resolve(import.meta.dirname, 'order.html'),
        admin: resolve(import.meta.dirname, 'admin.html')
      }
    }
  }
});
