import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Example of API Key Rotation Logic
  // These keys would be set in your Vercel project settings
  const apiKeys = [
    process.env.API_KEY_1,
    process.env.API_KEY_2,
    process.env.API_KEY_3,
  ].filter(Boolean); // Remove undefined/empty keys

  if (apiKeys.length === 0) {
    return res.status(500).json({ error: 'No API keys configured on the server.' });
  }

  let lastError = null;

  // Try keys in sequence
  for (let i = 0; i < apiKeys.length; i++) {
    const currentKey = apiKeys[i];
    try {
      // Simulate an API call using the current key
      // const response = await fetch('https://api.example.com/data', {
      //   headers: { 'Authorization': `Bearer ${currentKey}` }
      // });

      // if (!response.ok) throw new Error(`API call failed with status ${response.status}`);
      // const data = await response.json();

      // For demonstration, we just return success
      return res.status(200).json({
        success: true,
        message: 'API call successful',
        usedKeyIndex: i + 1, // Just to show which key worked (don't expose actual key)
        data: { example: 'This is secure data from the server.' }
      });

    } catch (error) {
      console.error(`Key ${i + 1} failed:`, error);
      lastError = error;
      // Continue to the next key
    }
  }

  // If all keys fail
  return res.status(502).json({
    success: false,
    error: 'All available API keys failed.',
    details: lastError instanceof Error ? lastError.message : 'Unknown error'
  });
}
