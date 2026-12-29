const express = require('express');
const fs = require('fs');
const path = require('path');
const siteData = require('./data/siteData');

const app = express();
const PORT = process.env.PORT || 3050;
const ENQUIRIES_FILE = path.join(__dirname, 'data', 'enquiries.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function readEnquiries() {
  try {
    if (!fs.existsSync(ENQUIRIES_FILE)) {
      fs.writeFileSync(ENQUIRIES_FILE, '[]', 'utf8');
      return [];
    }
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Failed to read enquiries:', err.message);
    return [];
  }
}

function saveEnquiry(entry) {
  const enquiries = readEnquiries();
  enquiries.unshift(entry);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), 'utf8');
  return entry;
}

// Primary page routes
app.get('/', (req, res) => {
  if (req.query.tab === 'wedding') return res.redirect('/wedding');
  res.render('index', { site: siteData, activeTab: 'home', page: 'home' });
});

app.get('/corporate', (req, res) => {
  res.render('index', { site: siteData, activeTab: 'corporate', page: 'corporate' });
});

app.get('/wedding', (req, res) => {
  res.render('index', { site: siteData, activeTab: 'wedding', page: 'wedding' });
});

// JSON API: site services metadata
app.get('/api/services', (req, res) => {
  res.json({
    brand: siteData.brand.name,
    corporateSolutions: siteData.corporateSolutions,
    celebrationServices: siteData.celebrations.services
  });
});

// JSON API: submit enquiry
app.post('/api/enquiries', (req, res) => {
  const { name, phone, eventType, eventDate, guests, message } = req.body || {};

  const cleanName = String(name || '').trim();
  const cleanPhone = String(phone || '').trim();
  const cleanType = String(eventType || 'Corporate Event').trim();
  const cleanDate = String(eventDate || '').trim();
  const cleanGuests = String(guests || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || cleanName.length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Please enter your full name.'
    });
  }

  const digits = cleanPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid 10-digit mobile number.'
    });
  }

  const enquiry = saveEnquiry({
    id: `KNE-${Date.now().toString(36).toUpperCase()}`,
    name: cleanName,
    phone: cleanPhone,
    eventType: cleanType,
    eventDate: cleanDate || 'Flexible',
    guests: cleanGuests || 'Not specified',
    message: cleanMessage,
    createdAt: new Date().toISOString()
  });

  return res.status(201).json({
    success: true,
    message: `Thank you, ${cleanName}! Our Indore event specialists will call you shortly.`,
    enquiry
  });
});

// JSON API: list submitted enquiries
app.get('/api/enquiries', (req, res) => {
  const enquiries = readEnquiries();
  res.json({ count: enquiries.length, enquiries });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'kesari-nandan-events', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Kesari Nandan Events server running at http://localhost:${PORT}`);
});
