/**
 * Vercel Serverless Function: GET /api/health
 *
 * Confirms the serverless API is reachable and whether RESEND_API_KEY is set,
 * without exposing any secret values.
 */
export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ detail: 'Method not allowed. Use GET.' });
  }

  const key = (process.env.RESEND_API_KEY || '').trim();
  return res.status(200).json({
    status: 'ok',
    app_name: 'Bipin.dev Portfolio API',
    runtime: 'vercel-serverless',
    email_configured: Boolean(key),
  });
}
