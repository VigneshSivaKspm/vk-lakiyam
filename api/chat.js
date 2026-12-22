import { processChatRequest } from './_chatCore.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  const apiKey = process.env.GROQ_API_KEY || '';
  const preferredModel = process.env.GROQ_MODEL || '';
  const result = await processChatRequest(body, apiKey, preferredModel);
  return res.status(result.status).json(result.payload);
}
