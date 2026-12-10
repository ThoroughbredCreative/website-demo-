// Light/dark toggle. The saved choice is applied by the inline script in each page's <head>.
const root = document.documentElement;

document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
});

// Mobile menu
const menuBtn = document.getElementById('menu-toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
    }
});

// Copy email address, for visitors without a mail app set up
document.querySelectorAll('[data-copy]').forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.copy);
            btn.textContent = 'Copied';
        } catch (e) {
            btn.textContent = 'Copy failed';
        }
        setTimeout(() => { btn.textContent = label; }, 2000);
    });
});
