export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { question, document } = req.body;
  if (!question || !document) return res.status(400).json({ error: 'Missing question or document' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API key not configured' });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 600,
        system: 'You are a senior financial analyst. Answer questions about the provided financial document precisely and concisely. Always cite specific numbers when available. Be direct and professional. Answer in the same language as the question.',
        messages: [{
          role: 'user',
          content: `Document:\n${document}\n\nQuestion: ${question}`,
        }],
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API error');

    return res.status(200).json({ answer: data.content[0].text });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
