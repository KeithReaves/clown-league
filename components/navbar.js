class CustomNavbar extends HTMLElement {
    connectedCallback() {
        const loggedIn = localStorage.getItem('clown_isLoggedIn') === 'true';
        
        this.innerHTML = `
            <nav class="bg-gray-900 text-white shadow-lg">
                <div class="container mx-auto px-4">
                    <div class="flex justify-between items-center h-16">
                        <div class="flex items-center space-x-4">
                            <a href="index.html" class="text-xl font-bold text-blue-500">Clown League</a>
                        </div>
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="index.html" class="hover:text-blue-500">Home</a>
                            <a href="rules.html" class="hover:text-blue-500">Rules</a>
                            <a href="draft.html" class="hover:text-blue-500">Draft Results</a>
                            <a href="bets.html" class="hover:text-blue-500">Shotgun Bets</a>
                        </div>
                        <div class="flex items-center space-x-4">
                            <button id="nav-auth-btn" class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors">
                                ${loggedIn ? 'Logout' : 'Login'}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        this.querySelector('#nav-auth-btn').addEventListener('click', () => {
            if (localStorage.getItem('clown_isLoggedIn') === 'true') {
                logout(); // Function in script.js
            } else {
                showAuthModal(); // Function in script.js
            }
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);