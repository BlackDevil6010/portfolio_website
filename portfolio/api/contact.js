const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = 'yugeshdhanasekaran@gmail.com';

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
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ error: 'Please include a message of at least 10 characters.' });
    }
    if (message.length > 4000) {
      return res.status(400).json({ error: 'Message exceeds 4000 character limit.' });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        })
      });

      if (!resp.ok) {
        const errText = await resp.text();
        console.error('Resend API error:', resp.status, errText);
        return res.status(502).json({ error: 'Email delivery service error. Please try email directly.' });
      }

      const result = await resp.json();
      return res.status(200).json({
        ok: true,
        delivered: true,
        mode: 'resend',
        id: result.id || null,
        message: 'Inquiry sent successfully.'
      });
    }

    try {
      const formSubmitResp = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: 'https://yugesh-6010.vercel.app/',
          Origin: 'https://yugesh-6010.vercel.app'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`,
          _replyto: email
        })
      });

      if (formSubmitResp.ok) {
        const fsResult = await formSubmitResp.json().catch(() => ({}));
        if (fsResult && (fsResult.success === 'true' || fsResult.success === true)) {
          return res.status(200).json({
            ok: true,
            delivered: true,
            mode: 'formsubmit',
            message: 'Inquiry sent via FormSubmit (check inbox/spam or confirm activation on first use).'
          });
        }
      }
    } catch (fsErr) {
      console.warn('[portfolio/api/contact] FormSubmit fallback failed:', fsErr.message);
    }

    console.info('[portfolio/api/contact]', {
      name,
      email,
      messagePreview: message.slice(0, 120),
      receivedAt: new Date().toISOString()
    });

    return res.status(200).json({
      ok: true,
      delivered: false,
      mode: 'logged',
      message: 'Saved locally, but no email provider is configured yet (set RESEND_API_KEY on Vercel).'
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process contact submission.' });
  }
};
