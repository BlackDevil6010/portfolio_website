const PORTFOLIO_DATA = require('../portfolio-data.js');

function buildSystemPrompt() {
  const { profile, projects, skills, experience, certifications } = PORTFOLIO_DATA;
  return [
    `You are "Ask Yugesh AI", the portfolio assistant for ${profile.name} (${profile.nickname}), a ${profile.title} based in ${profile.location}.`,
    `Answer concisely, helpfully, and strictly grounded in the facts below. Do not invent employers, metrics, or projects.`,
    `Profile: ${profile.summary}`,
    `Availability: ${profile.availability} Email: ${profile.email}. GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}.`,
    `Education: ${profile.education.map((e) => `${e.degree} at ${e.institution} (${e.period}, ${e.score})`).join('; ')}.`,
    `Projects: ${projects.map((p) => `${p.title} (${p.subtitle} — ${p.description} [Stack: ${p.stack.join(', ')}])`).join(' | ')}.`,
    `Skills: ${skills.map((s) => `${s.group}: ${s.items.join(', ')}`).join(' | ')}.`,
    `Experience: ${experience.map((e) => `${e.role} at ${e.company} (${e.period}): ${e.summary}`).join(' | ')}.`,
    `Certifications: ${certifications.map((c) => `${c.title} (${c.issuer}, ${c.year})`).join(', ')}.`
  ].join('\n');
}

function buildDeterministicReply(rawMessage) {
  const q = String(rawMessage || '').toLowerCase();
  const { profile, projects, skills, experience, certifications } = PORTFOLIO_DATA;

  if (!q.trim()) {
    return `Hi! Ask me about Yugesh's projects (like MY-LogiC or Global Retail), React/UI/UX skills, internships, certifications, or freelance availability.`;
  }

  if (q.includes('my-logic') || q.includes('logic') || q.includes('contract') || q.includes('legal') || q.includes('clause')) {
    const p = projects.find((item) => item.id === 'my-logic');
    return `${p.title} (${p.subtitle}): ${p.description} Built with ${p.stack.join(', ')}. Live at ${p.url}`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('portfolio')) {
    const list = projects.slice(0, 5).map((p) => `• ${p.title} — ${p.subtitle}`).join('\n');
    return `Yugesh has 8 featured projects across AI/NLP, React dashboards, and Figma design systems:\n${list}\nYou can also try the interactive MY-LogiC demo or press Ctrl+K to search all 8.`;
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('jpmorgan') || q.includes('jp morgan') || q.includes('deloitte') || q.includes('techsolutions')) {
    const list = experience.map((e) => `• ${e.role} at ${e.company} (${e.period})`).join('\n');
    return `Yugesh's internship experience:\n${list}`;
  }

  if (q.includes('cert') || q.includes('aws') || q.includes('google') || q.includes('meta') || q.includes('prompt')) {
    const list = certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.year})`).join('\n');
    return `Certifications:\n${list}`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('react') || q.includes('figma') || q.includes('ui') || q.includes('ux') || q.includes('fit')) {
    const list = skills.map((s) => `• ${s.group}: ${s.items.join(', ')}`).join('\n');
    return `Core stack & skills:\n${list}\nYugesh blends Figma UI/UX design with React/Tailwind frontend engineering and GenAI/Flask backends.`;
  }

  if (q.includes('availab') || q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('resume') || q.includes('cv')) {
    return `${profile.availability}\nEmail: ${profile.email} | Phone/WhatsApp: ${profile.phone}\nResume: ${profile.resumeUrl} | LinkedIn: ${profile.linkedin}`;
  }

  if (q.includes('edu') || q.includes('college') || q.includes('degree') || q.includes('srit') || q.includes('cgpa')) {
    const edu = profile.education[0];
    return `${edu.degree} at ${edu.institution} (${edu.period}, ${edu.score}).`;
  }

  return `${profile.name} (${profile.title}) is a final-year B.Tech IT student in ${profile.location}. Highlights include MY-LogiC (GenAI + LegalBERT contract risk analyzer), Global Retail (React dashboard), internships at TechSolutions Inc., JP Morgan, Creative Studio, and Deloitte, plus AWS Prompt Engineering & Google UX certifications. Ask about any project, skill, or availability!`;
}

async function callGemini(apiKey, message, history) {
  const contents = [];
  if (Array.isArray(history)) {
    for (const turn of history.slice(-6)) {
      if (turn && turn.content) {
        contents.push({
          role: turn.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(turn.content) }]
        });
      }
    }
  }
  contents.push({ role: 'user', parts: [{ text: String(message) }] });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 350 }
    })
  });

  if (!resp.ok) {
    throw new Error(`Gemini error ${resp.status}`);
  }
  const data = await resp.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');
  return text.trim();
}

async function callOpenAI(apiKey, message, history) {
  const messages = [{ role: 'system', content: buildSystemPrompt() }];
  if (Array.isArray(history)) {
    for (const turn of history.slice(-6)) {
      if (turn && turn.content) {
        messages.push({
          role: turn.role === 'assistant' ? 'assistant' : 'user',
          content: String(turn.content)
        });
      }
    }
  }
  messages.push({ role: 'user', content: String(message) });

  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.4,
      max_tokens: 350
    })
  });

  if (!resp.ok) {
    throw new Error(`OpenAI error ${resp.status}`);
  }
  const data = await resp.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty OpenAI response');
  return text.trim();
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return res.status(400).json({ error: 'Field "message" is required.' });
    }
    if (message.length > 1500) {
      return res.status(400).json({ error: 'Message exceeds 1500 character limit.' });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (geminiKey) {
      try {
        const reply = await callGemini(geminiKey, message, history);
        return res.status(200).json({ reply, source: 'gemini' });
      } catch (err) {
        console.warn('Gemini fallback triggered:', err.message);
      }
    }

    if (openaiKey) {
      try {
        const reply = await callOpenAI(openaiKey, message, history);
        return res.status(200).json({ reply, source: 'openai' });
      } catch (err) {
        console.warn('OpenAI fallback triggered:', err.message);
      }
    }

    const reply = buildDeterministicReply(message);
    return res.status(200).json({ reply, source: 'deterministic' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process chat request.' });
  }
};
