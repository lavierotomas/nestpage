// Add simple interactivity and animation on scroll
document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // ===== LANDING PAGE INTERACTIVITY =====
    // ==========================================

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Simple Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation to cards
    document.querySelectorAll('.value-card, .team-member').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });

    // ==========================================
    // ===== COZY CITATIONS & QUOTES =====
    // ==========================================
    const quotes = [
        { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
        { text: "Have nothing in your house that you do not know to be useful or believe to be beautiful.", author: "William Morris" },
        { text: "Cozy is a state of mind, a feeling of comfort and warmth.", author: "Nest Philosophy" },
        { text: "Productivity is never an accident. It is always the result of a commitment to excellence.", author: "Paul J. Meyer" },
        { text: "Your mind is for having ideas, not holding them.", author: "David Allen" },
        { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
        { text: "Be like a tree and let the dead leaves drop.", author: "Rumi" }
    ];

    function loadRandomQuote() {
        const randomIdx = Math.floor(Math.random() * quotes.length);
        const quoteObj = quotes[randomIdx];
        document.getElementById('dashboard-quote').textContent = `"${quoteObj.text}"`;
        document.getElementById('dashboard-quote-author').textContent = quoteObj.author;
    }

    // ==========================================
    // ===== THEME MANAGER (DARK / LIGHT) =====
    // ==========================================
    const body = document.body;
    const landingThemeBtn = document.getElementById('theme-toggle-btn');
    const appThemeBtn = document.getElementById('app-theme-toggle-btn');

    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            landingThemeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            appThemeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            body.classList.remove('dark-mode');
            landingThemeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            appThemeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
        localStorage.setItem('nest-theme', theme);
    }

    // Initialize Theme
    const savedTheme = localStorage.getItem('nest-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);

    landingThemeBtn.addEventListener('click', () => {
        const currentTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        setTheme(currentTheme);
    });

    appThemeBtn.addEventListener('click', () => {
        const currentTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        setTheme(currentTheme);
    });

    // ==========================================
    // ===== USER SYSTEM & LOCAL STORAGE =====
    // ==========================================
    let users = JSON.parse(localStorage.getItem('nest-users')) || [];
    let currentUser = localStorage.getItem('nest-current-user') || null;

    // Helper functions for user-scoped data
    function getUserKey(baseKey) {
        return currentUser ? `${baseKey}-${currentUser}` : `${baseKey}-guest`;
    }

    function getTasks() {
        return JSON.parse(localStorage.getItem(getUserKey('nest-tasks'))) || [
            { id: 1, title: "Organize my workspace", completed: true, category: "personal" },
            { id: 2, title: "Plan daily schedule", completed: false, category: "work" },
            { id: 3, title: "Review weekly goals", completed: false, category: "work" }
        ];
    }

    function getEvents() {
        return JSON.parse(localStorage.getItem(getUserKey('nest-events'))) || {};
    }

    function getHabits() {
        return JSON.parse(localStorage.getItem(getUserKey('nest-habits'))) || [
            { id: 1, title: "Read 15 mins", completedDays: {}, streak: 0 },
            { id: 2, title: "Drink 2L Water", completedDays: {}, streak: 0 },
            { id: 3, title: "Meditation", completedDays: {}, streak: 0 }
        ];
    }

    // ==========================================
    // ===== USER AUTH GATEWAY DIALOGS =====
    // ==========================================
    const authModal = document.getElementById('auth-modal');
    const authCloseBtn = document.getElementById('auth-close-btn');
    const authTabLogin = document.getElementById('auth-tab-login');
    const authTabRegister = document.getElementById('auth-tab-register');
    
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginError = document.getElementById('login-error');
    const registerError = document.getElementById('register-error');

    const registerPlanSelect = document.getElementById('register-plan');
    const enterAppBtn = document.getElementById('enter-app-btn');
    const navGetStartedBtn = document.getElementById('nav-get-started-btn');

    function openAuthModal(defaultPlan = 'Free') {
        authModal.classList.add('active');
        registerPlanSelect.value = defaultPlan;
        loginError.classList.add('hidden');
        registerError.classList.add('hidden');
    }

    function closeAuthModal() {
        authModal.classList.remove('active');
    }

    authCloseBtn.addEventListener('click', closeAuthModal);

    // Tab switching
    authTabLogin.addEventListener('click', () => {
        authTabLogin.classList.add('active');
        authTabRegister.classList.remove('active');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    });

    authTabRegister.addEventListener('click', () => {
        authTabRegister.classList.add('active');
        authTabLogin.classList.remove('active');
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });

    // Handle Register Form Submit
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('register-username').value.trim();
        const password = document.getElementById('register-password').value;
        const plan = registerPlanSelect.value;

        if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
            registerError.textContent = "Username is already taken.";
            registerError.classList.remove('hidden');
            return;
        }

        // Random avatar assignment (1 to 4)
        const avatarIdx = Math.floor(Math.random() * 4) + 1;

        const newUser = { username, password, plan, avatar: `assets/avatar${avatarIdx}.png` };
        users.push(newUser);
        localStorage.setItem('nest-users', JSON.stringify(users));

        // Auto-login
        loginUser(username);
        closeAuthModal();
        openWebApp();
    });

    // Handle Login Form Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;

        const matchedUser = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);

        if (!matchedUser) {
            loginError.textContent = "Invalid username or password.";
            loginError.classList.remove('hidden');
            return;
        }

        loginUser(username);
        closeAuthModal();
        openWebApp();
    });

    function loginUser(username) {
        currentUser = username;
        localStorage.setItem('nest-current-user', username);
        
        // Reset forms inputs
        document.getElementById('login-username').value = '';
        document.getElementById('login-password').value = '';
        document.getElementById('register-username').value = '';
        document.getElementById('register-password').value = '';

        updateUserBadge();
        updateTierLocking();
    }

    function logOut() {
        currentUser = null;
        localStorage.removeItem('nest-current-user');
        closeWebApp();
        updateUserBadge();
    }

    document.getElementById('logout-btn').addEventListener('click', logOut);

    // Sync Landing Page pricing cards CTAs to Register
    document.querySelectorAll('.plan-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.currentTarget.getAttribute('data-plan');
            openAuthModal(plan);
            authTabRegister.click(); // switch tab to sign-up
        });
    });

    // Main buttons gating
    enterAppBtn.addEventListener('click', () => {
        if (currentUser) {
            openWebApp();
        } else {
            openAuthModal();
        }
    });

    navGetStartedBtn.addEventListener('click', () => {
        if (currentUser) {
            openWebApp();
        } else {
            openAuthModal();
        }
    });

    // Update username & badges in top header
    function updateUserBadge() {
        const displayName = document.getElementById('user-display-name');
        const planBadge = document.getElementById('user-plan-badge');
        const displayAvatar = document.getElementById('user-display-avatar');

        if (currentUser) {
            const userObj = users.find(u => u.username === currentUser);
            displayName.textContent = currentUser;
            const plan = userObj ? userObj.plan : 'Free';
            planBadge.textContent = `${plan} Plan`;
            displayAvatar.src = userObj ? userObj.avatar : 'assets/avatar1.png';

            // Badge styling classes
            planBadge.className = 'task-badge';
            if (plan === 'Pro') {
                planBadge.classList.add('badge-work'); // green/teal
            } else if (plan === 'Premium') {
                planBadge.classList.add('badge-personal'); // sage
            } else {
                planBadge.classList.add('badge-habits'); // beige
            }
        } else {
            displayName.textContent = 'Guest';
            planBadge.textContent = 'Free Plan';
            planBadge.className = 'task-badge badge-habits';
            displayAvatar.src = 'assets/avatar1.png';
        }
    }

    // Lock/Unlock feature modules based on subscription tier
    function updateTierLocking() {
        if (!currentUser) return;
        const userObj = users.find(u => u.username === currentUser);
        const plan = userObj ? userObj.plan : 'Free';

        const calendarLock = document.getElementById('calendar-lock');
        const stopwatchLock = document.getElementById('stopwatch-lock');
        const countdownLock = document.getElementById('countdown-lock');
        const habitsLock = document.getElementById('habits-lock');

        // Reset
        calendarLock.classList.add('hidden');
        stopwatchLock.classList.add('hidden');
        countdownLock.classList.add('hidden');
        habitsLock.classList.add('hidden');

        // Apply locks
        if (plan === 'Free') {
            calendarLock.classList.remove('hidden');
            calendarLock.classList.add('active');

            stopwatchLock.classList.remove('hidden');
            stopwatchLock.classList.add('active');

            countdownLock.classList.remove('hidden');
            countdownLock.classList.add('active');

            habitsLock.classList.remove('hidden');
            habitsLock.classList.add('active');
        } else if (plan === 'Premium') {
            calendarLock.classList.remove('hidden');
            calendarLock.classList.add('active');
        }
        // Pro plan locks nothing
    }

    // Interactive instant upgrade trigger buttons inside lock screen
    document.querySelectorAll('.upgrade-trigger-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetPlan = e.currentTarget.getAttribute('data-target-plan');
            if (!currentUser) return;
            
            const userObj = users.find(u => u.username === currentUser);
            if (userObj) {
                userObj.plan = targetPlan;
                localStorage.setItem('nest-users', JSON.stringify(users));
                playNestChime();
                updateUserBadge();
                updateTierLocking();
                
                // Reload dashboard widgets
                renderCalendar();
                renderHabits();
            }
        });
    });

    // ==========================================
    // ===== WEB APP ROUTER & OVERLAY =====
    // ==========================================
    const webAppContainer = document.getElementById('web-app');
    const exitAppBtn = document.getElementById('exit-app-btn');
    const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    const appSidebar = document.querySelector('.app-sidebar');

    function openWebApp() {
        if (!currentUser) {
            openAuthModal();
            return;
        }

        webAppContainer.classList.add('active');
        document.documentElement.style.overflow = 'hidden'; // Lock main scroll
        
        updateUserBadge();
        updateTierLocking();
        loadRandomQuote();
        updateAppDate();

        // Refresh views to match current user databases
        renderCalendar();
        renderTaskList();
        renderHabits();

        renderDashboardTasks();
        renderDashboardHabits();
    }

    function closeWebApp() {
        webAppContainer.classList.remove('active');
        document.documentElement.style.overflow = 'auto'; // Restore scroll
        // Stop any running timers to be safe
        stopPomoTimer();
        stopStopwatch();
    }

    exitAppBtn.addEventListener('click', closeWebApp);

    sidebarToggleBtn.addEventListener('click', () => {
        appSidebar.classList.toggle('show');
    });

    // Sidebar View Switcher Logic
    const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
    const viewPanels = document.querySelectorAll('.view-panel');
    const viewTitle = document.getElementById('view-title');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all items
            menuItems.forEach(i => i.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');
            
            // Hide all view panels
            viewPanels.forEach(panel => panel.classList.add('hidden'));
            
            // Show target panel
            const targetView = item.getAttribute('data-view');
            const activePanel = document.getElementById(`${targetView}-view`);
            if (activePanel) {
                activePanel.classList.remove('hidden');
            }

            // Update View Title
            viewTitle.textContent = item.querySelector('span').textContent;

            // Close mobile sidebar if open
            appSidebar.classList.remove('show');
        });
    });

    function updateAppDate() {
        const now = new Date();
        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        document.getElementById('header-date').textContent = now.toLocaleDateString('en-US', options);
    }

    // ==========================================
    // ===== SYSTEM SOUND / ALARM GENERATOR =====
    // ==========================================
    function playNestChime() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const playTone = (freq, duration, startTime) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, startTime);
                
                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
                
                osc.start(startTime);
                osc.stop(startTime + duration);
            };
            
            const now = audioCtx.currentTime;
            // Coziest E major chord sweep (E5 -> G#5 -> B5)
            playTone(659.25, 0.4, now);
            playTone(830.61, 0.4, now + 0.12);
            playTone(987.77, 0.5, now + 0.24);
        } catch(e) {
            console.warn("Audio chime failed to play.", e);
        }
    }

    // ==========================================
    // ===== 1. INTERACTIVE CALENDAR ENGINE =====
    // ==========================================
    let calendarDate = new Date();
    let selectedDate = new Date();

    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarDaysContainer = document.getElementById('calendar-days-container');
    const selectedDateTitle = document.getElementById('selected-date-title');
    const dayEventsList = document.getElementById('day-events-list');

    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    const eventTitleInput = document.getElementById('event-title-input');
    const eventTimeInput = document.getElementById('event-time-input');
    const addEventSubmit = document.getElementById('add-event-submit');

    function renderCalendar() {
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();

        // Month Names
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarMonthYear.textContent = `${months[month]} ${year}`;

        // Get first day of the month & total days
        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        calendarDaysContainer.innerHTML = '';

        // Render empty/spacer blocks
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add('calendar-day', 'empty-day');
            calendarDaysContainer.appendChild(emptyDiv);
        }

        // Render month days
        const today = new Date();
        const calendarEvents = getEvents();

        for (let day = 1; day <= totalDays; day++) {
            const dayDiv = document.createElement('div');
            dayDiv.classList.add('calendar-day');
            dayDiv.textContent = day;

            const dayString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

            // Today marker
            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayDiv.classList.add('today');
            }

            // Selected day marker
            if (day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear()) {
                dayDiv.classList.add('selected');
            }

            // Has events indicator
            if (calendarEvents[dayString] && calendarEvents[dayString].length > 0) {
                dayDiv.classList.add('has-events');
            }

            // Click listener
            dayDiv.addEventListener('click', () => {
                selectedDate = new Date(year, month, day);
                renderCalendar();
                renderEventsList();
            });

            calendarDaysContainer.appendChild(dayDiv);
        }
        renderEventsList();
    }

    function renderEventsList() {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth() + 1;
        const day = selectedDate.getDate();
        const dateString = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        selectedDateTitle.textContent = `Events for ${selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
        dayEventsList.innerHTML = '';

        const calendarEvents = getEvents();
        const events = calendarEvents[dateString] || [];

        if (events.length === 0) {
            dayEventsList.innerHTML = '<div style="color: var(--color-text-muted); font-size: 0.95rem; text-align: center; padding: 20px;">No events scheduled for this day.</div>';
            return;
        }

        events.forEach((event, idx) => {
            const eventItem = document.createElement('div');
            eventItem.classList.add('event-item');
            eventItem.innerHTML = `
                <div class="event-details">
                    <h4>${event.title}</h4>
                    <p><i class="fa-regular fa-clock"></i> ${event.time || "All day"}</p>
                </div>
                <button class="delete-event-btn" data-index="${idx}"><i class="fa-solid fa-trash"></i></button>
            `;

            // Delete event handler
            eventItem.querySelector('.delete-event-btn').addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                const calendarEventsDb = getEvents();
                calendarEventsDb[dateString].splice(index, 1);
                if (calendarEventsDb[dateString].length === 0) {
                    delete calendarEventsDb[dateString];
                }
                localStorage.setItem(getUserKey('nest-events'), JSON.stringify(calendarEventsDb));
                renderEventsList();
                renderCalendar();
            });

            dayEventsList.appendChild(eventItem);
        });
    }

    addEventSubmit.addEventListener('click', () => {
        const title = eventTitleInput.value.trim();
        const time = eventTimeInput.value;
        if (!title) return;

        const dateString = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
        const calendarEventsDb = getEvents();

        if (!calendarEventsDb[dateString]) {
            calendarEventsDb[dateString] = [];
        }

        calendarEventsDb[dateString].push({
            id: Date.now(),
            title: title,
            time: time
        });

        localStorage.setItem(getUserKey('nest-events'), JSON.stringify(calendarEventsDb));
        eventTitleInput.value = '';
        eventTimeInput.value = '';

        renderEventsList();
        renderCalendar();
    });

    prevMonthBtn.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });

    // ==========================================
    // ===== 2. TIMER SYSTEM (POMODORO) =====
    // ==========================================
    let pomoInterval;
    let pomoSecondsRemaining = 1500; // 25 mins default
    let pomoTotalDuration = 1500;
    let pomoIsRunning = false;
    let pomoMode = 'work'; // 'work' | 'break' | 'long'

    const pomoDisplay = document.getElementById('pomo-time');
    const pomoProgress = document.getElementById('pomo-progress');
    const pomoModeLbl = document.getElementById('pomo-mode');
    const pomoStartBtn = document.getElementById('pomo-start');
    const pomoResetBtn = document.getElementById('pomo-reset');

    const dashTimerDisplay = document.getElementById('dash-timer-display');
    const dashTimerStatus = document.getElementById('dash-timer-status');
    const dashTimerBtn = document.getElementById('dash-timer-btn');

    function updatePomoUI() {
        const mins = Math.floor(pomoSecondsRemaining / 60);
        const secs = pomoSecondsRemaining % 60;
        const timeString = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        
        pomoDisplay.textContent = timeString;
        dashTimerDisplay.textContent = timeString;

        // Update progress circle ring
        const dashOffset = 283 - (pomoSecondsRemaining / pomoTotalDuration) * 283;
        pomoProgress.setAttribute('stroke-dashoffset', dashOffset);

        // Dashboard text synced
        if (pomoMode === 'work') {
            pomoModeLbl.textContent = 'Focus Time';
            dashTimerStatus.textContent = pomoIsRunning ? 'Stay Focused...' : 'Ready to Focus';
        } else {
            pomoModeLbl.textContent = 'Break Time';
            dashTimerStatus.textContent = 'Take a breather';
        }
    }

    function togglePomoTimer() {
        if (pomoIsRunning) {
            stopPomoTimer();
        } else {
            startPomoTimer();
        }
    }

    function startPomoTimer() {
        if (pomoIsRunning) return;
        pomoIsRunning = true;
        pomoStartBtn.textContent = 'Pause';
        pomoStartBtn.classList.remove('btn-start');
        pomoStartBtn.classList.add('btn-pause');
        dashTimerBtn.textContent = 'Pause';

        pomoInterval = setInterval(() => {
            if (pomoSecondsRemaining > 0) {
                pomoSecondsRemaining--;
                updatePomoUI();
            } else {
                playNestChime();
                // Toggle mode automatically
                if (pomoMode === 'work') {
                    pomoMode = 'break';
                    pomoTotalDuration = 300; // 5 min break
                } else {
                    pomoMode = 'work';
                    pomoTotalDuration = 1500; // 25 min focus
                }
                pomoSecondsRemaining = pomoTotalDuration;
                stopPomoTimer();
                updatePomoUI();
            }
        }, 1000);
    }

    function stopPomoTimer() {
        pomoIsRunning = false;
        clearInterval(pomoInterval);
        pomoStartBtn.textContent = 'Start';
        pomoStartBtn.classList.remove('btn-pause');
        pomoStartBtn.classList.add('btn-start');
        dashTimerBtn.textContent = 'Start';
        updatePomoUI();
    }

    pomoStartBtn.addEventListener('click', togglePomoTimer);
    dashTimerBtn.addEventListener('click', togglePomoTimer);

    pomoResetBtn.addEventListener('click', () => {
        stopPomoTimer();
        pomoMode = 'work';
        pomoTotalDuration = 1500;
        pomoSecondsRemaining = 1500;
        updatePomoUI();
    });

    // ==========================================
    // ===== 2. TIMER SYSTEM (STOPWATCH) =====
    // ==========================================
    let stopwatchInterval;
    let stopwatchMs = 0;
    let stopwatchIsRunning = false;
    let stopwatchLaps = [];

    const swTimeDisplay = document.getElementById('stopwatch-time');
    const swProgress = document.getElementById('stopwatch-progress');
    const swStartBtn = document.getElementById('stopwatch-start');
    const swResetBtn = document.getElementById('stopwatch-reset');
    const swLapBtn = document.getElementById('stopwatch-lap-btn');
    const swLapsContainer = document.getElementById('stopwatch-laps-container');

    function updateStopwatchUI() {
        const mins = Math.floor(stopwatchMs / 60000);
        const secs = Math.floor((stopwatchMs % 60000) / 1000);
        const centis = Math.floor((stopwatchMs % 1000) / 10);

        swTimeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;

        // Circular ring animation (revolving round every 60s)
        const total60 = 60000;
        const currentSecsProgress = stopwatchMs % total60;
        const dashOffset = 283 - (currentSecsProgress / total60) * 283;
        swProgress.setAttribute('stroke-dashoffset', dashOffset);
    }

    function startStopwatch() {
        if (stopwatchIsRunning) return;
        stopwatchIsRunning = true;
        swStartBtn.textContent = 'Pause';
        swStartBtn.classList.remove('btn-start');
        swStartBtn.classList.add('btn-pause');

        let lastTime = Date.now();
        stopwatchInterval = setInterval(() => {
            const now = Date.now();
            const elapsed = now - lastTime;
            stopwatchMs += elapsed;
            lastTime = now;
            updateStopwatchUI();
        }, 10);
    }

    function stopStopwatch() {
        stopwatchIsRunning = false;
        clearInterval(stopwatchInterval);
        swStartBtn.textContent = 'Start';
        swStartBtn.classList.remove('btn-pause');
        swStartBtn.classList.add('btn-start');
    }

    swStartBtn.addEventListener('click', () => {
        if (stopwatchIsRunning) {
            stopStopwatch();
        } else {
            startStopwatch();
        }
    });

    swResetBtn.addEventListener('click', () => {
        stopStopwatch();
        stopwatchMs = 0;
        stopwatchLaps = [];
        swLapsContainer.innerHTML = '';
        updateStopwatchUI();
    });

    swLapBtn.addEventListener('click', () => {
        if (!stopwatchIsRunning) return;
        const mins = Math.floor(stopwatchMs / 60000);
        const secs = Math.floor((stopwatchMs % 60000) / 1000);
        const centis = Math.floor((stopwatchMs % 1000) / 10);
        const lapTimeString = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
        
        stopwatchLaps.push(lapTimeString);

        const lapItem = document.createElement('div');
        lapItem.classList.add('lap-item');
        lapItem.innerHTML = `
            <span style="font-weight: 600; color: var(--color-primary-dark)">Lap ${stopwatchLaps.length}</span>
            <span>${lapTimeString}</span>
        `;
        swLapsContainer.insertBefore(lapItem, swLapsContainer.firstChild);
    });

    // ==========================================
    // ===== 2. TIMER SYSTEM (COUNTDOWN) =====
    // ==========================================
    let cdInterval;
    let cdSecondsRemaining = 600; // default 10 min
    let cdTotalDuration = 600;
    let cdIsRunning = false;

    const cdDisplay = document.getElementById('countdown-time');
    const cdProgress = document.getElementById('countdown-progress');
    const cdStartBtn = document.getElementById('countdown-start');
    const cdResetBtn = document.getElementById('countdown-reset');
    const cdPickers = document.getElementById('countdown-pickers');

    const cdHours = document.getElementById('countdown-hours');
    const cdMins = document.getElementById('countdown-minutes');
    const cdSecs = document.getElementById('countdown-seconds');

    function updateCountdownUI() {
        const hrs = Math.floor(cdSecondsRemaining / 3600);
        const mins = Math.floor((cdSecondsRemaining % 3600) / 60);
        const secs = cdSecondsRemaining % 60;

        let displayString = '';
        if (hrs > 0) {
            displayString = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        } else {
            displayString = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
        cdDisplay.textContent = displayString;

        // Progress Ring animation
        const dashOffset = 283 - (cdSecondsRemaining / cdTotalDuration) * 283;
        cdProgress.setAttribute('stroke-dashoffset', dashOffset);
    }

    function toggleCountdown() {
        if (cdIsRunning) {
            stopCountdown();
        } else {
            startCountdown();
        }
    }

    function startCountdown() {
        if (cdIsRunning) return;

        // If not running and pickers are visible, initialize duration from inputs
        if (!cdIsRunning && !cdPickers.classList.contains('hidden')) {
            const h = parseInt(cdHours.value) || 0;
            const m = parseInt(cdMins.value) || 0;
            const s = parseInt(cdSecs.value) || 0;
            const total = (h * 3600) + (m * 60) + s;
            if (total <= 0) return; // invalid duration
            
            cdTotalDuration = total;
            cdSecondsRemaining = total;
            cdPickers.classList.add('hidden');
        }

        cdIsRunning = true;
        cdStartBtn.textContent = 'Pause';
        cdStartBtn.classList.remove('btn-start');
        cdStartBtn.classList.add('btn-pause');

        cdInterval = setInterval(() => {
            if (cdSecondsRemaining > 0) {
                cdSecondsRemaining--;
                updateCountdownUI();
            } else {
                playNestChime();
                stopCountdown();
                resetCountdown();
            }
        }, 1000);
    }

    function stopCountdown() {
        cdIsRunning = false;
        clearInterval(cdInterval);
        cdStartBtn.textContent = 'Start';
        cdStartBtn.classList.remove('btn-pause');
        cdStartBtn.classList.add('btn-start');
    }

    function resetCountdown() {
        stopCountdown();
        cdPickers.classList.remove('hidden');
        const h = parseInt(cdHours.value) || 0;
        const m = parseInt(cdMins.value) || 0;
        const s = parseInt(cdSecs.value) || 0;
        cdSecondsRemaining = (h * 3600) + (m * 60) + s;
        cdTotalDuration = cdSecondsRemaining || 600;
        updateCountdownUI();
    }

    cdStartBtn.addEventListener('click', toggleCountdown);
    cdResetBtn.addEventListener('click', resetCountdown);

    // Sync input pickers on value changes when stopped
    [cdHours, cdMins, cdSecs].forEach(picker => {
        picker.addEventListener('change', () => {
            if (!cdIsRunning) {
                const h = parseInt(cdHours.value) || 0;
                const m = parseInt(cdMins.value) || 0;
                const s = parseInt(cdSecs.value) || 0;
                cdSecondsRemaining = (h * 3600) + (m * 60) + s;
                cdTotalDuration = cdSecondsRemaining || 600;
                updateCountdownUI();
            }
        });
    });

    // Handle Timer Tab Switch
    const timerTabBtns = document.querySelectorAll('.timers-tabs .tab-btn');
    const timerPanels = document.querySelectorAll('.timer-panel');

    timerTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timerTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            timerPanels.forEach(panel => panel.classList.add('hidden'));
            const targetTimer = btn.getAttribute('data-timer');
            document.getElementById(`${targetTimer}-panel`).classList.remove('hidden');
        });
    });

    // ==========================================
    // ===== 3. TASK MANAGER (TO-DO LIST) =====
    // ==========================================
    const tasksList = document.getElementById('tasks-list');
    const taskInput = document.getElementById('task-input');
    const taskCategory = document.getElementById('task-category');
    const addTaskBtn = document.getElementById('add-task-btn');

    const tasksProgressText = document.getElementById('tasks-progress-text');
    const tasksProgressBar = document.getElementById('tasks-progress-bar');
    const totalTasksCount = document.getElementById('total-tasks-count');
    const completedTasksCount = document.getElementById('completed-tasks-count');
    const pendingTasksCount = document.getElementById('pending-tasks-count');

    function renderTaskList() {
        tasksList.innerHTML = '';
        const currentTasks = getTasks();

        if (currentTasks.length === 0) {
            tasksList.innerHTML = '<div style="color: var(--color-text-muted); text-align: center; padding: 30px;">Your task nest is empty. Add a task to begin!</div>';
        } else {
            currentTasks.forEach(task => {
                const taskItem = document.createElement('div');
                taskItem.classList.add('task-item');
                if (task.completed) taskItem.classList.add('completed');

                taskItem.innerHTML = `
                    <div class="task-item-left">
                        <div class="task-checkbox-custom" data-id="${task.id}">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <span class="task-title">${task.title}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <span class="task-badge badge-${task.category}">${task.category}</span>
                        <button class="delete-event-btn delete-task-btn" data-id="${task.id}" style="font-size: 1.1rem;"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `;

                // Task toggle checkbox listener
                taskItem.querySelector('.task-checkbox-custom').addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    const taskListDb = getTasks();
                    const targetTask = taskListDb.find(t => t.id === id);
                    if (targetTask) {
                        targetTask.completed = !targetTask.completed;
                        localStorage.setItem(getUserKey('nest-tasks'), JSON.stringify(taskListDb));
                        renderTaskList();
                        renderDashboardTasks();
                    }
                });

                // Task delete listener
                taskItem.querySelector('.delete-task-btn').addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    const taskListDb = getTasks().filter(t => t.id !== id);
                    localStorage.setItem(getUserKey('nest-tasks'), JSON.stringify(taskListDb));
                    renderTaskList();
                    renderDashboardTasks();
                });

                tasksList.appendChild(taskItem);
            });
        }

        updateTaskStats();
    }

    function updateTaskStats() {
        const currentTasks = getTasks();
        const total = currentTasks.length;
        const completed = currentTasks.filter(t => t.completed).length;
        const pending = total - completed;

        totalTasksCount.textContent = total;
        completedTasksCount.textContent = completed;
        pendingTasksCount.textContent = pending;

        const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);
        tasksProgressText.textContent = `${progressPercent}% Completed`;
        tasksProgressBar.style.width = `${progressPercent}%`;
    }

    addTaskBtn.addEventListener('click', () => {
        const title = taskInput.value.trim();
        const category = taskCategory.value;
        if (!title) return;

        const taskListDb = getTasks();
        taskListDb.push({
            id: Date.now(),
            title: title,
            completed: false,
            category: category
        });

        localStorage.setItem(getUserKey('nest-tasks'), JSON.stringify(taskListDb));
        taskInput.value = '';
        renderTaskList();
        renderDashboardTasks();
    });

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });

    // Render tasks list in the main Dashboard Widget
    function renderDashboardTasks() {
        const dashList = document.getElementById('dash-tasks-list');
        dashList.innerHTML = '';

        const currentTasks = getTasks();
        const pendingTasks = currentTasks.filter(t => !t.completed).slice(0, 3);

        if (pendingTasks.length === 0) {
            dashList.innerHTML = `
                <li class="dashboard-list-item" style="color: var(--color-text-muted); font-size: 0.95rem; justify-content: center;">
                    No pending tasks! Rest easy.
                </li>
            `;
            return;
        }

        pendingTasks.forEach(task => {
            const li = document.createElement('li');
            li.classList.add('dashboard-list-item');
            li.innerHTML = `
                <span style="font-weight: 500;">${task.title}</span>
                <span class="task-badge badge-${task.category}" style="font-size: 0.75rem;">${task.category}</span>
            `;
            dashList.appendChild(li);
        });
    }

    // ==========================================
    // ===== 4. HABITS TRACKER ENGINE =====
    // ==========================================
    const habitsTableHeader = document.getElementById('habits-table-header');
    const habitsListContainer = document.getElementById('habits-list-container');
    const newHabitInput = document.getElementById('new-habit-input');
    const addHabitBtn = document.getElementById('add-habit-btn');

    // Get last 7 days list
    function getLast7Days() {
        const result = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            result.push(d);
        }
        return result;
    }

    function renderHabits() {
        const last7Days = getLast7Days();

        // 1. Build Table Headers
        habitsTableHeader.innerHTML = '<div>Habit</div>';
        last7Days.forEach(day => {
            const dayName = day.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = day.getDate();
            const headerDiv = document.createElement('div');
            headerDiv.innerHTML = `<span style="font-size: 0.85rem; color: var(--color-text-muted);">${dayName}</span><br>${dayNum}`;
            habitsTableHeader.appendChild(headerDiv);
        });

        // 2. Build rows
        habitsListContainer.innerHTML = '';
        const currentHabits = getHabits();

        currentHabits.forEach(habit => {
            const row = document.createElement('div');
            row.classList.add('habit-row');

            const infoDiv = document.createElement('div');
            infoDiv.classList.add('habit-info');
            infoDiv.innerHTML = `
                <span class="habit-title">${habit.title}</span>
                <span class="habit-streak"><i class="fa-solid fa-bolt" style="color: var(--color-primary-dark);"></i> Streak: ${habit.streak} days</span>
            `;
            row.appendChild(infoDiv);

            // Create columns for each of the last 7 days
            last7Days.forEach(day => {
                const dateStr = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
                const checkDiv = document.createElement('div');
                checkDiv.classList.add('habit-day-check');

                const checkbox = document.createElement('div');
                checkbox.classList.add('habit-checkbox');
                if (habit.completedDays[dateStr]) checkbox.classList.add('checked');
                checkbox.innerHTML = '<i class="fa-solid fa-check"></i>';

                checkbox.addEventListener('click', () => {
                    const habitsDb = getHabits();
                    const targetHabit = habitsDb.find(h => h.id === habit.id);
                    if (targetHabit) {
                        targetHabit.completedDays[dateStr] = !targetHabit.completedDays[dateStr];
                        calculateStreak(targetHabit);
                        localStorage.setItem(getUserKey('nest-habits'), JSON.stringify(habitsDb));
                        renderHabits();
                        renderDashboardHabits();
                    }
                });

                checkDiv.appendChild(checkbox);
                row.appendChild(checkDiv);
            });

            habitsListContainer.appendChild(row);
        });
    }

    function calculateStreak(habit) {
        let streak = 0;
        const today = new Date();
        
        // Count backwards from today
        for (let i = 0; i < 30; i++) {
            const d = new Date();
            d.setDate(today.getDate() - i);
            const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            
            if (habit.completedDays[dateStr]) {
                streak++;
            } else {
                // If it's today and empty, check yesterday to keep streak alive
                if (i === 0) continue;
                break;
            }
        }
        habit.streak = streak;
    }

    addHabitBtn.addEventListener('click', () => {
        const title = newHabitInput.value.trim();
        if (!title) return;

        const habitsDb = getHabits();
        habitsDb.push({
            id: Date.now(),
            title: title,
            completedDays: {},
            streak: 0
        });

        localStorage.setItem(getUserKey('nest-habits'), JSON.stringify(habitsDb));
        newHabitInput.value = '';
        renderHabits();
        renderDashboardHabits();
    });

    newHabitInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addHabitBtn.click();
        }
    });

    // Dashboard quick widgets render
    function renderDashboardHabits() {
        const dashHabitContainer = document.getElementById('dash-habits-container');
        dashHabitContainer.innerHTML = '';

        const currentHabits = getHabits();

        if (currentHabits.length === 0) {
            dashHabitContainer.innerHTML = '<p style="color: var(--color-text-muted); font-size: 0.95rem;">No habits set up yet.</p>';
            return;
        }

        const grid = document.createElement('div');
        grid.style.display = 'grid';
        grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))';
        grid.style.gap = '15px';
        grid.style.marginTop = '10px';

        const today = new Date();
        const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

        currentHabits.slice(0, 3).forEach(habit => {
            const isCompletedToday = habit.completedDays[dateStr] || false;

            const card = document.createElement('div');
            card.style.display = 'flex';
            card.style.alignItems = 'center';
            card.style.justifyContent = 'space-between';
            card.style.padding = '12px 18px';
            card.style.borderRadius = 'var(--radius-sm)';
            card.style.backgroundColor = 'var(--color-background)';
            card.style.border = '1px solid var(--color-border)';

            card.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 4px;">
                    <span style="font-weight: 600; font-size: 0.95rem;">${habit.title}</span>
                    <span style="font-size: 0.8rem; color: var(--color-text-muted);"><i class="fa-solid fa-bolt" style="color: var(--color-primary-dark)"></i> Streak: ${habit.streak}d</span>
                </div>
                <button class="habit-checkbox ${isCompletedToday ? 'checked' : ''}" data-id="${habit.id}" style="width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 2px solid var(--color-border);">
                    <i class="fa-solid fa-check" style="font-size: 0.75rem; color: var(--color-white); opacity: ${isCompletedToday ? 1 : 0}"></i>
                </button>
            `;

            card.querySelector('button').addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const habitsDb = getHabits();
                const h = habitsDb.find(habitObj => habitObj.id === id);
                if (h) {
                    h.completedDays[dateStr] = !h.completedDays[dateStr];
                    calculateStreak(h);
                    localStorage.setItem(getUserKey('nest-habits'), JSON.stringify(habitsDb));
                    renderHabits();
                    renderDashboardHabits();
                }
            });

            grid.appendChild(card);
        });

        dashHabitContainer.appendChild(grid);
    }

    // Initialize user profile badge on load
    updateUserBadge();
});
