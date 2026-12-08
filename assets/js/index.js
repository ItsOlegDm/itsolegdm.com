document.addEventListener('DOMContentLoaded', () => {
    const USER = 'ItsOlegDm';
    const API_KEY = '308ad08f8211e5cbcd7cb886eb95a2db'; // that's lasfm's official android scrobbler api key btw
    const POLL_MS = 15000;
    const NO_ART = '2a96cbd8b46e442fc41c2b86b821562f';

    const np = document.getElementById('np');
    if (!np) return;
    const link = document.getElementById('np-link');
    const cover = np.querySelector('.np-cover');
    const img = document.getElementById('np-img');
    const titleEl = document.getElementById('np-title');
    const artistEl = document.getElementById('np-artist');
    let currentKey = null;
    let timer = null;

    img.addEventListener('load', () => img.classList.add('is-loaded'));
    img.addEventListener('error', () => cover.classList.add('is-empty'));
    link.addEventListener('click', () => window.umami?.track('nowplaying-link'));

    function setVisible(on) {
        np.classList.toggle('is-on', on);
        np.toggleAttribute('inert', !on);
        np.setAttribute('aria-hidden', String(!on));
    }

    function render(t) {
        const artist = t.artist?.['#text'] || t.artist?.name || '';
        const key = artist + '\n' + t.name;
        if (key === currentKey) return;
        currentKey = key;

        titleEl.textContent = t.name;
        artistEl.textContent = artist;
        link.href = t.url;
        link.title = t.album?.['#text'] ? `${t.name} — ${t.album['#text']}` : t.name;

        const art = (t.image || []).at(-1)?.['#text'] || '';
        img.classList.remove('is-loaded');
        if (!art || art.includes(NO_ART)) {
            cover.classList.add('is-empty');
            img.removeAttribute('src');
            link.style.removeProperty('--np-cover');
        } else {
            cover.classList.remove('is-empty');
            img.src = art;
            link.style.setProperty('--np-cover', `url("${art}")`);
        }
    }

    async function poll() {
        try {
            const url = 'https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks'
                + `&user=${encodeURIComponent(USER)}&api_key=${API_KEY}&format=json&limit=1`;
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return;
            const data = await res.json();
            const track = data.recenttracks?.track?.[0];
            if (track && track['@attr']?.nowplaying === 'true') {
                render(track);
                setVisible(true);
            } else {
                setVisible(false);
            }
        } catch { /* ¯\_(ツ)_/¯ */ }
    }

    function stop() { clearInterval(timer); timer = null; }
    function start() { stop(); poll(); timer = setInterval(poll, POLL_MS); }

    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    start();
});