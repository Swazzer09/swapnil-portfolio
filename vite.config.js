import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pg from 'pg'

const { Pool } = pg;

const connectionString = 'postgresql://postgres.ozatmcfelmkclngaihss:Swap%40Shel%401823@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

let pool;
try {
  pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
} catch (e) {
  console.error('Pool initialization error:', e);
}

function supabaseContactPlugin() {
  return {
    name: 'supabase-contact-middleware',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const { name, email, subject, message } = JSON.parse(body || '{}');
              if (!name || !email || !message) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Name, email, and message are required' }));
                return;
              }

              const result = await pool.query(
                `INSERT INTO public.contact_messages (name, email, subject, message)
                 VALUES ($1, $2, $3, $4)
                 RETURNING *;`,
                [name, email, subject || '', message]
              );

              console.log('⚡ New Contact Form Submission Saved to Supabase:', result.rows[0]);
              
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, data: result.rows[0] }));
            } catch (err) {
              console.error('❌ Supabase insertion error:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          });
        } else {
          res.statusCode = 405;
          res.end('Method Not Allowed');
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), supabaseContactPlugin()],
  base: './',
})
