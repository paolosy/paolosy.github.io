const links = document.querySelectorAll('.headline-link');
const panels = document.querySelectorAll('.content-panel');

function activateSection(targetId) {
    const targetPanel = document.getElementById(targetId);
    if (!targetPanel) return;

    links.forEach(link => {
        const isTarget = link.dataset.target === targetId;
        link.classList.toggle('active', isTarget);
        if (isTarget) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    if (targetPanel.classList.contains('theme-light')) {
        document.body.classList.remove('theme-dark');
        document.body.classList.add('theme-light');
    } else if (targetPanel.classList.contains('theme-dark')) {
        document.body.classList.remove('theme-light');
        document.body.classList.add('theme-dark');
    }

    panels.forEach(panel => {
        const inner = panel.querySelector('.body-copy, .social-list');
        if (panel === targetPanel) {
            panel.hidden = false;
            panel.classList.add('active');
            if (inner) {
                inner.classList.remove('in');
                void inner.offsetWidth;
                requestAnimationFrame(() => inner.classList.add('in'));
            }
        } else {
            panel.hidden = true;
            panel.classList.remove('active');
            if (inner) inner.classList.remove('in');
        }
    });
}

links.forEach((link, index) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.dataset.target;
        activateSection(targetId);
        history.replaceState(null, '', '#' + targetId);
    });

    link.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const nextIndex = e.key === 'ArrowDown'
                ? (index + 1) % links.length
                : (index - 1 + links.length) % links.length;
            const nextLink = links[nextIndex];
            nextLink.focus();
            activateSection(nextLink.dataset.target);
            history.replaceState(null, '', '#' + nextLink.dataset.target);
        }
    });
});

// Initialize from URL hash if valid, otherwise default to hero
const initialHash = window.location.hash.replace('#', '');
const initialEl = initialHash ? document.getElementById(initialHash) : null;
const initialTarget = initialEl && initialEl.classList.contains('content-panel') ? initialHash : 'hero';
activateSection(initialTarget);

// Copy handle to clipboard for gamer tags
document.querySelectorAll('#gamer-tags .social-list a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const handle = link.querySelector('.text-to-copy').textContent;
        navigator.clipboard.writeText(handle).then(() => {
            const icon = link.querySelector('.copy-icon');
            if (icon) {
                const originalHtml = icon.innerHTML;
                icon.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
                setTimeout(() => {
                    icon.innerHTML = originalHtml;
                }, 1500);
            }
        });
    });
});
