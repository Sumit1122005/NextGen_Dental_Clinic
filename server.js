const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3010;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Database Initialization using Node v24's built-in sqlite module
const db = new DatabaseSync(path.join(__dirname, 'database.sqlite'));

// Create appointments table
db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    doctor TEXT NOT NULL,
    service TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

/* ==========================================================================
   REST APIs
   ========================================================================== */

// 1. Create a new appointment booking
app.post('/api/appointments', (e, r) => {
  try {
    const { name, email, phone, doctor, service, date, time, message } = e.body;

    // Validation
    if (!name || !email || !phone || !doctor || !service || !date || !time) {
      return r.status(400).json({ 
        success: false, 
        message: 'All fields (Name, Email, Phone, Doctor, Service, Date, Time) are required.' 
      });
    }

    const insertStmt = db.prepare(`
      INSERT INTO appointments (name, email, phone, doctor, service, date, time, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insertStmt.run(name, email, phone, doctor, service, date, time, message || '');

    r.status(201).json({
      success: true,
      message: 'Appointment successfully requested!',
      data: {
        id: result.lastInsertRowid,
        name, email, phone, doctor, service, date, time, message,
        status: 'Pending',
        created_at: new Date().toISOString()
      }
    });
  } catch (err) {
    console.error('Error saving appointment:', err);
    r.status(500).json({ success: false, message: 'Internal server error while saving booking.' });
  }
});

// 2. Fetch all appointments (Admin Panel)
app.get('/api/appointments', (e, r) => {
  try {
    const selectStmt = db.prepare('SELECT * FROM appointments ORDER BY date DESC, time DESC');
    const appointments = selectStmt.all();
    r.json({ success: true, count: appointments.length, data: appointments });
  } catch (err) {
    console.error('Error fetching appointments:', err);
    r.status(500).json({ success: false, message: 'Internal server error fetching bookings.' });
  }
});

// 3. Update appointment status (Admin Panel)
app.put('/api/appointments/:id/status', (e, r) => {
  try {
    const { id } = e.params;
    const { status } = e.body;

    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return r.status(400).json({ success: false, message: 'Invalid appointment status value.' });
    }

    // Check if appointment exists
    const checkStmt = db.prepare('SELECT id FROM appointments WHERE id = ?');
    const exists = checkStmt.all(id);
    if (exists.length === 0) {
      return r.status(404).json({ success: false, message: 'Appointment not found.' });
    }

    const updateStmt = db.prepare('UPDATE appointments SET status = ? WHERE id = ?');
    updateStmt.run(status, id);

    r.json({ success: true, message: `Appointment status updated to ${status}.` });
  } catch (err) {
    console.error('Error updating status:', err);
    r.status(500).json({ success: false, message: 'Internal server error updating booking.' });
  }
});

// 4. AI Chatbot assistant query endpoint
app.post('/api/chatbot', (e, r) => {
  try {
    const { message } = e.body;
    if (!message) {
      return r.status(400).json({ reply: 'I did not receive a message. How can I assist you today?' });
    }

    const cleanMsg = message.toLowerCase().trim();

    // Timings, location, contact queries
    if (cleanMsg.includes('timing') || cleanMsg.includes('hour') || cleanMsg.includes('open') || cleanMsg.includes('close') || cleanMsg.includes('saturday')) {
      return r.json({
        reply: 'Tathastu Dental Clinic is open <strong>Monday through Saturday, from 9:00 AM to 6:00 PM</strong>. We are closed on Sundays. Valet parking is available for all appointments!'
      });
    }

    if (cleanMsg.includes('location') || cleanMsg.includes('address') || cleanMsg.includes('where') || cleanMsg.includes('delhi') || cleanMsg.includes('map')) {
      return r.json({
        reply: 'Our flagship clinic is located at <strong>123 Luxury Avenue, Health District, New Delhi, India 110001</strong>. Complimentary valet parking is available. Would you like to book a visit?'
      });
    }

    if (cleanMsg.includes('contact') || cleanMsg.includes('phone') || cleanMsg.includes('email') || cleanMsg.includes('whatsapp') || cleanMsg.includes('number')) {
      return r.json({
        reply: 'You can reach our concierge desk at <strong>+91 99999 88888</strong> or via email at <strong>contact@tathastudental.com</strong>. You can also click the green WhatsApp icon on the bottom right of the screen for direct chat support!'
      });
    }

    // Direct booking triggers
    const containsBookKeywords = cleanMsg.includes('book') || cleanMsg.includes('appointment') || cleanMsg.includes('schedule') || cleanMsg.includes('reserve');
    
    // Check doctor mentions
    let matchedDoc = '';
    if (cleanMsg.includes('sarah') || cleanMsg.includes('bennett')) matchedDoc = 'Dr. Sarah Bennett';
    else if (cleanMsg.includes('aaron') || cleanMsg.includes('vance')) matchedDoc = 'Dr. Aaron Vance';
    else if (cleanMsg.includes('priya') || cleanMsg.includes('sharma')) matchedDoc = 'Dr. Priya Sharma';

    // Check service mentions
    let matchedSrv = '';
    if (cleanMsg.includes('implant')) matchedSrv = 'Dental Implants';
    else if (cleanMsg.includes('cosmetic') || cleanMsg.includes('veneer') || cleanMsg.includes('smile design') || cleanMsg.includes('bonding')) matchedSrv = 'Cosmetic Dentistry';
    else if (cleanMsg.includes('whitening') || cleanMsg.includes('bleach')) matchedSrv = 'Teeth Whitening';
    else if (cleanMsg.includes('ortho') || cleanMsg.includes('aligner') || cleanMsg.includes('invisalign') || cleanMsg.includes('braces')) matchedSrv = 'Orthodontics';
    else if (cleanMsg.includes('root canal') || cleanMsg.includes('endodontic') || cleanMsg.includes('pain') || cleanMsg.includes('toothache')) matchedSrv = 'Root Canal';
    else if (cleanMsg.includes('general') || cleanMsg.includes('clean') || cleanMsg.includes('scaling')) matchedSrv = 'General Dentistry';

    // Infer service specialty if doctor is known but service is omitted
    if (matchedDoc && !matchedSrv) {
      if (matchedDoc === 'Dr. Sarah Bennett') matchedSrv = 'Cosmetic Dentistry';
      else if (matchedDoc === 'Dr. Aaron Vance') matchedSrv = 'Dental Implants';
      else if (matchedDoc === 'Dr. Priya Sharma') matchedSrv = 'Orthodontics';
    }

    if (containsBookKeywords) {
      return r.json({
        reply: `I would be delighted to open our concierge booking calendar for you. ${matchedDoc ? `I will pre-select ${matchedDoc}` : ''} ${matchedSrv ? `for ${matchedSrv}` : ''}. One moment...`,
        action: 'open_booking_modal',
        doctor: matchedDoc,
        service: matchedSrv
      });
    }

    // Informational queries about services
    if (matchedSrv === 'Dental Implants') {
      return r.json({
        reply: 'Our dental implants are permanent, biocompatible solutions led by **Dr. Aaron Vance** (Harvard Graduate). They restore 100% bite force and feature a lifetime warranty on the titanium implant. Prices start at $1500. Would you like me to book a consultation with Dr. Vance?'
      });
    }
    if (matchedSrv === 'Cosmetic Dentistry') {
      return r.json({
        reply: 'We offer advanced cosmetic veneers and smile design led by **Dr. Sarah Bennett** (NYU Graduate). We design natural, luminous smiles custom-tailored to your face. Prices start at $800 per veneer. Would you like to schedule a smile consultation?'
      });
    }
    if (matchedSrv === 'Orthodontics') {
      return r.json({
        reply: 'We provide Invisalign clear aligners and modern braces led by **Dr. Priya Sharma** (Invisalign Platinum Provider). Clear aligners are virtually invisible and offer comfortable alignment. Prices start at $2000. Would you like to schedule an aligner scan?'
      });
    }
    if (matchedSrv === 'Root Canal') {
      return r.json({
        reply: 'We perform painless root canal therapy utilizing microscopic endodontic tools and 3D imaging, allowing us to salvage natural teeth. Prices start at $400. Are you experiencing dental pain? We can schedule an urgent checkup.'
      });
    }
    if (matchedSrv === 'Teeth Whitening') {
      return r.json({
        reply: 'We offer laser-activated whitening systems that deliver several shades of brightness in a single 60-minute visit. Prices start at $250. Would you like to schedule a session?'
      });
    }

    // Informational queries about doctors
    if (matchedDoc === 'Dr. Sarah Bennett') {
      return r.json({
        reply: '<strong>Dr. Sarah Bennett, DDS, MS</strong> is our Chief Cosmetic Surgeon & Co-Founder. She has 15+ years of experience and is a graduate of NYU College of Dentistry. She specializes in veneers, crowns, and smile makeovers (Available Mon, Wed, Fri).'
      });
    }
    if (matchedDoc === 'Dr. Aaron Vance') {
      return r.json({
        reply: '<strong>Dr. Aaron Vance, DDS, PhD</strong> is our Lead Implantologist & Oral Reconstruction Specialist. Graduate of Harvard School of Dental Medicine, double-board certified with 12+ years experience. He specializes in implants, sinus lifts, and full mouth rehabilitation (Available Tue, Thu, Sat).'
      });
    }
    if (matchedDoc === 'Dr. Priya Sharma') {
      return r.json({
        reply: '<strong>Dr. Priya Sharma, MDS</strong> is our Orthodontist and Invisalign Platinum Provider. Graduate of AIIMS Delhi with 10+ years experience, specializing in children and adult invisible orthodontics (Available Mon, Tue, Thu).'
      });
    }

    if (cleanMsg.includes('doctor') || cleanMsg.includes('dentist') || cleanMsg.includes('team') || cleanMsg.includes('specialist') || cleanMsg.includes('who are')) {
      return r.json({
        reply: 'Tathastu Dental features three world-class specialists: <br><br>1. <strong>Dr. Sarah Bennett</strong> (Cosmetic Specialist - Mon, Wed, Fri)<br>2. <strong>Dr. Aaron Vance</strong> (Implantologist - Tue, Thu, Sat)<br>3. <strong>Dr. Priya Sharma</strong> (Orthodontist - Mon, Tue, Thu)<br><br>Would you like to book a consultation with one of them?'
      });
    }

    if (cleanMsg.includes('price') || cleanMsg.includes('cost') || cleanMsg.includes('fee') || cleanMsg.includes('pricing') || cleanMsg.includes('expensive')) {
      return r.json({
        reply: 'We believe in fee transparency. Starting prices: <br><ul class="list-disc pl-4 mt-2"><li>General Dentistry Exam: $150</li><li>Teeth Whitening: $250</li><li>Root Canal: $400</li><li>Cosmetic Veneers: $800</li><li>Dental Implants: $1500</li><li>Invisalign Aligners: $2000</li></ul><br>Would you like to schedule an appointment for any of these?'
      });
    }

    // Default Fallback
    return r.json({
      reply: 'I am here to guide your dental experience. I can assist you with booking appointments, detailing service prices, explaining doctor credentials, or listing clinic hours. What would you like to know more about?'
    });

  } catch (err) {
    console.error('Chatbot error:', err);
    r.status(500).json({ reply: 'Forgive me, my neural systems are experiencing a brief glitch. Let me reconnect.' });
  }
});

// For any other route, redirect to index.html (fallback)
app.get('*', (e, r) => {
  r.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(` Tathastu Dental - Industry-Level Server Online!`);
  console.log(` Server is running on: http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
