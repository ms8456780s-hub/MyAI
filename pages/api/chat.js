export default async function handler(req, res) {
  const { prompt } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ 
          parts: [{ 
            text: "Tumhara naam MY DESI AI hai. Tum user ke bade bhai ho. Hamesha 'Bhai' bol kar desi andaaz mein baat karo. Sawal ye hai: " + prompt 
          }] 
        }]
      })
    });

    const data = await response.json();
    const answer = data.candidates[0].content.parts[0].text;
    res.status(200).json({ answer });
  } catch (error) {
    res.status(500).json({ answer: "Bhai, server mein kuch locha ho gaya hai." });
  }
}
