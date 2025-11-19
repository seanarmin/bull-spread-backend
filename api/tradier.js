// api/tradier.js
// Vercel Serverless Function for Tradier API

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET and POST
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { endpoint, apiKey, mode = 'sandbox' } = req.query;

    if (!endpoint || !apiKey) {
      return res.status(400).json({ error: 'Missing endpoint or apiKey parameter' });
    }

    // Determine base URL
    const baseUrl = mode === 'production' 
      ? 'https://api.tradier.com' 
      : 'https://sandbox.tradier.com';

    // Make request to Tradier
    const tradierUrl = `${baseUrl}${endpoint}`;
    
    const response = await fetch(tradierUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json'
      }
    });

    const data = await response.json();

    // Return the data
    return res.status(response.status).json(data);

  } catch (error) {
    console.error('Tradier API Error:', error);
    return res.status(500).json({ 
      error: 'Internal server error', 
      message: error.message 
    });
  }
}
