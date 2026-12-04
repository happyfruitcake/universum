(() => {
    const navigation = document.querySelector('.issue-navigation');
    if (!navigation) return;
    const script = document.currentScript;
    fetch(new URL('./archive.html', script.src))
        .then(response => {
            if (!response.ok) throw new Error('Выпуски недоступны');
            return response.text();
        })
        .then(html => {
            const archive = new DOMParser().parseFromString(html, 'text/html');
            const links = [...archive.querySelectorAll('a[data-issue]')];
            if (!links.length) return;
            const label = document.createElement('strong');
            label.textContent = 'Дата выпуска';
            for (const link of links) {
                if (link.dataset.issue === navigation.dataset.current) {
                    link.setAttribute('aria-current', 'page');
                }
            }
            navigation.replaceChildren(label, ...links);
        })
        .catch(() => {});
})();