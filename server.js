require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const app     = express();

app.use(cors());
app.use(express.json());

// Serve the frontend (index.html) from the same folder
app.use(express.static(path.join(__dirname)));

// ── Payment routes (/api/payment/...)
// NOTE: payment.js is in the same directory, NOT in a 'routes' subfolder
const paymentRouter = require('./payment');
app.use('/api/payment', paymentRouter);

// ── Eligibility / courses endpoint
const { getEligibleCourses } = require('./eligibility');
app.post('/api/courses/eligible', (req, res) => {
  const { meanGrade, subjectGrades } = req.body;
  if (!meanGrade || !subjectGrades) {
    return res.status(400).json({ error: 'meanGrade and subjectGrades required.' });
  }
  const result = getEligibleCourses({ meanGrade, subjectGrades });
  res.json(result);
});

// ── Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'KUCCPS Career Guide API',
    payheroConfigured: !!(
      process.env.PAYHERO_USERNAME &&
      process.env.PAYHERO_PASSWORD &&
      process.env.PAYHERO_CHANNEL_ID &&
      process.env.CALLBACK_URL
    ),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`KUCCPS API running on http://localhost:${PORT}`));
