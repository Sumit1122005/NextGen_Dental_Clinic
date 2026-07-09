# Tathastu Dental Clinic - Multi-Page Web Application

An industry-grade, fully functional web application for **Tathastu Dental Clinic**, engineered to evoke a sense of *"Clinical Excellence wrapped in Concierge Luxury"*. This project has been upgraded from a static landing page to a multi-page architecture powered by a Node.js Express backend and a native SQLite database.

---

## 🛠️ Technology Stack

* **Frontend**: HTML5, Vanilla CSS, Tailwind CSS (via CDN), Google Fonts (*Plus Jakarta Sans*), Material Symbols Outlined.
* **Backend**: Node.js (v24+ / v22.5+), Express.js.
* **Database**: Native SQLite (`node:sqlite`), requiring zero binary compilation or external software installation.

---

## 📁 Project Structure

```
nextgen_dental/
├── package.json          # NPM configuration, dependencies & start scripts
├── server.js             # Express server, SQLite schema & REST endpoints
├── database.sqlite       # Single-file SQLite database (auto-generated)
├── public/               # Client-side static directory
│   ├── index.html        # Home / Landing Page
│   ├── about.html        # About Us page (Philosophy & Sterilization protocols)
│   ├── services.html     # Services catalog with detailed prices
│   ├── doctors.html      # Specialist clinicians directory with portraits
│   ├── admin.html        # Staff Appointment Management Dashboard
│   └── js/
│       └── app.js        # Shared client-side interaction script
└── README.md             # Project documentation (this file)
```

---

## ✨ Features

1. **Multi-Page Layout**: Dedicated pages for Home, About Us, Services, and Doctors with complete styling consistency, animations, and typography as defined in the design specification.
2. **Dynamic Appointment Booking**: 
   - A global glassmorphic booking modal injected dynamically across all pages.
   - Core selection features: selecting a card (e.g. Dr. Priya Sharma or Dental Implants) **automatically pre-selects** the appropriate fields in the form.
3. **AI Concierge Smile Assistant**:
   - An interactive chatbot drawer that processes queries about hours, location, prices, and specialties.
   - **Automated Routing**: If a user asks to book an appointment with a specific doctor, the assistant responds, automatically hides itself, and launches the booking form with fields pre-selected.
4. **Staff Dashboard (Admin Panel)**:
   - Live analytics counters for Total, Confirmed, Pending, and Cancelled appointments.
   - Filters to sort bookings by Doctor or Status.
   - Single-click action buttons to Confirm (`PUT /api/appointments/:id/status`) or Cancel bookings instantly.

---

## 🚀 How to Run Locally

### 1. Install Dependencies
Ensure you have Node.js (v22.5.0 or newer) installed, then run:
```bash
npm install
```

### 2. Start the Server
* **For Production Mode**:
  ```bash
  npm start
  ```
* **For Development Mode (Auto-reloads on file edits)**:
  ```bash
  npm run dev
  ```

### 3. Open in Browser
Once the server starts, navigate to:
* **Website**: [http://localhost:3010](http://localhost:3010)
* **Staff Admin Portal**: [http://localhost:3010/admin.html](http://localhost:3010/admin.html)

---

## 🐙 Push to GitHub Guide

To push this project to your GitHub repository, open your terminal in the project directory and execute the following Git commands:

```bash
# 1. Initialize local Git repository (if not already done)
git init

# 2. Add all files to staging
git add .

# 3. Create initial commit
git commit -m "feat: upgrade to multi-page web application with Express backend and SQLite DB"

# 4. Rename default branch to main
git branch -M main

# 5. Link local repository to your remote GitHub repository
# (Replace your_username and repository_name with your actual details)
git remote add origin https://github.com/your_username/repository_name.git

# 6. Push code to GitHub
git push -u origin main
```
