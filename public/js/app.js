// Tathastu Dental - Shared Client Application Script (Booking Modal & Chatbot Drawer Injection)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject Booking Modal and Chatbot Drawer HTML into the body
  injectBookingModal();
  injectChatbotDrawer();

  // 2. Initialize UI Interactions
  initBookingModalHandlers();
  initChatbotHandlers();
  initScrollAnimations();
});

/* ==========================================================================
   1. Dynamic Injection Functions
   ========================================================================== */

function injectBookingModal() {
  const modalHTML = `
    <div id="booking-modal" class="fixed inset-0 bg-primary/40 backdrop-blur-md z-[100] flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300">
      <div class="glass-card rounded-[32px] p-8 max-w-lg w-full mx-4 shadow-[0_20px_50px_rgba(15,76,129,0.2)] relative border border-white/50 transform scale-95 transition-transform duration-300 max-h-[90vh] overflow-y-auto hide-scrollbar" id="booking-modal-card">
        
        <!-- Close Button -->
        <button id="close-booking-modal" class="absolute top-6 right-6 text-on-surface-variant hover:text-primary hover:rotate-90 transition-all duration-300">
          <span class="material-symbols-outlined text-2xl">close</span>
        </button>

        <!-- Form Content -->
        <div id="booking-form-container">
          <div class="mb-6">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary border border-secondary-container/30 mb-2">
              <span class="material-symbols-outlined text-[14px]">calendar_month</span>
              <span class="font-label-caps text-[10px] uppercase tracking-wider">Appointment System</span>
            </div>
            <h3 class="font-display-lg text-[26px] text-primary">Schedule Consultation</h3>
            <p class="font-body-md text-on-surface-variant text-[14px]">Experience clinical excellence and concierge comfort.</p>
          </div>

          <form id="appointment-form" class="space-y-4">
            <!-- Full Name -->
            <div>
              <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Full Name</label>
              <input type="text" name="name" required placeholder="Enter your full name" 
                class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary placeholder-on-surface-variant/40 focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
            </div>

            <!-- Email & Phone -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Email Address</label>
                <input type="email" name="email" required placeholder="name@example.com" 
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary placeholder-on-surface-variant/40 focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
              </div>
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Phone Number</label>
                <input type="tel" name="phone" required placeholder="10-digit number" 
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary placeholder-on-surface-variant/40 focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
              </div>
            </div>

            <!-- Doctor & Service -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Select Specialist</label>
                <select name="doctor" id="booking-doctor-select" required
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
                  <option value="" disabled selected>Choose a Specialist</option>
                  <option value="Dr. Sarah Bennett">Dr. Sarah Bennett (Cosmetic)</option>
                  <option value="Dr. Aaron Vance">Dr. Aaron Vance (Implants)</option>
                  <option value="Dr. Priya Sharma">Dr. Priya Sharma (Orthodontist)</option>
                </select>
              </div>
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Select Service</label>
                <select name="service" id="booking-service-select" required
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
                  <option value="" disabled selected>Choose a Service</option>
                  <option value="General Dentistry">General Dentistry</option>
                  <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                  <option value="Dental Implants">Dental Implants</option>
                  <option value="Teeth Whitening">Teeth Whitening</option>
                  <option value="Orthodontics">Orthodontics</option>
                  <option value="Root Canal">Root Canal</option>
                </select>
              </div>
            </div>

            <!-- Date & Time Slot -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Preferred Date</label>
                <input type="date" name="date" id="booking-date-input" required 
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
              </div>
              <div>
                <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Time Slot</label>
                <select name="time" required
                  class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
                  <option value="" disabled selected>Choose a Time Slot</option>
                  <option value="Morning 09:00 - 12:00">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon 12:00 - 15:00">Afternoon (12 PM - 3 PM)</option>
                  <option value="Evening 15:00 - 18:00">Evening (3 PM - 6 PM)</option>
                </select>
              </div>
            </div>

            <!-- Notes -->
            <div>
              <label class="block font-label-caps text-[11px] text-primary mb-1 uppercase tracking-wider">Additional Notes (Optional)</label>
              <textarea name="message" rows="2" placeholder="Let us know if you have any special requirements or notes"
                class="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary placeholder-on-surface-variant/40 focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all resize-none"></textarea>
            </div>

            <!-- Submit Button -->
            <button type="submit" id="submit-booking-btn"
              class="w-full py-4 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-headline-md text-[16px] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl mt-4 flex items-center justify-center gap-2">
              <span>Book Appointment</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>
        </div>

        <!-- Success Screen -->
        <div id="booking-success-container" class="hidden text-center py-8 space-y-6">
          <div class="w-20 h-20 bg-tertiary-container/30 border border-tertiary-container text-tertiary rounded-full flex items-center justify-center mx-auto scale-0 transition-transform duration-500" id="success-checkmark">
            <span class="material-symbols-outlined text-[48px]" style="font-variation-settings: 'FILL' 1">check_circle</span>
          </div>
          <div class="space-y-2">
            <h3 class="font-display-lg text-[26px] text-primary">Appointment Requested</h3>
            <p class="font-body-md text-on-surface-variant max-w-xs mx-auto">Thank you for choosing Tathastu. We have logged your request. Our clinic coordinator will contact you shortly to confirm your booking.</p>
          </div>
          <div class="bg-surface-container rounded-2xl p-4 text-left max-w-sm mx-auto border border-outline-variant/20 space-y-2 text-[14px]">
            <div><strong class="text-primary font-headline-md">Patient:</strong> <span id="summary-name" class="text-on-surface-variant"></span></div>
            <div><strong class="text-primary font-headline-md">Doctor:</strong> <span id="summary-doctor" class="text-on-surface-variant"></span></div>
            <div><strong class="text-primary font-headline-md">Service:</strong> <span id="summary-service" class="text-on-surface-variant"></span></div>
            <div><strong class="text-primary font-headline-md">Date/Time:</strong> <span id="summary-datetime" class="text-on-surface-variant"></span></div>
          </div>
          <button id="success-close-btn" class="px-8 py-3 bg-primary text-on-primary rounded-full hover:scale-105 transition-transform duration-300 font-label-caps text-label-caps">
            Close Window
          </button>
        </div>

      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Set min date of datepicker to today
  const dateInput = document.getElementById('booking-date-input');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
}

function injectChatbotDrawer() {
  const drawerHTML = `
    <div id="chatbot-drawer" class="fixed right-0 top-0 bottom-0 w-[420px] max-w-full bg-surface/90 backdrop-blur-xl border-l border-outline-variant/20 shadow-2xl z-[90] flex flex-col translate-x-full transition-transform duration-300 ease-out">
      
      <!-- Drawer Header -->
      <div class="p-6 border-b border-outline-variant/15 flex items-center justify-between bg-primary/5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white relative">
            <span class="material-symbols-outlined">smart_toy</span>
            <span class="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] rounded-full border-2 border-surface"></span>
          </div>
          <div>
            <h4 class="font-headline-md text-[16px] text-primary">Smile Assistant</h4>
            <p class="text-[11px] font-label-caps text-[#25D366] uppercase tracking-wider font-bold">Online AI Concierge</p>
          </div>
        </div>
        <button id="close-chatbot" class="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors">
          <span class="material-symbols-outlined text-[20px]">close</span>
        </button>
      </div>

      <!-- Messages Stream -->
      <div id="chat-messages-container" class="flex-1 overflow-y-auto p-6 space-y-4 bg-surface-container-low/30 hide-scrollbar">
        <!-- Welcoming Bot Message -->
        <div class="flex gap-3 max-w-[85%]">
          <div class="w-8 h-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-[16px]">
            <span class="material-symbols-outlined text-[16px]">smart_toy</span>
          </div>
          <div class="bg-white/80 border border-outline-variant/20 rounded-2xl rounded-tl-none p-4 shadow-sm text-[14px] text-on-surface leading-relaxed">
            Hello! Welcome to <strong>Tathastu Dental Clinic</strong>. I am your premium AI smile concierge. 
            <br><br>
            How can I help you today? You can:
            <ul class="list-disc pl-4 mt-2 space-y-1 text-on-surface-variant">
              <li>Inquire about our <strong class="cursor-pointer text-secondary" onclick="triggerBotQuery('services')">services & pricing</strong></li>
              <li>Learn about our <strong class="cursor-pointer text-secondary" onclick="triggerBotQuery('doctors')">specialist doctors</strong></li>
              <li>Ask about our <strong class="cursor-pointer text-secondary" onclick="triggerBotQuery('timings')">clinic hours</strong></li>
              <li>Ask me to help you <strong class="cursor-pointer text-secondary font-bold" onclick="triggerBotQuery('book')">book an appointment</strong></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Chat Input Area -->
      <div class="p-4 border-t border-outline-variant/15 bg-white/70">
        <form id="chat-input-form" class="flex gap-2 items-center">
          <input type="text" id="chat-user-input" required placeholder="Type your inquiry here..." autocomplete="off"
            class="flex-1 bg-surface-container border border-outline-variant/20 rounded-xl px-4 py-3.5 text-[14px] text-primary placeholder-on-surface-variant/40 focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all">
          <button type="submit" class="w-12 h-12 shrink-0 bg-primary hover:bg-primary-container text-on-primary rounded-xl flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform duration-300">
            <span class="material-symbols-outlined text-[20px]">send</span>
          </button>
        </form>
      </div>

    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', drawerHTML);
}

