// --- Routing Logic ---
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Deactivate all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if(targetPage) {
        targetPage.classList.add('active');
    }
    
    // Activate correct nav link
    const activeLink = document.querySelector(`.nav-link[data-target="${pageId}"]`);
    if(activeLink) {
        activeLink.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Event listeners for Nav Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.getAttribute('data-target');
        navigateTo(target);
    });
});

// --- Auth Logic ---
function switchAuth(type) {
    const tabs = document.querySelectorAll('.auth-tabs .tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    const btn = document.querySelector('#auth-form button');
    const nameInputGroup = document.getElementById('name-input-group');
    
    if(type === 'login') {
        tabs[0].classList.add('active');
        btn.textContent = 'Login';
        if(nameInputGroup) nameInputGroup.style.display = 'none';
    } else {
        tabs[1].classList.add('active');
        btn.textContent = 'Sign Up';
        if(nameInputGroup) nameInputGroup.style.display = 'block';
    }
}

function handleAuth(e) {
    e.preventDefault();
    
    // Capture name if provided
    const nameInput = document.getElementById('auth-name');
    let userName = 'Alex'; // Default fallback
    
    if(nameInput && nameInput.value.trim() !== '') {
        userName = nameInput.value.trim();
    } else {
        // Try to get name from email (before @)
        const emailInput = document.querySelector('input[type="email"]');
        if(emailInput && emailInput.value) {
            userName = emailInput.value.split('@')[0];
            // Capitalize first letter
            userName = userName.charAt(0).toUpperCase() + userName.slice(1);
        }
    }
    
    // Update UI with Name
    const navUserName = document.getElementById('nav-user-name');
    if(navUserName) navUserName.textContent = userName;
    
    const dashUserName = document.getElementById('dashboard-user-name');
    if(dashUserName) dashUserName.textContent = userName;
    
    // Hide auth button and show profile in navbar
    const authBtn = document.getElementById('nav-auth-btn');
    if(authBtn) authBtn.style.display = 'none';
    
    const navProfile = document.getElementById('nav-profile');
    if(navProfile) navProfile.style.display = 'flex';
    
    // Simulate login
    alert('Authentication successful! Welcome to NutriSmart.');
    navigateTo('dashboard');
}

// --- Dashboard Logic ---
let waterCount = 4;
const MAX_WATER = 8;

function renderWaterTracker() {
    const container = document.getElementById('water-glasses');
    const countDisplay = document.getElementById('water-count');
    
    if(!container || !countDisplay) return;
    
    container.innerHTML = '';
    countDisplay.textContent = waterCount;
    
    for(let i = 0; i < MAX_WATER; i++) {
        const icon = document.createElement('i');
        icon.className = `ph ph-drop glass-icon ${i < waterCount ? 'filled' : ''}`;
        container.appendChild(icon);
    }
}

function addWater() {
    if(waterCount < MAX_WATER) {
        waterCount++;
        renderWaterTracker();
    }
}

function renderDashboardMeals() {
    const container = document.getElementById('dashboard-meals');
    if(!container) return;
    
    // Display first two meals
    const mealsHtml = DUMMY_DATA.meals.slice(0, 2).map(meal => `
        <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
            <div style="display:flex; align-items:center; gap: 10px;">
                <i class="ph ${meal.icon}" style="color: var(--accent-1); font-size: 1.5rem;"></i>
                <div>
                    <strong>${meal.name}</strong>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${meal.calories} kcal</div>
                </div>
            </div>
            <button class="btn btn-outline" style="padding: 5px 10px; font-size: 0.8rem;">Log</button>
        </div>
    `).join('');
    container.innerHTML = mealsHtml;
}

// --- Recommendations Logic ---
function renderRecommendations() {
    const container = document.getElementById('reco-grid');
    if(!container) return;
    
    const html = DUMMY_DATA.meals.map(meal => `
        <div class="meal-card glass">
            <div class="meal-img-placeholder">
                <i class="ph ${meal.icon}"></i>
            </div>
            <h3>${meal.name}</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem;">${meal.calories} Calories</p>
            <div class="meal-tags">
                ${meal.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="meal-tags" style="margin-top: 5px;">
                <span class="tag ai-reason"><i class="ph ph-sparkle"></i> AI Reason: ${meal.aiReason}</span>
            </div>
            <button class="btn btn-primary w-100" style="margin-top: auto;">Add to Plan</button>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

// --- Budget Logic ---
function renderExpenses() {
    const container = document.getElementById('expense-list');
    if(!container) return;
    
    const html = DUMMY_DATA.expenses.map(exp => `
        <li>
            <div>
                <strong>${exp.item}</strong>
                <div style="font-size: 0.8rem; color: var(--text-muted);">${exp.date}</div>
            </div>
            <strong style="color: #ef4444;">-$${exp.amount.toFixed(2)}</strong>
        </li>
    `).join('');
    
    container.innerHTML = html;
}

// --- Chatbot Logic ---
function sendMessage() {
    const input = document.getElementById('chat-input-field');
    const messagesContainer = document.getElementById('chat-messages');
    
    const text = input.value.trim();
    if(!text) return;
    
    // Append user message
    messagesContainer.innerHTML += `
        <div class="message user">
            <div class="bubble">${text}</div>
        </div>
    `;
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        const randomResponse = DUMMY_DATA.chatResponses[Math.floor(Math.random() * DUMMY_DATA.chatResponses.length)];
        messagesContainer.innerHTML += `
            <div class="message ai">
                <div class="bubble">${randomResponse}</div>
            </div>
        `;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}

document.getElementById('chat-input-field')?.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderWaterTracker();
    renderDashboardMeals();
    renderRecommendations();
    renderExpenses();
    
    // Handle initial hash in URL if present
    const hash = window.location.hash.substring(1);
    if(hash && document.getElementById(hash)) {
        navigateTo(hash);
    }
});
