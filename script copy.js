// Sample data - in a real app this would come from a database
let champions = [
    { year: '2022', name: 'Team Awesome', owner: 'John Doe' },
    { year: '2021', name: 'The Dominators', owner: 'Jane Smith' },
    { year: '2020', name: 'Fantasy Kings', owner: 'Mike Johnson' }
];

let losers = [
    { year: '2022', name: 'Team Terrible', owner: 'Bob Brown' },
    { year: '2021', name: 'The Failures', owner: 'Alice Green' },
    { year: '2020', name: 'Fantasy Fools', owner: 'Charlie White' }
];

// Load authentication state from localStorage
let isAdmin = localStorage.getItem('clown_isAdmin') === 'true';
let isLoggedIn = localStorage.getItem('clown_isLoggedIn') === 'true';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('main');
    
    // GATEKEEPER: If not logged in, hide content and show modal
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

function renderChampions() {
    const container = document.getElementById('champions-list');
    if (!container) return;
    container.innerHTML = champions.map(champ => `
        <div class="flex justify-between items-center p-3 bg-gray-800 rounded">
            <div>
                <span class="font-bold">${champ.year}:</span> ${champ.name} (${champ.owner})
            </div>
            ${isAdmin ? `
            <div class="flex space-x-2">
                <button onclick="editChampion('${champ.year}')" class="text-yellow-400 hover:text-yellow-300">
                    <i data-feather="edit"></i>
                </button>
                <button onclick="deleteChampion('${champ.year}')" class="text-red-400 hover:text-red-300">
                    <i data-feather="trash-2"></i>
                </button>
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
        <div class="flex justify-between items-center p-3 bg-gray-800 rounded">
            <div>
                <span class="font-bold">${loser.year}:</span> ${loser.name} (${loser.owner})
            </div>
            ${isAdmin ? `
            <div class="flex space-x-2">
                <button onclick="editLoser('${loser.year}')" class="text-yellow-400 hover:text-yellow-300">
                    <i data-feather="edit"></i>
                </button>
                <button onclick="deleteLoser('${loser.year}')" class="text-red-400 hover:text-red-300">
                    <i data-feather="trash-2"></i>
                </button>
            </div>
            ` : ''}
        </div>
    `).join('');
    if (window.feather) feather.replace();
}

function checkAuth() {
    const champControls = document.getElementById('admin-champion-controls');
    const loserControls = document.getElementById('admin-loser-controls');
    
    if (champControls) champControls.classList.toggle('hidden', !isAdmin);
    if (loserControls) loserControls.classList.toggle('hidden', !isAdmin);
}

function showAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('hidden');
}

function hideAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('hidden');
}

function login(e) {
    e.preventDefault();
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    if (!usernameInput || !passwordInput) return;

    const username = usernameInput.value;
    const password = passwordInput.value;
    
    if (username === 'admin' && password === 'admin123') {
        isAdmin = true;
        isLoggedIn = true;
    } else if (username === 'user' && password === 'user123') {
        isAdmin = false;
        isLoggedIn = true;
    } else {
        alert('Invalid credentials');
        return;
    }
    
    // Save state to localStorage
    localStorage.setItem('clown_isAdmin', isAdmin);
    localStorage.setItem('clown_isLoggedIn', isLoggedIn);

    // Reveal content
    const mainContent = document.querySelector('main');
    if (mainContent) mainContent.classList.remove('hidden');
    
    hideAuthModal();
    checkAuth();
    renderChampions();
    renderLosers();
    
    // Refresh the page to update the Navbar state
    window.location.reload();
}

function logout() {
    localStorage.removeItem('clown_isAdmin');
    localStorage.removeItem('clown_isLoggedIn');
    window.location.reload();
}

// Admin functions
function addChampion() {
    const year = prompt('Enter year:');
    const name = prompt('Enter team name:');
    const owner = prompt('Enter owner name:');
    
    if (year && name && owner) {
        champions.push({ year, name, owner });
        renderChampions();
    }
}

function editChampion(year) {
    const champ = champions.find(c => c.year === year);
    if (!champ) return;
    
    const newName = prompt('Edit team name:', champ.name);
    const newOwner = prompt('Edit owner name:', champ.owner);
    
    if (newName && newOwner) {
        champ.name = newName;
        champ.owner = newOwner;
        renderChampions();
    }
}

function deleteChampion(year) {
    if (confirm('Are you sure you want to delete this champion?')) {
        champions = champions.filter(c => c.year !== year);
        renderChampions();
    }
}

function addLoser() {
    const year = prompt('Enter year:');
    const name = prompt('Enter team name:');
    const owner = prompt('Enter owner name:');
    
    if (year && name && owner) {
        losers.push({ year, name, owner });
        renderLosers();
    }
}

function editLoser(year) {
    const loser = losers.find(l => l.year === year);
    if (!loser) return;
    
    const newName = prompt('Edit team name:', loser.name);
    const newOwner = prompt('Edit owner name:', loser.owner);
    
    if (newName && newOwner) {
        loser.name = newName;
        loser.owner = newOwner;
        renderLosers();
    }
}

function deleteLoser(year) {
    if (confirm('Are you sure you want to delete this loser?')) {
        losers = losers.filter(l => l.year !== year);
        renderLosers();
    }
}