/* ==========================================================================
   2. Booking Modal Interaction Logic
   ========================================================================== */

let modalOpenTrigger = null;

function initBookingModalHandlers() {
  const modal = document.getElementById('booking-modal');
  const card = document.getElementById('booking-modal-card');
  const closeBtn = document.getElementById('close-booking-modal');
  const successCloseBtn = document.getElementById('success-close-btn');
  const form = document.getElementById('appointment-form');
  const formContainer = document.getElementById('booking-form-container');
  const successContainer = document.getElementById('booking-success-container');
  const checkmark = document.getElementById('success-checkmark');

  if (!modal || !card) return;

  // Open Modal function
  window.openBookingModal = function(preSelects = {}) {
    // Reset form states
    form.reset();
    formContainer.classList.remove('hidden');
    successContainer.classList.add('hidden');
    checkmark.classList.remove('scale-100');
    checkmark.classList.add('scale-0');

    // Pre-select doctor or service if passed
    if (preSelects.doctor) {
      const docSelect = document.getElementById('booking-doctor-select');
      if (docSelect) docSelect.value = preSelects.doctor;
    }
    if (preSelects.service) {
      const srvSelect = document.getElementById('booking-service-select');
      if (srvSelect) srvSelect.value = preSelects.service;
    }

    // Show modal with animation
    modal.classList.remove('opacity-0', 'pointer-events-none');
    setTimeout(() => {
      card.classList.remove('scale-95');
      card.classList.add('scale-100');
    }, 50);
  };

  // Close Modal function
  window.closeBookingModal = function() {
    card.classList.remove('scale-100');
    card.classList.add('scale-95');
    setTimeout(() => {
      modal.classList.add('opacity-0', 'pointer-events-none');
    }, 150);
  };

  // Attach triggers to all relevant booking buttons
  document.body.addEventListener('click', (e) => {
    // Detect clicking any element with "Book Appointment", "Book Online Consultation", etc.
    const target = e.target.closest('button, a');
    if (!target) return;

    const text = target.textContent.trim().toLowerCase();
    
    // Check if the button has a specific class/tag or text related to booking
    const isBookBtn = text.includes('book appointment') || 
                      text.includes('book online consultation') ||
                      text.includes('book your appointment now') ||
                      text.includes('book consultation') ||
                      text.includes('book service') ||
                      text.includes('book doctor') ||
                      target.hasAttribute('data-book-btn');

    if (isBookBtn) {
      e.preventDefault();
      
      // Get optional pre-selections from data attributes
      const doctor = target.getAttribute('data-doctor');
      const service = target.getAttribute('data-service');

      window.openBookingModal({ doctor, service });
    }
  });

  // Close triggers
  closeBtn.addEventListener('click', window.closeBookingModal);
  successCloseBtn.addEventListener('click', window.closeBookingModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) window.closeBookingModal();
  });

  // Form Submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submit-booking-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span class="animate-spin inline-block w-5 h-5 border-[3px] border-white border-t-transparent rounded-full mr-2"></span>
      Processing Slot...
    `;

    // Construct request payload
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        // Render booking summary details in success screen
        document.getElementById('summary-name').textContent = result.data.name;
        document.getElementById('summary-doctor').textContent = result.data.doctor;
        document.getElementById('summary-service').textContent = result.data.service;
        document.getElementById('summary-datetime').textContent = `${result.data.date} at ${result.data.time.split(' ')[0]}`;

        // Switch to success UI
        formContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        setTimeout(() => {
          checkmark.classList.remove('scale-0');
          checkmark.classList.add('scale-100');
        }, 100);

      } else {
        alert(result.message || 'Error scheduling appointment. Please try again.');
      }
    } catch (err) {
      console.error('Booking error:', err);
      alert('Failed to connect to booking server. Please try again later.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

/* ==========================================================================
   3. AI Chatbot Drawer Logic
   ========================================================================== */

function initChatbotHandlers() {
  const drawer = document.getElementById('chatbot-drawer');
  const closeBtn = document.getElementById('close-chatbot');
  const chatForm = document.getElementById('chat-input-form');
  const chatInput = document.getElementById('chat-user-input');
  const messageStream = document.getElementById('chat-messages-container');

  if (!drawer) return;

  // Global triggers to toggle chatbot drawer
  window.openChatbot = function() {
    drawer.classList.remove('translate-x-full');
  };

  window.closeChatbot = function() {
    drawer.classList.add('translate-x-full');
  };

  // Find floating AI Chatbot buttons (often has icon smart_toy)
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('button, a');
    if (!target) return;

    const hasToyIcon = target.querySelector('.material-symbols-outlined')?.textContent.trim() === 'smart_toy' ||
                       target.textContent.includes('AI Assistant') ||
                       target.id === 'chatbot-trigger';

    if (hasToyIcon) {
      e.preventDefault();
      window.openChatbot();
    }
  });

  closeBtn.addEventListener('click', window.closeChatbot);

  // Quick bot query triggers (helper for local click links in bubble)
  window.triggerBotQuery = function(topic) {
    let queryText = '';
    if (topic === 'services') queryText = 'What services do you offer and how much do they cost?';
    else if (topic === 'doctors') queryText = 'Who are the dental specialists at the clinic?';
    else if (topic === 'timings') queryText = 'What are your clinic hours and address?';
    else if (topic === 'book') queryText = 'I would like to book an appointment now';

    if (queryText) {
      chatInput.value = queryText;
      handleChatSubmission();
    }
  };

  // Handle send message
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleChatSubmission();
  });

  async function handleChatSubmission() {
    const text = chatInput.value.trim();
    if (!text) return;

    // 1. Append user bubble
    appendChatBubble('user', text);
    chatInput.value = '';

    // 2. Scroll to bottom
    scrollToBottom();

    // 3. Append temporary Typing Indicator
    const typingId = appendTypingIndicator();
    scrollToBottom();

    // 4. Submit to backend API
    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      const result = await response.json();
      
      // Remove typing indicator
      removeTypingIndicator(typingId);

      if (response.ok && result.reply) {
        // Append bot bubble
        appendChatBubble('bot', result.reply);
        
        // Custom backend action triggers: e.g. open booking modal
        if (result.action === 'open_booking_modal') {
          setTimeout(() => {
            window.closeChatbot();
            window.openBookingModal({
              doctor: result.doctor || '',
              service: result.service || ''
            });
          }, 1500);
        }
      } else {
        appendChatBubble('bot', 'My systems are experiencing a brief connection error. How else can I assist you?');
      }
    } catch (err) {
      console.error('Chat error:', err);
      removeTypingIndicator(typingId);
      appendChatBubble('bot', 'Forgive me, I cannot connect to the server right now. Please try again.');
    } finally {
      scrollToBottom();
    }
  }

  function appendChatBubble(sender, content) {
    const bubbleId = 'bubble-' + Date.now();
    let markup = '';

    if (sender === 'user') {
      markup = `
        <div class="flex gap-3 max-w-[85%] ml-auto justify-end" id="${bubbleId}">
          <div class="bg-primary text-on-primary rounded-2xl rounded-tr-none p-4 shadow-md text-[14px] leading-relaxed">
            ${content}
          </div>
        </div>
      `;
    } else {
      markup = `
        <div class="flex gap-3 max-w-[85%]" id="${bubbleId}">
          <div class="w-8 h-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-[16px]">
            <span class="material-symbols-outlined text-[16px]">smart_toy</span>
          </div>
          <div class="bg-white/80 border border-outline-variant/20 rounded-2xl rounded-tl-none p-4 shadow-sm text-[14px] text-on-surface leading-relaxed">
            ${content}
          </div>
        </div>
      `;
    }

    messageStream.insertAdjacentHTML('beforeend', markup);
    return bubbleId;
  }

  function appendTypingIndicator() {
    const id = 'typing-' + Date.now();
    const markup = `
      <div class="flex gap-3 max-w-[85%] items-center" id="${id}">
        <div class="w-8 h-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-[16px]">
          <span class="material-symbols-outlined text-[16px]">smart_toy</span>
        </div>
        <div class="bg-white/80 border border-outline-variant/20 rounded-2xl rounded-tl-none px-4 py-3.5 shadow-sm text-[14px] text-on-surface-variant flex gap-1 items-center">
          <span class="w-1.5 h-1.5 bg-on-surface-variant/40 rounded-full animate-bounce" style="animation-delay: 0ms"></span>
          <span class="w-1.5 h-1.5 bg-on-surface-variant/40 rounded-full animate-bounce" style="animation-delay: 150ms"></span>
          <span class="w-1.5 h-1.5 bg-on-surface-variant/40 rounded-full animate-bounce" style="animation-delay: 300ms"></span>
        </div>
      </div>
    `;
    messageStream.insertAdjacentHTML('beforeend', markup);
    return id;
  }

  function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function scrollToBottom() {
    messageStream.scrollTop = messageStream.scrollHeight;
  }
}

/* ==========================================================================
   4. Scroll Animations Observer (Refactored for dynamically loaded pages)
   ========================================================================== */

function initScrollAnimations() {
  const observerOptions = { threshold: 0.1 };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-10');
      }
    });
  }, observerOptions);

  document.querySelectorAll('section, header, .animate-scroll').forEach(el => {
    el.classList.add('transition-all', 'duration-1000');
    if (!el.classList.contains('opacity-100')) {
      el.classList.add('opacity-0', 'translate-y-10');
    }
    observer.observe(el);
  });
}
