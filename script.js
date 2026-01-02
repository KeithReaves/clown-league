// Load data from localStorage OR use defaults if empty
let champions = JSON.parse(localStorage.getItem('clown_champions')) || [
    { year: '2022', name: 'Team Awesome', owner: 'John Doe' },
    { year: '2021', name: 'The Dominators', owner: 'Jane Smith' }
];

let losers = JSON.parse(localStorage.getItem('clown_losers')) || [
    { year: '2022', name: 'Team Terrible', owner: 'Bob Brown' },
    { year: '2021', name: 'The Failures', owner: 'Alice Green' }
];

// Load authentication state
let isAdmin = localStorage.getItem('clown_isAdmin') === 'true';
let isLoggedIn = localStorage.getItem('clown_isLoggedIn') === 'true';

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('main');
    
    // GATEKEEPER logic
    if (!isLoggedIn) {
        if (mainContent) mainContent.classList.add('hidden');
        showAuthModal();
    } else {
        if (mainContent) mainContent.classList.remove('hidden');
    }

    renderChampions();
    renderLosers();
    checkAuth();
});

// --- PERSISTENCE HELPERS ---
function saveChampions() {
    localStorage.setItem('clown_champions', JSON.stringify(champions));
}

function saveLosers() {
    localStorage.setItem('clown_losers', JSON.stringify(losers));
}

// --- RENDER FUNCTIONS ---
function renderChampions() {
    const container = document.getElementById('champions-list');
    if (!container) return;
    container.innerHTML = champions.map(champ => `
        <div class="flex justify-between items-center p-3 bg-gray-800 rounded border border-gray-700">
            <div>
                <span class="font-bold text-blue-500">${champ.year}:</span> ${champ.name} (${champ.owner})
            </div>
            ${isAdmin ? `
            <div class="flex space-x-2">
                <button onclick="editChampion('${champ.year}')" class="text-gray-400 hover:text-white"><i data-feather="edit-2" class="w-4 h-4"></i></button>
                <button onclick="deleteChampion('${champ.year}')" class="text-gray-400 hover:text-red-500"><i data-feather="trash-2" class="w-4 h-4"></i></button>
            </div>
            ` : ''}
        </div>
    `).join('');
    if (window.feather) feather.replace();
}

function renderLosers() {
    const container = document.getElementById('losers-list');
    if (!container) return;
    container.innerHTML = losers.map(loser => `
        <div class="flex justify-between items-center p-3 bg-gray-800 rounded border border-gray-700">
            <div>
                <span class="font-bold text-red-500">${loser.year}:</span> ${loser.name} (${loser.owner})
            </div>
            ${isAdmin ? `
            <div class="flex space-x-2">
                <button onclick="editLoser('${loser.year}')" class="text-gray-400 hover:text-white"><i data-feather="edit-2" class="w-4 h-4"></i></button>
                <button onclick="deleteLoser('${loser.year}')" class="text-gray-400 hover:text-red-500"><i data-feather="trash-2" class="w-4 h-4"></i></button>
            </div>
            ` : ''}
        </div>
    `).join('');
    if (window.feather) feather.replace();
}

// --- ACTION FUNCTIONS ---
function addChampion() {
    const year = prompt('Enter year:');
    const name = prompt('Enter team name:');
    const owner = prompt('Enter owner name:');
    
    if (year && name && owner) {
        champions.unshift({ year, name, owner });
        champions.sort((a, b) => b.year - a.year);
        saveChampions();
        renderChampions();
    }
}

function editChampion(year) {
    const index = champions.findIndex(c => c.year === year);
    if (index === -1) return;
    const newName = prompt('Edit team name:', champions[index].name);
    const newOwner = prompt('Edit owner name:', champions[index].owner);
    if (newName && newOwner) {
        champions[index].name = newName;
        champions[index].owner = newOwner;
        saveChampions();
        renderChampions();
    }
}

function deleteChampion(year) {
    if (confirm('Delete this champion?')) {
        champions = champions.filter(c => c.year !== year);
        saveChampions();
        renderChampions();
    }
}

function addLoser() {
    const year = prompt('Enter year:');
    const name = prompt('Enter team name:');
    const owner = prompt('Enter owner name:');
    if (year && name && owner) {
        losers.unshift({ year, name, owner });
        losers.sort((a, b) => b.year - a.year);
        saveLosers();
        renderLosers();
    }
}

function editLoser(year) {
    const index = losers.findIndex(l => l.year === year);
    if (index === -1) return;
    const newName = prompt('Edit team name:', losers[index].name);
    const newOwner = prompt('Edit owner name:', losers[index].owner);
    if (newName && newOwner) {
        losers[index].name = newName;
        losers[index].owner = newOwner;
        saveLosers();
        renderLosers();
    }
}

function deleteLoser(year) {
    if (confirm('Delete this loser?')) {
        losers = losers.filter(l => l.year !== year);
        saveLosers();
        renderLosers();
    }
}

// --- AUTH FUNCTIONS ---

function showAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('hidden');
}

function hideAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('hidden');
}

// This is the function that handles the form submission
function handleLogin(event) {
    event.preventDefault(); // Stop page from refreshing
    
    // Look specifically inside the custom-auth-modal component
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('clown_isLoggedIn', 'true');
        localStorage.setItem('clown_isAdmin', 'true');
        location.reload(); // Refresh to show admin controls
    } else if (username === 'user' && password === 'user123') {
        localStorage.setItem('clown_isLoggedIn', 'true');
        localStorage.setItem('clown_isAdmin', 'false');
        location.reload(); // Refresh to show content
    } else {
        alert('Invalid credentials, you clown.');
    }
}

function logout() {
    localStorage.removeItem('clown_isAdmin');
    localStorage.removeItem('clown_isLoggedIn');
    window.location.href = 'index.html';
}

function checkAuth() {
    const adminChampionControls = document.getElementById('admin-champion-controls');
    const adminLoserControls = document.getElementById('admin-loser-controls');
    
    if (adminChampionControls) adminChampionControls.classList.toggle('hidden', !isAdmin);
    if (adminLoserControls) adminLoserControls.classList.toggle('hidden', !isAdmin);
}

// Re-attach the event listener every time the page loads
document.addEventListener('submit', (e) => {
    if (e.target.closest('form')) {
        handleLogin(e);
    }
});