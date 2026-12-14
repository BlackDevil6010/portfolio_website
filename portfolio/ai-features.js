/**
 * AI-Era Portfolio Features for Yugeswaran D
 * - Ask Yugesh AI (floating chat widget + /api/chat + deterministic local fallback)
 * - Ctrl+K Smart Command Palette
 * - Interactive MY-LogiC Clause-Risk Demo Modal
 * - Recruiter Role-Fit Matcher
 * - AI Project-Brief Helper + Contact Form (/api/contact + mailto fallback)
 */
(function () {
    'use strict';

    // --- Fallback Profile Data (used if window.PORTFOLIO_DATA is not loaded) ---
    const FALLBACK_DATA = {
        profile: {
            name: 'Yugeswaran D',
            shortName: 'Yugesh',
            title: 'UI/UX Designer & Frontend Developer',
            availability: 'Available for freelance & full-time roles',
            email: 'yugeshdhanasekaran@gmail.com',
            phone: '+91 8754251849',
            github: 'https://github.com/BlackDevil6010',
            linkedin: 'https://www.linkedin.com/in/yugeswaran-d-37a65b28b/',
            resumeUrl: 'Yugeswaran_Resume.pdf',
            bio: 'Blends aesthetic UI design with robust frontend engineering. Starts from user problems, prototypes in Figma, and ships clean React/Tailwind applications and AI-powered tools.'
        },
        projects: [
            {
                id: 'my-logic',
                title: 'MY-LogiC',
                description: 'Contract Clause Extraction and Risk Analysis System',
                tags: ['HTML CSS JS', 'Python', 'NLP', 'Postgresql'],
                url: 'https://my-logic.vercel.app/',
                roles: ['ai', 'frontend'],
                keywords: ['nlp', 'contract', 'clause', 'risk analysis', 'python', 'postgresql', 'ai']
            },
            {
                id: 'crave-bit',
                title: 'Crave Bit',
                description: 'Food Ordering system',
                tags: ['ReactJS', 'Figma', 'UI/UX'],
                url: 'https://crave-bit.vercel.app/',
                roles: ['frontend', 'uiux'],
                keywords: ['react', 'figma', 'ui/ux', 'food', 'ordering']
            },
            {
                id: 'global-retail',
                title: 'Global Retail',
                description: 'E-commerce Dashboard for Retail shop',
                tags: ['HTML CSS JS', 'Figma', 'UI/UX'],
                url: 'https://global-retail.vercel.app/',
                roles: ['frontend', 'uiux'],
                keywords: ['ecommerce', 'dashboard', 'figma', 'ui/ux', 'retail']
            },
            {
                id: 'weather-app',
                title: 'Weather App',
                description: 'Real-time weather tracking with geolocation support.',
                tags: ['API', 'React'],
                url: 'https://weatherapp6010.netlify.app/',
                roles: ['frontend', 'ai'],
                keywords: ['api', 'react', 'geolocation', 'weather']
            },
            {
                id: 'social-media-kit',
                title: 'Social Media Kit',
                description: 'Dark mode interface design system.',
                tags: ['Figma', 'UI/UX'],
                url: 'https://www.figma.com/design/sCTjozkLYh2vhz22zooTAy/creed-care-redesign?node-id=0-1&t=KQ6jhGYOkIQ3dRXe-1',
                roles: ['uiux'],
                keywords: ['figma', 'design system', 'dark mode', 'ui/ux']
            },
            {
                id: 'apex-bikes',
                title: 'Apex Bikes',
                description: 'High-performance landing page for premium cycles.',
                tags: ['HTML/CSS', 'Responsive'],
                url: 'https://astounding-chebakia-d411ee.netlify.app/',
                roles: ['frontend', 'uiux'],
                keywords: ['landing page', 'responsive', 'html', 'css']
            },
            {
                id: 'wanderlust',
                title: 'WanderLust',
                description: 'Travel-Guide App',
                tags: ['HTML CSS JS', 'PHP', 'MySQL'],
                url: 'https://travel-wanderlust.infinityfreeapp.com/',
                roles: ['frontend'],
                keywords: ['travel', 'php', 'mysql', 'javascript']
            },
            {
                id: 'neuro-analyzer',
                title: 'Neuro-Analyzer',
                subtitle: 'NCS & EMG Clinical Report Analyzer & PDF Generator',
                description: 'Clinical NCS & EMG report analyzer with KG Hospital reference values, OCR/PDF parsing (Tesseract.js & PDF.js), and aligned PDF report generation.',
                tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Electron', 'Tesseract.js', 'PDF.js', 'pdf-lib'],
                url: 'https://neuro-analyzer.vercel.app',
                repoUrl: 'https://github.com/BlackDevil6010/neuro-analyzer',
                roles: ['ai', 'frontend'],
                keywords: ['neuro', 'analyzer', 'ncs', 'emg', 'clinical', 'ocr', 'pdf', 'react', 'typescript', 'ai', 'healthcare']
            }
        ],
        skills: [
            {
                id: 'uiux',
                title: 'UI/UX Design',
                items: ['User Research & Personas', 'Wireframing & Prototyping', 'Design Systems (Figma)', 'Interaction Design'],
                roles: ['uiux', 'ai']
            },
            {
                id: 'frontend',
                title: 'Frontend Dev',
                items: ['React, Vue, & Angular', 'Tailwind CSS & SASS', 'GSAP & Three.js Animations', 'Responsive & Accessible'],
                roles: ['frontend', 'ai']
            },
            {
                id: 'backend',
                title: 'Backend & Tools',
                items: ['Node.js & Express', 'Firebase & Supabase', 'Git & CI/CD Pipelines', 'CMS Integration'],
                roles: ['ai', 'frontend']
            }
        ],
        experience: [
            { role: 'Frontend Developer Intern', company: 'TechSolutions Inc.', period: 'Jan 2024 - Present', summary: 'Developing responsive web interfaces using React.js and Tailwind CSS. Collaborating with UX designers to implement pixel-perfect designs.' },
            { role: 'Software Engineer Intern', company: 'JP Morgan', period: 'Nov 2024 - Dec 2024', summary: 'Contributed to software development lifecycles, optimizing backend processes and enhancing system efficiency in a financial technology environment.' },
            { role: 'UI/UX Design Intern', company: 'Creative Studio', period: 'Jun 2024 - Nov 2024', summary: 'Designed user flows and wireframes for mobile applications. Conducted user research and usability testing to improve product experience.' }
        ],
        certifications: [
            { title: 'Meta Frontend Developer', issuer: 'Coursera', year: '2024' },
            { title: 'Google UX Design', issuer: 'Google Career Certificates', year: '2024' },
            { title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024' },
            { title: 'Prompt Engineering', issuer: 'Amazon Web Services', year: '2024' },
            { title: 'Google Data Analytics', issuer: 'Google', year: '2025' }
        ]
    };

    function getData() {
        const external = window.PORTFOLIO_DATA || {};
        return {
            profile: external.profile || FALLBACK_DATA.profile,
            projects: Array.isArray(external.projects) && external.projects.length ? external.projects : FALLBACK_DATA.projects,
            skills: Array.isArray(external.skills) && external.skills.length ? external.skills : FALLBACK_DATA.skills,
            experience: Array.isArray(external.experience) && external.experience.length ? external.experience : FALLBACK_DATA.experience,
            certifications: Array.isArray(external.certifications) && external.certifications.length ? external.certifications : FALLBACK_DATA.certifications
        };
    }

    // --- Utility: Escape HTML ---
    function esc(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // --- 1. Local Deterministic AI Response Fallback ---
    function generateLocalChatReply(query) {
        const q = (query || '').toLowerCase();
        const data = getData();

        if (q.includes('my-logic') || q.includes('contract') || q.includes('nlp') || q.includes('risk')) {
            return [
                '**MY-LogiC** is Yugesh\'s AI/NLP Contract Clause Extraction & Risk Analysis System (HTML/CSS/JS, Python, NLP, PostgreSQL).',
                '- Extracts key legal obligations and flags high-risk clauses (e.g., unlimited liability, auto-renewal traps).',
                '- You can test the interactive **MY-LogiC Clause-Risk Demo** right in the Projects section or via `Ctrl+K`!'
            ].join('\n');
        }

        if (q.includes('fit') || q.includes('frontend') || q.includes('ux') || q.includes('ui') || q.includes('summarize')) {
            return [
                '**Frontend & UI/UX Fit Summary for Yugeswaran D:**',
                '- **Design-to-Code:** Figma design systems (Social Media Kit, Global Retail) paired with React, Tailwind CSS, GSAP & Three.js.',
                '- **Production Experience:** Frontend Developer Intern @ TechSolutions Inc., Software Engineer Intern @ JP Morgan, UI/UX Design Intern @ Creative Studio.',
                '- **Credentials:** Meta Frontend Developer, Google UX Design, AWS Cloud Practitioner & Prompt Engineering.'
            ].join('\n');
        }

        if (q.includes('availab') || q.includes('resume') || q.includes('cv') || q.includes('hire') || q.includes('contact')) {
            return [
                '**Availability & Contact:**',
                `- Status: ${data.profile.availability || 'Available for freelance'}`,
                `- Email: ${data.profile.email || 'yugeshdhanasekaran@gmail.com'}`,
                `- Resume: Downloadable directly from the Hero section (\`Yugeswaran_Resume.pdf\`).`
            ].join('\n');
        }

        if (q.includes('cert') || q.includes('aws') || q.includes('prompt')) {
            return [
                '**Certifications (5):**',
                '- Meta Frontend Developer (Coursera, 2024)',
                '- Google UX Design (2024)',
                '- AWS Cloud Practitioner (2024)',
                '- Prompt Engineering (AWS, 2024)',
                '- Google Data Analytics (2025)'
            ].join('\n');
        }

        if (q.includes('project')) {
            const names = data.projects.map(p => p.title || p.name).join(', ');
            return `Yugesh has **${data.projects.length} featured projects**: ${names}. Press **Ctrl+K** anytime to search or jump to any project!`;
        }

        return [
            `I'm Yugesh's portfolio assistant! Here's a quick snapshot:`,
            `- **Role:** UI/UX Designer & Frontend Developer (React, Tailwind, Figma, Python/NLP).`,
            `- **Highlights:** 8 shipped projects (including **MY-LogiC** AI contract analyzer), internships at **JP Morgan** & **TechSolutions Inc.**, and 5 certifications.`,
            `Try asking about **MY-LogiC**, **Frontend/UX fit**, or **Availability & Resume**.`
        ].join('\n');
    }

    // --- Format simple markdown bold/bullets/code to safe HTML ---
    function formatReplyHtml(text) {
        return esc(text)
            .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
            .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-white/10 text-primary text-xs font-mono not-italic">$1</code>')
            .replace(/\n- /g, '<br>• ')
            .replace(/\n/g, '<br>');
    }

    // --- 2. Ask Yugesh AI Floating Chat Widget ---
    function initAskYugeshWidget() {
        const container = document.createElement('div');
        container.id = 'ask-yugesh-root';
        container.className = 'fixed bottom-6 right-6 z-[9990] not-italic font-sans';
        container.style.fontStyle = 'normal';

        container.innerHTML = `
            <div id="ai-chat-panel" class="hidden mb-4 w-[350px] sm:w-[390px] max-w-[calc(100vw-2rem)] rounded-3xl bg-[#0d0d12]/95 backdrop-blur-xl border border-white/15 shadow-[0_20px_60px_-15px_rgba(99,102,241,0.45)] overflow-hidden flex flex-col transition-all duration-300">
                <div class="px-5 py-4 bg-gradient-to-r from-primary/20 via-purple-500/15 to-secondary/20 border-b border-white/10 flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                            <i class="fa-solid fa-sparkles text-sm"></i>
                        </div>
                        <div>
                            <h3 class="text-sm font-bold text-white leading-tight">Ask Yugesh AI</h3>
                            <p class="text-[11px] text-gray-400">Grounded in CV, projects &amp; certs</p>
                        </div>
                    </div>
                    <button id="ai-chat-close" class="w-8 h-8 rounded-full hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors hoverable" aria-label="Close AI Chat">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div id="ai-chat-messages" class="p-4 space-y-3 max-h-[320px] overflow-y-auto text-sm text-gray-200">
                    <div class="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3 leading-relaxed">
                        Hi! Ask me anything about Yugesh's projects, internships, skills, or availability.
                    </div>
                </div>

                <div class="px-4 pb-2 flex flex-wrap gap-1.5">
                    <button type="button" class="ai-quick-prompt text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-300 hover:text-white transition-colors hoverable" data-prompt="Summarize Frontend/UX fit">Summarize Frontend/UX fit</button>
                    <button type="button" class="ai-quick-prompt text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-300 hover:text-white transition-colors hoverable" data-prompt="Explain MY-LogiC">Explain MY-LogiC</button>
                    <button type="button" class="ai-quick-prompt text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-300 hover:text-white transition-colors hoverable" data-prompt="Availability & Resume">Availability &amp; Resume</button>
                </div>

                <form id="ai-chat-form" class="p-3 border-t border-white/10 flex gap-2 bg-black/40">
                    <input id="ai-chat-input" type="text" placeholder="Ask about skills, MY-LogiC, CV..." class="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary" autocomplete="off" />
                    <button type="submit" class="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:opacity-90 transition-opacity hoverable" aria-label="Send message">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </form>
            </div>

            <div class="flex justify-end">
                <button id="ai-chat-toggle" class="px-5 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-[0_10px_30px_rgba(99,102,241,0.45)] hover:scale-105 transition-transform flex items-center gap-2.5 hoverable border border-white/20" aria-label="Open Ask Yugesh AI">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                    <span>Ask Yugesh AI</span>
                </button>
            </div>
        `;

        document.body.appendChild(container);

        // Shift existing scroll buttons up slightly so they never overlap the AI toggle
        const scrollUp = document.getElementById('scroll-up');
        if (scrollUp && scrollUp.parentElement) {
            scrollUp.parentElement.classList.remove('bottom-8');
            scrollUp.parentElement.classList.add('bottom-24');
        }

        const panel = document.getElementById('ai-chat-panel');
        const toggleBtn = document.getElementById('ai-chat-toggle');
        const closeBtn = document.getElementById('ai-chat-close');
        const messagesEl = document.getElementById('ai-chat-messages');
        const form = document.getElementById('ai-chat-form');
        const input = document.getElementById('ai-chat-input');
        const history = [];

        function toggleChat(forceOpen) {
            const isHidden = panel.classList.contains('hidden');
            const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isHidden;
            panel.classList.toggle('hidden', !shouldOpen);
            if (shouldOpen) {
                setTimeout(() => input.focus(), 50);
            }
        }

        toggleBtn.addEventListener('click', () => toggleChat());
        closeBtn.addEventListener('click', () => toggleChat(false));

        function appendMsg(role, htmlText) {
            const wrap = document.createElement('div');
            wrap.className = role === 'user'
                ? 'ml-8 bg-primary/25 border border-primary/30 rounded-2xl rounded-tr-sm p-3 text-white leading-relaxed'
                : 'mr-4 bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3 text-gray-200 leading-relaxed';
            wrap.innerHTML = htmlText;
            messagesEl.appendChild(wrap);
            messagesEl.scrollTop = messagesEl.scrollHeight;
            return wrap;
        }

        async function sendQuery(text) {
            const trimmed = (text || '').trim();
            if (!trimmed) return;

            appendMsg('user', esc(trimmed));
            history.push({ role: 'user', content: trimmed });

            const typingEl = appendMsg('assistant', '<span class="text-gray-400 text-xs"><i class="fa-solid fa-circle-notch fa-spin mr-1.5"></i>Thinking...</span>');

            let reply = '';
            try {
                const res = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: trimmed, history: history.slice(-6) })
                });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const data = await res.json();
                reply = data.reply || data.message || data.answer || '';
                if (!reply) throw new Error('Empty reply');
            } catch (_) {
                reply = generateLocalChatReply(trimmed);
            }

            typingEl.innerHTML = formatReplyHtml(reply);
            history.push({ role: 'assistant', content: reply });
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = input.value;
            input.value = '';
            sendQuery(val);
        });

        container.querySelectorAll('.ai-quick-prompt').forEach(btn => {
            btn.addEventListener('click', () => {
                sendQuery(btn.getAttribute('data-prompt'));
            });
        });

        window.openAskYugeshAI = function (prefillPrompt) {
            toggleChat(true);
            if (prefillPrompt) {
                sendQuery(prefillPrompt);
            }
        };
    }

    // --- 3. Ctrl+K Smart Command Palette ---
    function initCommandPalette() {
        const modal = document.createElement('div');
        modal.id = 'cmd-palette-modal';
        modal.className = 'fixed inset-0 z-[10002] hidden items-start justify-center pt-[12vh] px-4 bg-black/80 backdrop-blur-md font-sans';
        modal.style.fontStyle = 'normal';

        modal.innerHTML = `
            <div class="w-full max-w-2xl rounded-3xl bg-[#111116] border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden" onclick="event.stopPropagation()">
                <div class="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                    <i class="fa-solid fa-magnifying-glass text-primary"></i>
                    <input id="cmd-palette-input" type="text" placeholder="Search projects, skills, certs, or actions (e.g. 'risk analysis', 'Figma', 'AI demo')..." class="flex-1 bg-transparent text-white placeholder-gray-500 text-base focus:outline-none" autocomplete="off" />
                    <kbd class="px-2 py-1 text-[11px] rounded bg-white/10 text-gray-400 border border-white/10">ESC</kbd>
                </div>
                <div id="cmd-palette-results" class="max-h-[380px] overflow-y-auto p-3 space-y-1.5"></div>
                <div class="px-5 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-gray-500">
                    <span><kbd class="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">↑↓</kbd> navigate • <kbd class="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">Enter</kbd> select</span>
                    <span>Smart Portfolio Search</span>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const input = document.getElementById('cmd-palette-input');
        const resultsEl = document.getElementById('cmd-palette-results');
        let activeIdx = 0;
        let currentItems = [];

        function buildIndex() {
            const data = getData();
            const items = [
                {
                    type: 'Action',
                    icon: 'fa-solid fa-wand-magic-sparkles text-primary',
                    title: 'Open MY-LogiC Interactive AI Demo',
                    subtitle: 'Test contract clause extraction & risk scoring live',
                    search: 'my-logic ai demo contract clause risk analysis nlp',
                    run: () => window.openMyLogicDemo && window.openMyLogicDemo()
                },
                {
                    type: 'Action',
                    icon: 'fa-solid fa-comments text-secondary',
                    title: 'Ask Yugesh AI Assistant',
                    subtitle: 'Chat about projects, skills, internships & resume',
                    search: 'ask yugesh ai chat assistant resume',
                    run: () => window.openAskYugeshAI && window.openAskYugeshAI()
                },
                {
                    type: 'Section',
                    icon: 'fa-solid fa-house text-gray-300',
                    title: 'Go to Home & Resume',
                    subtitle: 'Hero section & CV download',
                    search: 'home hero resume cv download',
                    run: () => scrollToSection('#home')
                },
                {
                    type: 'Section',
                    icon: 'fa-solid fa-briefcase text-gray-300',
                    title: 'Go to Experience & Certifications',
                    subtitle: 'Internships at TechSolutions, JP Morgan, Creative Studio',
                    search: 'experience internships certifications',
                    run: () => scrollToSection('#experience')
                },
                {
                    type: 'Section',
                    icon: 'fa-solid fa-envelope text-gray-300',
                    title: 'Go to Contact & AI Brief Helper',
                    subtitle: 'Send a message or draft a project brief with AI',
                    search: 'contact email message brief',
                    run: () => scrollToSection('#contact')
                }
            ];

            data.projects.forEach(p => {
                const tags = (p.tags || p.stack || []).join(' • ');
                items.push({
                    type: 'Project',
                    icon: 'fa-solid fa-layer-group text-primary',
                    title: p.title || p.name,
                    subtitle: `${p.description || p.subtitle || ''} (${tags})`,
                    search: `${p.title || p.name} ${p.subtitle || ''} ${p.description || ''} ${tags} ${(p.keywords || []).join(' ')}`,
                    run: () => {
                        if ((p.title || '').toLowerCase().includes('my-logic') && window.openMyLogicDemo) {
                            scrollToSection('#projects');
                            setTimeout(() => window.openMyLogicDemo(), 250);
                        } else if (p.url) {
                            window.open(p.url, '_blank', 'noopener');
                        } else {
                            scrollToSection('#projects');
                        }
                    }
                });
            });

            data.skills.forEach(s => {
                const skillTitle = s.group || s.title || 'Skills';
                const sub = (s.items || []).join(', ');
                items.push({
                    type: 'Skill',
                    icon: 'fa-solid fa-code text-secondary',
                    title: skillTitle,
                    subtitle: sub,
                    search: `${skillTitle} ${sub}`,
                    run: () => scrollToSection('#skills')
                });
            });

            data.certifications.forEach(c => {
                items.push({
                    type: 'Certification',
                    icon: 'fa-solid fa-certificate text-yellow-400',
                    title: c.title,
                    subtitle: `${c.issuer} • ${c.year}`,
                    search: `${c.title} ${c.issuer} ${c.year} certificate`,
                    run: () => {
                        scrollToSection('#experience');
                        if (typeof window.openCertModal === 'function') {
                            setTimeout(() => window.openCertModal(c.title, ''), 250);
                        }
                    }
                });
            });

            return items;
        }

        function scrollToSection(selector) {
            const el = document.querySelector(selector);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }

        function renderResults(query) {
            const q = (query || '').trim().toLowerCase();
            const all = buildIndex();
            currentItems = q
                ? all.filter(item =>
                    item.title.toLowerCase().includes(q) ||
                    item.subtitle.toLowerCase().includes(q) ||
                    item.search.toLowerCase().includes(q)
                )
                : all;

            if (activeIdx >= currentItems.length) activeIdx = 0;

            if (!currentItems.length) {
                resultsEl.innerHTML = `<div class="py-10 text-center text-gray-500 text-sm">No matches found for "${esc(query)}". Try "MY-LogiC", "Figma", or "React".</div>`;
                return;
            }

            resultsEl.innerHTML = currentItems.map((item, idx) => `
                <button type="button" data-idx="${idx}" class="cmd-item w-full text-left px-4 py-3 rounded-2xl flex items-center gap-4 transition-colors ${idx === activeIdx ? 'bg-primary/20 border border-primary/40' : 'hover:bg-white/5 border border-transparent'}">
                    <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <i class="${item.icon}"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="text-sm font-semibold text-white truncate">${esc(item.title)}</div>
                        <div class="text-xs text-gray-400 truncate">${esc(item.subtitle)}</div>
                    </div>
                    <span class="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10 shrink-0">${esc(item.type)}</span>
                </button>
            `).join('');

            resultsEl.querySelectorAll('.cmd-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const i = Number(btn.getAttribute('data-idx'));
                    executeItem(i);
                });
            });
        }

        function executeItem(idx) {
            const item = currentItems[idx];
            if (!item) return;
            closePalette();
            item.run();
        }

        function openPalette(initialQuery) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            input.value = initialQuery || '';
            activeIdx = 0;
            renderResults(input.value);
            setTimeout(() => input.focus(), 30);
        }

        function closePalette() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        modal.addEventListener('click', closePalette);
        input.addEventListener('input', () => {
            activeIdx = 0;
            renderResults(input.value);
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                activeIdx = (activeIdx + 1) % Math.max(1, currentItems.length);
                renderResults(input.value);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                activeIdx = (activeIdx - 1 + currentItems.length) % Math.max(1, currentItems.length);
                renderResults(input.value);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeItem(activeIdx);
            }
        });

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (modal.classList.contains('hidden')) openPalette('');
                else closePalette();
            } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closePalette();
            }
        });

        window.openCommandPalette = openPalette;

        const navSearchBtn = document.getElementById('nav-search-btn');
        if (navSearchBtn) {
            navSearchBtn.addEventListener('click', () => openPalette(''));
        }

        const viewAllBtn = document.getElementById('view-all-projects-btn');
        if (viewAllBtn) {
            viewAllBtn.addEventListener('click', (e) => {
                e.preventDefault();
                openPalette('');
            });
        }
    }

    // --- 4. Interactive MY-LogiC Clause-Risk Demo Modal ---
    function initMyLogicDemo() {
        const SAMPLES = {
            indemnity: {
                label: 'Unlimited Liability & Indemnity',
                text: 'Vendor shall indemnify and hold harmless Client from any and all direct, indirect, consequential, or punitive damages without cap or limitation, including third-party IP claims, surviving termination indefinitely.'
            },
            autorenew: {
                label: 'Auto-Renewal Trap',
                text: 'This Agreement shall automatically renew for successive 24-month terms unless Customer provides written notice of non-renewal at least 90 days prior to the end of the then-current term. Fees may increase by up to 15% upon renewal.'
            },
            nda: {
                label: 'Standard Mutual NDA',
                text: 'Each party agrees to protect the other party\'s Confidential Information with the same degree of care it uses for its own confidential data, for a period of 3 years from disclosure. Liability is capped at fees paid in the preceding 12 months.'
            }
        };

        const modal = document.createElement('div');
        modal.id = 'mylogic-demo-modal';
        modal.className = 'fixed inset-0 z-[10002] hidden items-center justify-center p-4 bg-black/85 backdrop-blur-md font-sans';
        modal.style.fontStyle = 'normal';

        modal.innerHTML = `
            <div class="w-full max-w-3xl rounded-3xl bg-[#101016] border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col" onclick="event.stopPropagation()">
                <div class="px-6 py-4 bg-gradient-to-r from-primary/20 to-secondary/20 border-b border-white/10 flex items-center justify-between">
                    <div>
                        <span class="text-[11px] uppercase tracking-widest text-primary font-bold">MY-LogiC Interactive AI Demo</span>
                        <h3 class="text-xl font-bold text-white">Contract Clause Extraction &amp; Risk Analyzer</h3>
                    </div>
                    <button id="mylogic-close" class="w-9 h-9 rounded-full hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center hoverable" aria-label="Close MY-LogiC Demo">
                        <i class="fa-solid fa-xmark text-lg"></i>
                    </button>
                </div>

                <div class="p-6 overflow-y-auto space-y-5">
                    <div>
                        <p class="text-xs text-gray-400 mb-2">Load a sample contract clause or paste your own:</p>
                        <div class="flex flex-wrap gap-2 mb-3">
                            <button type="button" class="mylogic-sample px-3 py-1.5 rounded-full text-xs bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-200 transition-colors hoverable" data-sample="indemnity">Unlimited Liability</button>
                            <button type="button" class="mylogic-sample px-3 py-1.5 rounded-full text-xs bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-200 transition-colors hoverable" data-sample="autorenew">Auto-Renewal Trap</button>
                            <button type="button" class="mylogic-sample px-3 py-1.5 rounded-full text-xs bg-white/5 hover:bg-primary/25 border border-white/10 text-gray-200 transition-colors hoverable" data-sample="nda">Standard Mutual NDA</button>
                        </div>
                        <textarea id="mylogic-input" rows="4" class="w-full bg-black/40 border border-white/15 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary resize-none">${SAMPLES.indemnity.text}</textarea>
                        <div class="mt-3 flex items-center justify-between gap-3">
                            <a href="https://my-logic.vercel.app/" target="_blank" rel="noopener" class="text-xs text-gray-400 hover:text-white underline">Open full MY-LogiC app ↗</a>
                            <button id="mylogic-analyze-btn" type="button" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:opacity-90 transition-opacity hoverable">
                                <i class="fa-solid fa-magnifying-glass-chart mr-2"></i>Analyze Clause
                            </button>
                        </div>
                    </div>

                    <div id="mylogic-output" class="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4"></div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const inputEl = document.getElementById('mylogic-input');
        const outputEl = document.getElementById('mylogic-output');

        function analyzeClause(text) {
            const lower = (text || '').toLowerCase();
            const findings = [];
            let score = 15;

            if (lower.includes('without cap') || lower.includes('unlimited') || lower.includes('consequential') || lower.includes('punitive')) {
                score += 45;
                findings.push({ level: 'HIGH', title: 'Uncapped Liability / Consequential Damages', detail: 'Exposes party to unlimited financial exposure. Recommend capping at 12 months of fees.' });
            }
            if (lower.includes('indemnif') && lower.includes('indefinitely')) {
                score += 20;
                findings.push({ level: 'HIGH', title: 'Perpetual Survival Obligation', detail: 'Indemnity survives indefinitely; negotiate a 2–3 year survival cap.' });
            }
            if (lower.includes('automatically renew') || lower.includes('90 days')) {
                score += 35;
                findings.push({ level: 'MEDIUM', title: 'Strict Auto-Renewal Window', detail: 'Long notice window (90 days) + 24-month lock-in. Request 30-day notice or mutual opt-in.' });
            }
            if (lower.includes('increase') && lower.includes('%')) {
                score += 15;
                findings.push({ level: 'MEDIUM', title: 'Unilateral Price Escalation', detail: 'Automatic fee increase clause detected; cap increases at CPI or 3–5%.' });
            }
            if (lower.includes('capped at') || lower.includes('same degree of care')) {
                score = Math.max(10, score - 10);
                findings.push({ level: 'LOW', title: 'Balanced Protection & Liability Cap', detail: 'Includes standard care language and a defined liability ceiling.' });
            }

            if (!findings.length) {
                score = 30;
                findings.push({ level: 'LOW', title: 'General Commercial Clause', detail: 'No critical red-flag keywords detected; verify governing law and termination notice.' });
            }

            score = Math.min(98, score);
            const riskLabel = score >= 70 ? 'High Risk' : score >= 40 ? 'Medium Risk' : 'Low Risk';
            const badgeCls = score >= 70
                ? 'bg-red-500/20 text-red-300 border-red-500/40'
                : score >= 40
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

            outputEl.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div>
                        <div class="text-xs text-gray-400">Overall Risk Assessment</div>
                        <div class="text-lg font-bold text-white">${riskLabel} <span class="text-sm font-normal text-gray-400">(${score}/100)</span></div>
                    </div>
                    <span class="px-3 py-1 rounded-full text-xs font-semibold border ${badgeCls}">${riskLabel}</span>
                </div>
                <div class="space-y-2.5">
                    ${findings.map(f => `
                        <div class="p-3 rounded-xl bg-black/30 border border-white/5">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-gray-200">${f.level}</span>
                                <span class="text-sm font-semibold text-white">${esc(f.title)}</span>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed">${esc(f.detail)}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        modal.querySelectorAll('.mylogic-sample').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-sample');
                if (SAMPLES[key]) {
                    inputEl.value = SAMPLES[key].text;
                    analyzeClause(inputEl.value);
                }
            });
        });

        document.getElementById('mylogic-analyze-btn').addEventListener('click', () => analyzeClause(inputEl.value));
        document.getElementById('mylogic-close').addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        });
        modal.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        });

        window.openMyLogicDemo = function () {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            analyzeClause(inputEl.value);
        };
    }

    // --- 5. Recruiter Role-Fit Matcher ---
    function initRoleFitMatcher() {
        const projectsSection = document.querySelector('#projects .container-constrained');
        if (!projectsSection) return;

        const bar = document.createElement('div');
        bar.id = 'role-fit-matcher';
        bar.className = 'mb-14 glass p-6 md:p-8 rounded-3xl border border-white/10 font-sans';
        bar.style.fontStyle = 'normal';

        bar.innerHTML = `
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div>
                    <span class="text-xs uppercase tracking-widest text-primary font-bold">Recruiter Tool</span>
                    <h3 class="text-xl md:text-2xl font-bold text-white mt-1">Role-Fit Matcher</h3>
                    <p class="text-sm text-gray-400 mt-1">Select a role to highlight matching projects &amp; skills.</p>
                </div>
                <div class="flex flex-wrap items-center gap-2.5">
                    <button type="button" class="role-pill px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-primary/25 border border-white/15 text-gray-200 transition-all hoverable" data-role="all">All</button>
                    <button type="button" class="role-pill px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-primary/25 border border-white/15 text-gray-200 transition-all hoverable" data-role="uiux">UI/UX Designer</button>
                    <button type="button" class="role-pill px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-primary/25 border border-white/15 text-gray-200 transition-all hoverable" data-role="frontend">Frontend Engineer</button>
                    <button type="button" class="role-pill px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-primary/25 border border-white/15 text-gray-200 transition-all hoverable" data-role="ai">AI Product Builder</button>
                </div>
            </div>
            <div id="role-fit-summary" class="hidden mt-4 pt-4 border-t border-white/10 text-sm text-gray-300"></div>
        `;

        const grid = projectsSection.querySelector('.grid');
        if (grid) {
            projectsSection.insertBefore(bar, grid);
        }

        const ROLE_SUMMARIES = {
            uiux: 'Strong UI/UX fit: Google UX Design cert, UI/UX Intern @ Creative Studio, Figma design systems (Social Media Kit, Global Retail, Crave Bit).',
            frontend: 'Strong Frontend fit: Meta Frontend cert, Frontend Intern @ TechSolutions Inc., React/Tailwind/GSAP/Three.js across Crave Bit, Weather App & Global Retail.',
            ai: 'Strong AI Product fit: AWS Prompt Engineering cert, MY-LogiC (Python + NLP contract risk analyzer), and Software Engineering Intern @ JP Morgan.'
        };

        const cards = Array.from(projectsSection.querySelectorAll('.project-card'));
        const summaryEl = document.getElementById('role-fit-summary');
        const pills = Array.from(bar.querySelectorAll('.role-pill'));

        function applyMatch(role) {
            pills.forEach(p => {
                const active = p.getAttribute('data-role') === role;
                p.classList.toggle('bg-primary', active);
                p.classList.toggle('text-white', active);
                p.classList.toggle('border-primary', active);
            });

            if (role === 'all') {
                cards.forEach(c => {
                    c.classList.remove('opacity-35', 'ring-2', 'ring-primary', 'shadow-[0_0_30px_rgba(99,102,241,0.35)]');
                });
                summaryEl.classList.add('hidden');
                return;
            }

            let matchCount = 0;
            cards.forEach(c => {
                const roles = (c.getAttribute('data-roles') || '').toLowerCase();
                const isMatch = roles.includes(role);

                c.classList.toggle('opacity-35', !isMatch);
                c.classList.toggle('ring-2', isMatch);
                c.classList.toggle('ring-primary', isMatch);
                c.classList.toggle('shadow-[0_0_30px_rgba(99,102,241,0.35)]', isMatch);
                if (isMatch) matchCount++;
            });

            summaryEl.classList.remove('hidden');
            summaryEl.innerHTML = `<span class="text-primary font-semibold">${matchCount} highlighted project(s)</span> — ${esc(ROLE_SUMMARIES[role] || '')}`;
        }

        pills.forEach(p => {
            p.addEventListener('click', () => {
                applyMatch(p.getAttribute('data-role'));
            });
        });
    }

    // --- 6. Real Contact Form Wiring ---
    function initContactEnhancements() {
        const form = document.querySelector('#contact form');
        if (!form) return;

        // Remove inline onsubmit attribute so we control submission cleanly
        form.removeAttribute('onsubmit');

        const nameInput = form.querySelector('input[type="text"]');
        const emailInput = form.querySelector('input[type="email"]');
        const msgInput = form.querySelector('textarea');
        const submitBtn = form.querySelector('button[type="submit"]');

        function autoResizeTextarea(el) {
            if (!el) return;
            el.style.height = 'auto';
            el.style.height = Math.max(130, el.scrollHeight + 4) + 'px';
        }

        if (msgInput) {
            msgInput.addEventListener('input', () => autoResizeTextarea(msgInput));
        }

        // Status banner element
        const statusEl = document.createElement('div');
        statusEl.id = 'contact-status';
        statusEl.className = 'text-sm text-center hidden font-sans';
        statusEl.style.fontStyle = 'normal';
        form.appendChild(statusEl);

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = (nameInput?.value || '').trim();
            const email = (emailInput?.value || '').trim();
            const message = (msgInput?.value || '').trim();

            if (!name || name.length < 2 || !email || !message || message.length < 10) {
                statusEl.textContent = 'Please provide your name, a valid email, and a message (at least 10 characters).';
                statusEl.className = 'p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-sm text-center text-amber-300 font-sans';
                return;
            }

            const originalHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin ml-2"></i>';

            function showMailtoFallback(bannerText) {
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
                const mailtoHref = `mailto:yugeshdhanasekaran@gmail.com?subject=${subject}&body=${body}`;
                submitBtn.innerHTML = 'Send via Email App <i class="fa-solid fa-envelope ml-2"></i>';
                statusEl.className = 'p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-sm text-center text-amber-200 font-sans flex flex-wrap items-center justify-center gap-3';
                statusEl.innerHTML = `
                    <span>${esc(bannerText)}</span>
                    <a href="${mailtoHref}" class="px-3.5 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity">Open Email App</a>
                    <button type="button" id="copy-contact-msg" class="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors">Copy Message</button>
                `;
                const copyBtn = document.getElementById('copy-contact-msg');
                if (copyBtn && navigator.clipboard) {
                    copyBtn.addEventListener('click', () => {
                        navigator.clipboard.writeText(`From: ${name} (${email})\n\n${message}`).then(() => {
                            copyBtn.textContent = 'Copied!';
                        });
                    });
                }
            }

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message })
                });

                if (res.status === 400) {
                    const errData = await res.json().catch(() => ({}));
                    statusEl.textContent = errData.error || 'Please check your input and try again.';
                    statusEl.className = 'p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-sm text-center text-amber-300 font-sans';
                    return;
                }

                if (!res.ok) throw new Error('HTTP ' + res.status);

                const resData = await res.json().catch(() => ({}));

                if (resData.delivered === true) {
                    submitBtn.innerHTML = 'Message Sent! <i class="fa-solid fa-check ml-2"></i>';
                    submitBtn.style.background = '#22c55e';
                    const extra = resData.mode === 'formsubmit'
                        ? ' <span class="text-emerald-200/80">(Check inbox/spam for FormSubmit activation on first use.)</span>'
                        : '';
                    statusEl.innerHTML = `<i class="fa-solid fa-circle-check mr-2"></i>Thanks, <strong>${esc(name)}</strong>! Your message was sent to yugeshdhanasekaran@gmail.com.${extra}`;
                    statusEl.className = 'p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-sm text-center text-emerald-300 font-sans';
                    form.reset();
                    if (msgInput) msgInput.style.height = '';
                } else {
                    showMailtoFallback("Email delivery isn't configured yet (no RESEND_API_KEY). Click below to send directly via your email app:");
                }
            } catch (_) {
                showMailtoFallback("Email delivery isn't configured yet (no RESEND_API_KEY). Click below to send directly via your email app:");
            } finally {
                submitBtn.disabled = false;
                setTimeout(() => {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.style.background = '';
                }, 3500);
            }
        });
    }

    // --- Boot all features on DOMContentLoaded ---
    function boot() {
        initAskYugeshWidget();
        initCommandPalette();
        initMyLogicDemo();
        initRoleFitMatcher();
        initContactEnhancements();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
