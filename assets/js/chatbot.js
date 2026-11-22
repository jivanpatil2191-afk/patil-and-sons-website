/**
 * PATIL & SON - Industrial B2B Support Chatbot
 * Enterprise Technical Consultation & RFQ Assistant
 * Persistent across all pages via sessionStorage
 */

(function () {
  "use strict";

  // Knowledge base for intelligent responses
  const KNOWLEDGE = [
    {
      keywords: ["bearing", "rollnex", "6201", "6202", "6301", "tapered", "hub unit", "roller", "abec", "deep groove", "ball bearing"],
      reply: `<strong>ROLLNEX Precision Bearings Division:</strong><br>
We manufacture 13 standard bearing segments (ABEC-5 / DIN 625 tolerances) from high-purity GCr15 vacuum-degassed chrome steel.<br><br>
&bull; <strong>Deep Groove Ball Bearings:</strong> 6201-2RS, 6202-2RS, 6301-2RS, 6004-2RS.<br>
&bull; <strong>Tapered & Cylindrical Rollers:</strong> 30208, 32210, NU 208 ECM.<br>
&bull; <strong>Wheel Hub Units:</strong> Cartridge Gen 1 & flanged Gen 2/3.<br><br>
<a href="products.html?brand=rollnex" class="inline-block mt-1 text-precision-crimson font-bold underline hover:text-white">View Complete Bearings Catalogue &rarr;</a>`,
      actions: [
        { label: "Request Bearing RFQ", text: "I want an RFQ for ROLLNEX bearings" },
        { label: "Custom / Special Sizes", text: "Do you manufacture special size bearings?" }
      ]
    },
    {
      keywords: ["clutch", "clutrex", "friction", "plate", "disc", "splendor", "pulsar", "activa", "shoe", "variator", "kevlar"],
      reply: `<strong>CLUTREX Friction & Clutch Systems Division:</strong><br>
Our friction components are certified to JASO T903:2016 MA2 & JIS D4411 standards:<br><br>
&bull; <strong>Commuter Regular Series:</strong> Carbon-aramid cork composite for 100cc&ndash;125cc (Splendor, Shine, Platina).<br>
&bull; <strong>Performance Sportbike Series:</strong> Kevlar-infused 150cc&ndash;400cc discs (Pulsar, Apache, Duke).<br>
&bull; <strong>Scooter Variator Assemblies:</strong> 3-shoe centrifugal assemblies for Activa, Jupiter & Access.<br><br>
<a href="products.html?brand=clutrex" class="inline-block mt-1 text-precision-crimson font-bold underline hover:text-white">View Clutches Catalogue &rarr;</a>`,
      actions: [
        { label: "Request Clutch Quote", text: "Please share pricing for CLUTREX clutch plates" },
        { label: "Scooter Variator Kit", text: "Tell me about Activa / Jupiter clutch shoes" }
      ]
    },
    {
      keywords: ["lever", "brake", "pipeline", "coming soon", "launch", "2027", "2028", "handle", "yoke"],
      reply: `<strong>Two-Wheeler Control Systems (Pipeline Division):</strong><br>
We are currently in the pilot tooling and OEM validation phase for precision forged CNC 6061-T6 aluminum brake and clutch levers.<br><br>
&bull; <strong>Commercial Launch:</strong> 2027&ndash;2028.<br>
&bull; <strong>Features:</strong> Ergonomic pivot contours, sintered bronze bushings, and universal OE fitment.<br><br>
<a href="brands.html#future-levers" class="inline-block mt-1 text-amber-400 font-bold underline hover:text-white">Explore Pipeline Specs &rarr;</a>`,
      actions: [
        { label: "Register Early Interest", text: "I want to register distributor interest for 2W levers" }
      ]
    },
    {
      keywords: ["special", "custom", "drawing", "od", "bore", "sample", "bespoke", "non standard"],
      reply: `<strong>Custom & Special Size Bearings:</strong><br>
Yes! Patil & Son specializes in custom non-standard bearings from &Oslash;3mm to &Oslash;450mm custom bore. We manufacture against your technical 2D/3D CAD drawings or physical reverse-engineering samples with 100% CMM quality verification at our Jalgaon MIDC plant.`,
      actions: [
        { label: "Submit Drawing / Inquiry", text: "How do I submit my technical CAD drawing for a quote?" }
      ]
    },
    {
      keywords: ["rfq", "price", "quote", "cost", "rate", "wholesale", "order", "distributor", "dealership", "moq"],
      reply: `<strong>Wholesale Requisitions & Dealership:</strong><br>
We supply factory-direct to regional wholesalers, OEM assemblers, and authorized distributors across India.<br><br>
&bull; <strong>Dispatch Nodes:</strong> Jalgaon MIDC Manufacturing Plant & Pune Logistics Hub.<br>
&bull; <strong>GST Billing:</strong> 100% tax compliant with mill test certificates (GSTIN: 27DDUPP0315M1Z0).<br>
&bull; <strong>MOQ:</strong> Flexible pallet lots for regional distributors.<br><br>
<a href="contact.html#wholesale-inquiry" class="inline-block mt-1 text-precision-crimson font-bold underline hover:text-white">Open Commercial Inquiry Form &rarr;</a>`,
      actions: [
        { label: "Open RFQ Form", text: "Open RFQ modal" },
        { label: "WhatsApp Quotation", text: "Connect on WhatsApp for immediate quotation" }
      ]
    },
    {
      keywords: ["whatsapp", "phone", "call", "hotline", "contact", "email", "address", "location", "pune", "jalgaon"],
      reply: `<strong>Direct Commercial Contact:</strong><br><br>
&bull; <strong>Pune Hotline:</strong> <a href="tel:02067320448" class="text-white underline font-bold">020-67320448</a><br>
&bull; <strong>WhatsApp Commercial Desk:</strong> <a href="https://wa.me/919890121333" target="_blank" class="text-emerald-400 underline font-bold">+91 9890121333</a><br>
&bull; <strong>Sales Desk Email:</strong> <a href="mailto:contact@patilandson.in" class="text-white underline">contact@patilandson.in</a><br>
&bull; <strong>Corporate HQ:</strong> Sapphire Chambers, Baner Road, Pune - 411045.<br>
&bull; <strong>Manufacturing Plant:</strong> Plot 121-122, MIDC Area, Ajintha Road, Jalgaon - 425003.`
    }
  ];

  // Default fallback response
  const DEFAULT_REPLY = `Thank you for your message. Patil & Son manufactures <strong>ROLLNEX Precision Bearings</strong> and <strong>CLUTREX Friction Clutch Systems</strong>, with our Two-Wheeler Control Levers launching in 2027&ndash;2028.<br><br>
Would you like to speak directly with our Pune sales engineering desk on WhatsApp or submit a formal wholesale RFQ?`;

  // Initialize Chatbot when DOM is ready
  function initChatbot() {
    if (document.getElementById("patilChatbotRoot")) return;

    // Inject CSS styles for smooth animations and dark theme
    const style = document.createElement("style");
    style.id = "patilChatbotStyles";
    style.textContent = `
      #patilChatbotWindow {
        opacity: 0;
        transform: translateY(16px) scale(0.96);
        pointer-events: none;
        transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }
      #patilChatbotWindow.chatbot-open {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }
      .chat-bubble-bot {
        background-color: #12161F;
        border: 1px solid #1E293B;
        color: #E2E8F0;
        border-radius: 12px 12px 12px 2px;
      }
      .chat-bubble-user {
        background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
        color: #FFFFFF;
        border-radius: 12px 12px 2px 12px;
      }
      .chat-scroll-container::-webkit-scrollbar {
        width: 5px;
      }
      .chat-scroll-container::-webkit-scrollbar-thumb {
        background: #334155;
        border-radius: 4px;
      }
      .typing-dot {
        width: 6px;
        height: 6px;
        background-color: #DC2626;
        border-radius: 50%;
        animation: typingBlink 1.4s infinite ease-in-out both;
      }
      .typing-dot:nth-child(1) { animation-delay: -0.32s; }
      .typing-dot:nth-child(2) { animation-delay: -0.16s; }
      @keyframes typingBlink {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
      }
    `;
    document.head.appendChild(style);

    // Create root container
    const root = document.createElement("div");
    root.id = "patilChatbotRoot";
    root.className = "fixed bottom-5 right-5 z-[9999] font-sans antialiased text-left";

    root.innerHTML = `
      <!-- Chatbot Toggle Button -->
      <button id="patilChatbotToggle" class="flex items-center gap-2.5 bg-gradient-to-r from-precision-crimson via-red-600 to-red-700 hover:from-red-600 hover:to-precision-crimson text-white px-4 py-3 rounded-full shadow-[0_8px_25px_rgba(220,38,38,0.45)] border border-red-500/50 transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none" aria-label="Open Technical Support Chat">
        <div class="relative flex items-center justify-center">
          <span id="chatToggleIcon" class="material-symbols-outlined text-[24px]">support_agent</span>
          <span class="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#0A0D12] rounded-full animate-pulse"></span>
        </div>
        <div class="hidden sm:flex flex-col text-left">
          <span class="font-headline text-[11px] font-black uppercase tracking-wider leading-tight">CHAT WITH US</span>
          <span class="font-mono text-[9px] text-white/80 leading-none">B2B Support Desk</span>
        </div>
      </button>

      <!-- Chat Window -->
      <div id="patilChatbotWindow" class="fixed sm:absolute bottom-20 right-0 w-[calc(100vw-2.5rem)] sm:w-[380px] h-[520px] max-h-[82vh] bg-[#0A0D12] border border-slate-700/90 shadow-[0_20px_50px_rgba(0,0,0,0.85)] rounded-2xl flex flex-col overflow-hidden">
        
        <!-- Chat Header -->
        <div class="bg-gradient-to-r from-[#12161F] to-[#0A0D12] border-b border-slate-800 p-3.5 flex items-center justify-between shrink-0">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-precision-crimson/20 border border-precision-crimson/50 flex items-center justify-center text-precision-crimson font-bold text-sm">
              <span class="material-symbols-outlined text-lg">smart_toy</span>
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <span class="font-headline text-xs font-black uppercase tracking-wider text-white">PATIL &amp; SON ASSISTANT</span>
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <span class="font-mono text-[9.5px] text-cold-slate block">Bearings &middot; Clutches &middot; Wholesale Support</span>
            </div>
          </div>
          <div class="flex items-center gap-1">
            <button id="chatClearBtn" class="text-slate-400 hover:text-white p-1 rounded transition-colors" title="Clear Chat History">
              <span class="material-symbols-outlined text-base">restart_alt</span>
            </button>
            <button id="chatCloseBtn" class="text-slate-400 hover:text-white p-1 rounded transition-colors" title="Close Chat">
              <span class="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        <!-- Messages Container -->
        <div id="chatMessages" class="chat-scroll-container flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
          <!-- Dynamic messages injected here -->
        </div>

        <!-- Quick Action Prompt Chips -->
        <div id="chatQuickActions" class="p-2 border-t border-slate-800/80 bg-slate-950/60 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
          <button class="quick-chip text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 px-2.5 py-1 rounded-full transition-colors shrink-0" data-msg="Tell me about ROLLNEX Bearings range">
            &bull; Bearings Catalog
          </button>
          <button class="quick-chip text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 px-2.5 py-1 rounded-full transition-colors shrink-0" data-msg="Tell me about CLUTREX Clutch Plates">
            &bull; Clutch Plates
          </button>
          <button class="quick-chip text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 px-2.5 py-1 rounded-full transition-colors shrink-0" data-msg="How can I request wholesale pricing or RFQ?">
            &bull; Wholesale RFQ
          </button>
          <button class="quick-chip text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 px-2.5 py-1 rounded-full transition-colors shrink-0" data-msg="When will 2W Brake & Clutch Levers be available?">
            &bull; 2W Levers (2027-28)
          </button>
          <button class="quick-chip text-[10px] font-mono bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-full transition-colors shrink-0" data-msg="Connect me to Pune Sales Desk on WhatsApp">
            &bull; WhatsApp Support
          </button>
        </div>

        <!-- Input Area -->
        <form id="chatInputForm" class="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 shrink-0">
          <input 
            type="text" 
            id="chatInputField" 
            placeholder="Ask about bearings, clutches, part specs, RFQ..." 
            class="flex-1 bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-precision-crimson transition-colors"
            autocomplete="off"
            maxlength="200"
          />
          <button 
            type="submit" 
            id="chatSendBtn" 
            class="bg-precision-crimson hover:bg-racing-red-hover text-white w-9 h-9 rounded-lg flex items-center justify-center transition-all shrink-0 shadow-md"
            aria-label="Send Message"
          >
            <span class="material-symbols-outlined text-[17px]">send</span>
          </button>
        </form>

      </div>
    `;

    document.body.appendChild(root);

    // Setup Event Listeners
    setupChatEvents();

    // Load initial welcome message or previous session messages
    loadChatSession();
  }

  function setupChatEvents() {
    const toggleBtn = document.getElementById("patilChatbotToggle");
    const closeBtn = document.getElementById("chatCloseBtn");
    const clearBtn = document.getElementById("chatClearBtn");
    const chatWindow = document.getElementById("patilChatbotWindow");
    const chatForm = document.getElementById("chatInputForm");
    const inputField = document.getElementById("chatInputField");
    const toggleIcon = document.getElementById("chatToggleIcon");

    if (!toggleBtn || !chatWindow) return;

    function toggleChat() {
      const isOpen = chatWindow.classList.contains("chatbot-open");
      if (isOpen) {
        chatWindow.classList.remove("chatbot-open");
        toggleIcon.textContent = "support_agent";
      } else {
        chatWindow.classList.add("chatbot-open");
        toggleIcon.textContent = "close";
        if (inputField) setTimeout(() => inputField.focus(), 250);
        scrollChatToBottom();
      }
    }

    toggleBtn.addEventListener("click", toggleChat);
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        chatWindow.classList.remove("chatbot-open");
        toggleIcon.textContent = "support_agent";
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        sessionStorage.removeItem("patil_chat_history");
        const messagesContainer = document.getElementById("chatMessages");
        if (messagesContainer) messagesContainer.innerHTML = "";
        sendBotWelcome();
      });
    }

    // Quick Action Chips
    document.querySelectorAll(".quick-chip").forEach((chip) => {
      chip.addEventListener("click", function () {
        const text = this.getAttribute("data-msg");
        if (text) handleUserMessage(text);
      });
    });

    // Form Submit
    if (chatForm && inputField) {
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const text = inputField.value.trim();
        if (text) {
          inputField.value = "";
          handleUserMessage(text);
        }
      });
    }
  }

  function loadChatSession() {
    const saved = sessionStorage.getItem("patil_chat_history");
    const messagesContainer = document.getElementById("chatMessages");
    if (!messagesContainer) return;

    if (saved) {
      try {
        const history = JSON.parse(saved);
        if (Array.isArray(history) && history.length > 0) {
          history.forEach((msg) => {
            renderMessage(msg.text, msg.sender, false);
          });
          scrollChatToBottom();
          return;
        }
      } catch (e) {
        console.warn("Could not parse chat history:", e);
      }
    }

    sendBotWelcome();
  }

  function sendBotWelcome() {
    const welcome = `Hello! Welcome to <strong>PATIL &amp; SON</strong> Industrial Support Desk.<br><br>
We are India's premier manufacturer and wholesale supplier of:
&bull; <strong>ROLLNEX Precision Bearings</strong> (13 Categories)<br>
&bull; <strong>CLUTREX Friction Clutch Systems</strong> (Discs, Kits, Variators)<br>
&bull; <strong>Two-Wheeler Control Levers</strong> (Pipeline 2027&ndash;2028)<br><br>
How may we assist your technical or wholesale inquiry today?`;
    renderMessage(welcome, "bot", true);
  }

  function handleUserMessage(userText) {
    renderMessage(userText, "user", true);

    // Show Typing Indicator
    showTypingIndicator();

    // Compute intelligent bot response
    setTimeout(() => {
      removeTypingIndicator();
      const botResponse = generateBotResponse(userText);
      renderMessage(botResponse.reply, "bot", true);

      // Special action triggers
      if (userText.toLowerCase().includes("open rfq") || userText.toLowerCase().includes("wholesale rfq")) {
        if (typeof window.openProductRfq === "function") {
          setTimeout(() => {
            window.openProductRfq("Commercial Dealership / Master RFQ", "GENERAL-WHOLESALE", "PATIL & SON");
          }, 800);
        }
      }
    }, 600);
  }

  function generateBotResponse(input) {
    const lower = input.toLowerCase();

    // Check knowledge base
    for (const item of KNOWLEDGE) {
      for (const kw of item.keywords) {
        if (lower.includes(kw)) {
          return item;
        }
      }
    }

    // Default with direct WhatsApp option
    const waUrl = `https://wa.me/919890121333?text=${encodeURIComponent("Hello Patil & Son, I have a specific inquiry regarding: " + input)}`;
    return {
      reply: `${DEFAULT_REPLY}<br><br>
<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[11px] font-bold transition-colors">
  <span>Continue on WhatsApp &rarr;</span>
</a>`
    };
  }

  function renderMessage(content, sender, saveToSession) {
    const container = document.getElementById("chatMessages");
    if (!container) return;

    const msgRow = document.createElement("div");
    msgRow.className = `flex flex-col ${sender === "user" ? "items-end" : "items-start"} max-w-[85%] ${sender === "user" ? "ml-auto" : "mr-auto"}`;

    const bubble = document.createElement("div");
    bubble.className = `p-3 text-[11.5px] leading-relaxed ${sender === "user" ? "chat-bubble-user font-medium" : "chat-bubble-bot shadow-md"}`;
    bubble.innerHTML = content;

    const time = document.createElement("span");
    time.className = "text-[9px] font-mono text-slate-500 mt-1 px-1";
    const now = new Date();
    time.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    msgRow.appendChild(bubble);
    msgRow.appendChild(time);
    container.appendChild(msgRow);

    scrollChatToBottom();

    if (saveToSession) {
      saveMessageToSession(content, sender);
    }
  }

  function saveMessageToSession(text, sender) {
    try {
      const saved = sessionStorage.getItem("patil_chat_history");
      const history = saved ? JSON.parse(saved) : [];
      history.push({ text, sender, time: Date.now() });
      sessionStorage.setItem("patil_chat_history", JSON.stringify(history.slice(-30))); // Keep last 30 messages
    } catch (e) {
      // Ignore quota errors
    }
  }

  function showTypingIndicator() {
    removeTypingIndicator();
    const container = document.getElementById("chatMessages");
    if (!container) return;

    const indicator = document.createElement("div");
    indicator.id = "chatTypingIndicator";
    indicator.className = "flex items-center gap-1.5 p-3 chat-bubble-bot w-16";
    indicator.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    container.appendChild(indicator);
    scrollChatToBottom();
  }

  function removeTypingIndicator() {
    const indicator = document.getElementById("chatTypingIndicator");
    if (indicator) indicator.remove();
  }

  function scrollChatToBottom() {
    const container = document.getElementById("chatMessages");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  // Auto-init on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbot);
  } else {
    initChatbot();
  }

  // Export globally
  window.initChatbot = initChatbot;

})();
