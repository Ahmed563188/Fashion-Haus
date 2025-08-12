const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');

if (toggle) {
    toggle.addEventListener('click', () => {
        const open = menu.style.display === 'flex';
        menu.style.display = open ? 'none' : 'flex';
        if (!open) {
            menu.style.flexDirection = 'column';
            menu.style.gap = '14px';
            menu.style.background = '#fff';
            menu.style.position = 'absolute';
            menu.style.insetInline = '0';
            menu.style.top = '64px';
            menu.style.padding = '16px 6%';
            menu.style.borderBottom = '1px solid #eef2ff';
            menu.style.zIndex = '40';
        }
    });
}