class CustomAuthModal extends HTMLElement {
    connectedCallback() {
        // We do not use attachShadow so that script.js can access the input IDs
        this.innerHTML = `
            <style>
                .modal-overlay {
                    background-color: rgba(0, 0, 0, 0.9);
                }
                .modal-container {
                    animation: modalFadeIn 0.3s ease-out;
                }
                @keyframes modalFadeIn {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            </style>
            <div id="auth-modal" class="hidden fixed inset-0 z-50 overflow-y-auto">
                <div class="modal-overlay fixed inset-0"></div>
                <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                    <div class="modal-container inline-block align-bottom bg-gray-900 border border-gray-700 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                        <div class="px-8 py-8">
                            <div class="text-center mb-8">
                                <h3 class="text-3xl font-bold text-blue-500">Clown League</h3>
                                <p class="text-gray-400 mt-2">Authentication Required</p>
                            </div>
                            <form id="login-form" onsubmit="login(event)" class="space-y-6">
                                <div>
                                    <label for="username" class="block text-sm font-medium text-gray-300 mb-1">Username</label>
                                    <input type="text" id="username" required class="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white">
                                </div>
                                <div>
                                    <label for="password" class="block text-sm font-medium text-gray-300 mb-1">Password</label>
                                    <input type="password" id="password" required class="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white">
                                </div>
                                <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition-colors">
                                    Enter the League
                                </button>
                            </form>
                            <div class="mt-6 text-center text-xs text-gray-500">
                                <p>Admin: admin / admin123</p>
                                <p>User: user / user123</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('custom-auth-modal', CustomAuthModal);