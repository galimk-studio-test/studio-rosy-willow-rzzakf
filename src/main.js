import './styles.css';

const app = document.querySelector('#app');
const heading = document.createElement('h1');
heading.className = 'widget-heading';
heading.textContent = 'Studio One';
app.replaceChildren(heading);

// Keep the heading's computed blue current when the host or OS theme changes.
function applyThemeColor() {
    const color = getComputedStyle(document.documentElement)
        .getPropertyValue('--brand-blue')
        .trim();
    if (color) heading.style.color = color;
}

applyThemeColor();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener('change', applyThemeColor);

const themeObserver = new MutationObserver(applyThemeColor);
themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
});
