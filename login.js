document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode'); // Get the 'mode' query parameter

    if (mode === 'signup') {
        toggleForm(); // Switch to Sign Up mode
    }
});

function toggleForm() {
    const formContainer = document.querySelector('.form-container');
    if (!formContainer) {
        console.error('Form container not found.');
        return;
    }

    const heading = formContainer.querySelector('h2');
    const button = formContainer.querySelector('button');
    const toggleLink = formContainer.querySelector('.toggle-link');

    if (!heading || !button || !toggleLink) {
        console.error('One or more form elements are missing.');
        return;
    }

    const isLogin = heading.textContent === 'Login';

    heading.textContent = isLogin ? 'Sign Up' : 'Login';
    button.textContent = isLogin ? 'Sign Up' : 'Login';
    toggleLink.textContent = isLogin
        ? 'Already have an account? Login'
        : "Don't have an account? Sign up";
}