const express = require('express');
const router = express.Router();
const axios = require('axios');

// ─────────────────────────────────────────
// CONFIG — set these in your .env file
// ─────────────────────────────────────────
const PAYHERO_API_URL  = 'https://backend.payhero.co.ke/api/v2/payments';
const PAYHERO_USERNAME = process.env.PAYHERO_USERNAME || '';
const PAYHERO_PASSWORD = process.env.PAYHERO_PASSWORD || '';
const CHANNEL_ID       = process.env.PAYHERO_CHANNEL_ID || 0;
const CALLBACK_URL     = process.env.CALLBACK_URL || '';
const AMOUNT           = parseInt(process.env.PAYMENT_AMOUNT) || 1;

// Warn on startup if credentials missing
const isConfigured = PAYHERO_USERNAME && PAYHERO_PASSWORD && CHANNEL_ID && CALLBACK_URL;
if (!isConfigured) {
  console.warn('⚠️  PayHero not fully configured. Running in DEMO mode.');
  console.warn('    Set PAYHERO_USERNAME, PAYHERO_PASSWORD, PAYHERO_CHANNEL_ID, CALLBACK_URL in .env');
}

// ─────────────────────────────────────────
// In-memory store  (use a DB in production)
// ─────────────────────────────────────────
const paymentStore = {};
const SESSION_TTL_MS = 60 * 60 * 1000; // 1 hour

setInterval(() => {
  const now = Date.now();
  for (const [id, p] of Object.entries(paymentStore)) {
    if (now - p.createdAt > SESSION_TTL_MS) delete paymentStore[id];
  }
}, 30 * 60 * 1000);

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────
function getBasicAuth() {
  return 'Basic ' + Buffer.from(`${PAYHERO_USERNAME}:${PAYHERO_PASSWORD}`).toString('base64');
}

function formatPhone(phone) {
  let p = phone.replace(/\s+/g, '');
  if (p.startsWith('+')) p = p.slice(1);
  if (p.startsWith('0'))  p = '254' + p.slice(1);
  return p;
}

// ─────────────────────────────────────────
// POST /api/payment/initiate
// ─────────────────────────────────────────
router.post('/initiate', async (req, res) => {
  const { phone, sessionId } = req.body;
  if (!phone || !sessionId) {
    return res.status(400).json({ success: false, message: 'Phone and sessionId are required.' });
  }

  const formattedPhone = formatPhone(phone);
  const paymentRef = `KUCCPS-${sessionId}-${Date.now()}`;

  // ── DEMO MODE ───────────────────────────
  if (!isConfigured) {
    paymentStore[sessionId] = {
      status: 'pending', phone: formattedPhone, ref: paymentRef,
      demo: true, createdAt: Date.now(),
    };
    return res.json({
      success: true, demo: true,
      message: 'Demo mode active. Use "Confirm Demo Payment" to simulate success.',
      reference: paymentRef, sessionId,
    });
  }

  // ── LIVE MODE ───────────────────────────
  try {
    const payload = {
      amount: AMOUNT,
      phone_number: formattedPhone,
      channel_id: parseInt(CHANNEL_ID),
      provider: 'm-pesa',
      external_reference: paymentRef,
      customer_name: 'KUCCPS Student',
      callback_url: CALLBACK_URL,
    };

    const response = await axios.post(PAYHERO_API_URL, payload, {
      headers: { Authorization: getBasicAuth(), 'Content-Type': 'application/json' },
      timeout: 20000,
    });

    paymentStore[sessionId] = {
      status: 'pending', phone: formattedPhone, ref: paymentRef,
      payheroRef: response.data?.reference || null,
      createdAt: Date.now(),
    };

    return res.json({
      success: true, demo: false,
      message: 'STK Push sent! Enter your M-Pesa PIN on your phone.',
      reference: paymentRef, sessionId,
    });

  } catch (err) {
    console.error('PayHero initiate error:', err.response?.data?.message || err.message);
    // Graceful fallback to demo
    paymentStore[sessionId] = {
      status: 'pending', phone: formattedPhone, ref: paymentRef,
      demo: true, createdAt: Date.now(),
    };
    return res.json({
      success: true, demo: true,
      message: 'Payment gateway temporarily unavailable. Demo mode activated.',
      reference: paymentRef, sessionId,
    });
  }
});

// ─────────────────────────────────────────
// POST /api/payment/callback  (PayHero webhook)
// ─────────────────────────────────────────
router.post('/callback', (req, res) => {
  const data = req.body;
  console.log('PayHero Callback:', JSON.stringify(data));

  const ref =
    data.external_reference || data.ExternalReference ||
    data.externalReference  || null;

  if (ref) {
    for (const [sessionId, payment] of Object.entries(paymentStore)) {
      if (payment.ref === ref) {
        const rawStatus  = (data.status  || data.Status  || '').toString().toUpperCase();
        const resultCode = (data.ResultCode ?? data.result_code ?? '').toString();
        const isSuccess  = rawStatus === 'SUCCESS' || rawStatus === 'COMPLETED' || resultCode === '0';
        paymentStore[sessionId].status = isSuccess ? 'success' : 'failed';
        console.log(`Session ${sessionId} → ${paymentStore[sessionId].status}`);
        break;
      }
    }
  }
  res.json({ success: true });
});

// ─────────────────────────────────────────
// GET /api/payment/status/:sessionId
// ─────────────────────────────────────────
router.get('/status/:sessionId', (req, res) => {
  const payment = paymentStore[req.params.sessionId];
  if (!payment) return res.json({ status: 'not_found' });
  res.json({ status: payment.status, demo: payment.demo || false });
});

// ─────────────────────────────────────────
// POST /api/payment/demo-confirm/:sessionId
// ─────────────────────────────────────────
router.post('/demo-confirm/:sessionId', (req, res) => {
  const payment = paymentStore[req.params.sessionId];
  if (!payment) return res.status(404).json({ success: false, message: 'Session not found.' });
  payment.status = 'success';
  res.json({ success: true, message: 'Demo payment confirmed!' });
});

module.exports = router;
