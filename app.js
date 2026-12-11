const GITHUB_USER = "enderflash356";
const GITHUB_REPO = "regalo-navidad";

// Obtener el token de forma segura desde el navegador (se pedirá solo 1 vez)
function getGitHubToken() {
    let token = localStorage.getItem('gf_gh_token');
    if (!token) {
        token = prompt("🔒 Pega tu Token de GitHub por única vez para activar el editor:");
        if (token) {
            localStorage.setItem('gf_gh_token', token.trim());
        }
    }
    return token ? token.trim() : "";
}

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('advent-grid');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalMedia = document.getElementById('modal-media');
    const modalClose = document.getElementById('modal-close');

    // Modal de Día Bloqueado (Custom Alert)
    const lockedModal = document.getElementById('locked-modal');
    const lockedModalMsg = document.getElementById('locked-modal-msg');
    const lockedModalClose = document.getElementById('locked-modal-close');

    // Barra de Progreso
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    // --- OBTENER HORA ACTUAL EXACTA DE PERÚ (America/Lima / UTC-5) ---
    function getPeruDate() {
        const now = new Date();
        const peruTimeString = now.toLocaleString("en-US", { timeZone: "America/Lima" });
        return new Date(peruTimeString);
    }

    // --- 1. EASTER EGG DE HORA NOCTURNA (Basado en Hora Perú) ---
    function checkNightTime() {
        const peruHour = getPeruDate().getHours();
        if (peruHour >= 22 || peruHour < 6) {
            const header = document.querySelector('header');
            if (header && !document.getElementById('night-banner')) {
                const banner = document.createElement('div');
                banner.id = 'night-banner';
                banner.classList.add('night-banner');
                banner.innerHTML = '🌙 ¿Qué haces despierta tan tarde, mi niña? Ve a descansar pronto, te amo infinitamente... ✨';
                header.insertBefore(banner, header.firstChild);
            }
        }
    }
    checkNightTime();

    // --- REPRODUCTOR TIPO JUKEBOX / VINILO ---
    const playlist = [
        { title: "1. Paradero - R4ve", src: "media/musica1.mp3" },
        { title: "2. Change - Deftones", src: "media/musica2.mp3" },
        { title: "3. Cherry Waves - Deftones", src: "media/musica3.mp3" },
        { title: "4. Fluorescent Adolescent - Arctic Monkeys", src: "media/musica4.mp3" },
        { title: "5. Secret Door - Arctic Monkeys", src: "media/musica5.mp3" },
        { title: "6. Sweet Dreams, TN - TLSP", src: "media/musica6.mp3" },
        { title: "7. Body to Body - BTS", src: "media/musica7.mp3" },
        { title: "8. Not Allowed - TV Girl", src: "media/musica8.mp3" },
        { title: "9. The Truth Untold - BTS", src: "media/musica9.mp3" },
        { title: "10. Outro: Tear - BTS", src: "media/musica10.mp3" },
        { title: "11. When You Sleep - MBV", src: "media/musica11.mp3" },
        { title: "12. Capable of Love - PinkPantheress", src: "media/musica12.mp3" },
        { title: "13. The Cure - Olivia Rodrigo", src: "media/musica13.mp3" },
        { title: "14. Her - The American Dawn", src: "media/musica14.mp3" },
        { title: "15. Té para 3 - Soda Stereo", src: "media/musica15.mp3" }
    ];

    let currentTrackIndex = 0;
    const musicBtn = document.getElementById('music-btn');
    const musicIcon = document.getElementById('music-icon');
    const songSelect = document.getElementById('song-select');
    const nextSongBtn = document.getElementById('next-song-btn');
    const bgMusic = document.getElementById('bg-music');
    const vinylDisc = document.getElementById('vinyl-disc');
    const equalizer = document.getElementById('equalizer');
    let isPlaying = false;
    let noteInterval = null;

    if (songSelect) {
        songSelect.innerHTML = '';
        playlist.forEach((song, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = song.title;
            songSelect.appendChild(option);
        });
    }

    function spawnMusicNote() {
        if (!vinylDisc) return;
        const rect = vinylDisc.getBoundingClientRect();
        const note = document.createElement('span');
        note.classList.add('floating-note');
        note.textContent = ['🎶', '🎵', '🎼', '✨'][Math.floor(Math.random() * 4)];
        note.style.left = `${rect.left + rect.width / 2}px`;
        note.style.top = `${rect.top}px`;
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 2000);
    }

    function loadTrack(index) {
        currentTrackIndex = index;
        bgMusic.src = playlist[currentTrackIndex].src;
        if (songSelect) songSelect.value = currentTrackIndex;
    }

    function playTrack() {
        bgMusic.play().then(() => {
            isPlaying = true;
            if (musicIcon) musicIcon.textContent = '⏸️';
            if (vinylDisc) vinylDisc.classList.add('spinning');
            if (equalizer) equalizer.classList.add('active');
            if (!noteInterval) noteInterval = setInterval(spawnMusicNote, 1200);
        }).catch((error) => {
            console.log("Reproducción pausada o bloqueada por política del navegador:", error);
        });
    }

    function pauseTrack() {
        bgMusic.pause();
        isPlaying = false;
        if (musicIcon) musicIcon.textContent = '▶️';
        if (vinylDisc) vinylDisc.classList.remove('spinning');
        if (equalizer) equalizer.classList.remove('active');
        if (noteInterval) { clearInterval(noteInterval); noteInterval = null; }
    }

    if (bgMusic && playlist.length > 0) {
        const randomStart = Math.floor(Math.random() * playlist.length);
        loadTrack(randomStart);
        playTrack();
        
        document.addEventListener('click', () => {
            if (!isPlaying) {
                playTrack();
            }
        }, { once: true });
    }

    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                pauseTrack();
            } else {
                playTrack();
            }
        });
    }

    if (songSelect) {
        songSelect.addEventListener('change', (e) => {
            loadTrack(parseInt(e.target.value));
            playTrack();
        });
    }

    if (nextSongBtn) {
        nextSongBtn.addEventListener('click', () => {
            let nextIndex;
            if (playlist.length > 1) {
                do {
                    nextIndex = Math.floor(Math.random() * playlist.length);
                } while (nextIndex === currentTrackIndex);
            } else {
                nextIndex = 0;
            }
            loadTrack(nextIndex);
            playTrack();
        });
    }

    if (bgMusic) {
        bgMusic.addEventListener('ended', () => {
            let nextIndex = (currentTrackIndex + 1) % playlist.length;
            loadTrack(nextIndex);
            playTrack();
        });
    }

    const btnHug = document.getElementById('btn-hug');
    const btnKiss = document.getElementById('btn-kiss');
    const countHugs = document.getElementById('count-hugs');
    const countKisses = document.getElementById('count-kisses');

    const lovePopup = document.getElementById('love-popup');
    const lovePopupTitle = document.getElementById('love-popup-title');
    const lovePopupGif = document.getElementById('love-popup-gif');
    const lovePopupMsg = document.getElementById('love-popup-msg');
    const lovePopupClose = document.getElementById('love-popup-close');

    // Elementos del Panel Admin
    const editorModal = document.getElementById('editor-modal');
    const editorClose = document.getElementById('editor-close');
    const editDayNum = document.getElementById('edit-day-num');
    const editTitle = document.getElementById('edit-title');
    const editContent = document.getElementById('edit-content');
    const editType = document.getElementById('edit-type');
    const editFile = document.getElementById('edit-file');
    const editColor = document.getElementById('edit-color');
    const editorSave = document.getElementById('editor-save');
    const editorPreview = document.getElementById('editor-preview');

    let devMode = false;
    let currentEditingDay = null;
    let currentOpenDayNum = 1;
    let currentFilter = 'all';
    let favorites = JSON.parse(localStorage.getItem('gf_favorites')) || [];

    // --- SISTEMA DE FILTROS ---
    function renderFilterBar() {
        const board = document.querySelector('.calendar-board-wrapper');
        if (!board || document.getElementById('filter-bar')) return;

        const filterBar = document.createElement('div');
        filterBar.id = 'filter-bar';
        filterBar.classList.add('filter-bar');
        
        const filters = [
            { id: 'all', label: 'Todos ✨' },
            { id: 'text', label: 'Cartas 💌' },
            { id: 'image', label: 'Fotos 📸' },
            { id: 'audio', label: 'Audios 🎙️' },
            { id: 'video', label: 'Videos 🎬' },
            { id: 'fav', label: 'Favoritos ⭐' }
        ];

        filters.forEach(f => {
            const chip = document.createElement('button');
            chip.classList.add('filter-chip');
            if (f.id === currentFilter) chip.classList.add('active');
            chip.textContent = f.label;
            chip.addEventListener('click', () => {
                currentFilter = f.id;
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                renderGrid();
            });
            filterBar.appendChild(chip);
        });

        const title = document.querySelector('.calendar-board-title');
        if (title) title.after(filterBar);
    }

    // --- CONTADOR PRINCIPAL ---
    function updateCountdown() {
        const christmasDate = new Date('2026-12-25T00:00:00-05:00').getTime();
        const nowPeru = getPeruDate().getTime();
        const gap = christmasDate - nowPeru;

        if (gap < 0) return;

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        const elDays = document.getElementById('days');
        const elHours = document.getElementById('hours');
        const elMins = document.getElementById('mins');
        const elSecs = document.getElementById('secs');

        if (elDays) elDays.textContent = String(d).padStart(2, '0');
        if (elHours) elHours.textContent = String(h).padStart(2, '0');
        if (elMins) elMins.textContent = String(m).padStart(2, '0');
        if (elSecs) elSecs.textContent = String(s).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Copos de nieve
    const snowContainer = document.getElementById('snowflakes');
    if (snowContainer) {
        for (let i = 0; i < 35; i++) {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.style.left = `${Math.random() * 100}vw`;
            snowflake.style.top = `${Math.random() * 20}vh`;
            const size = Math.random() * 4 + 2;
            snowflake.style.width = `${size}px`;
            snowflake.style.height = `${size}px`;
            snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
            snowflake.style.animationDelay = `${Math.random() * 5}s`;
            snowContainer.appendChild(snowflake);
        }
    }

    // Cargar datos guardados
    let savedCustomData = JSON.parse(localStorage.getItem('gf_advent_custom')) || {};

    function getDaysData() {
        if (typeof adventDaysData === 'undefined') return [];
        return adventDaysData.map(item => {
            if (savedCustomData[item.day]) {
                return { ...item, ...savedCustomData[item.day] };
            }
            return item;
        });
    }

    const hugGifs = ["gifs/gif-abrazo-1.gif", "gifs/gif-abrazo-2.gif", "gifs/gif-abrazo-3.gif", "gifs/gif-abrazo-4.gif", "gifs/gif-abrazo-5.gif"];
    const kissGifs = ["gifs/gif-beso-1.gif", "gifs/gif-beso-2.gif", "gifs/gif-beso-3.gif"];
    const loveMessages = [
        "¡Un abracito de osito para que recuerdes cuánto te amo! ✨",
        "¡Te mando muuuuuchos besitos para llenar tu día de luz y amor je! 💖",
        "¡Recuerda que eres lo más bonito, tierno y especial que tengo en my vida, mi niña preciosa! 🥰",
        "¡Un besote enorme hasta Perú, te amo mi linda jiji! 💌"
    ];

    let hugs = parseInt(localStorage.getItem('gf_hugs') || '0');
    let kisses = parseInt(localStorage.getItem('gf_kisses') || '0');
    if (countHugs) countHugs.textContent = hugs;
    if (countKisses) countKisses.textContent = kisses;

    function spawnFloatingEmoji(event, emojiList) {
        const rect = event.currentTarget.getBoundingClientRect();
        const emoji = document.createElement('span');
        emoji.classList.add('floating-heart');
        emoji.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];
        const x = event.clientX || (rect.left + rect.width / 2);
        const y = event.clientY || rect.top;
        emoji.style.left = `${x + (Math.random() - 0.5) * 40}px`;
        emoji.style.top = `${y - 10}px`;
        document.body.appendChild(emoji);
        setTimeout(() => emoji.remove(), 1200);
    }

    function launchTwoMonthsCelebration() {
        // Destello dorado central al abrir
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(251,191,36,0.75) 45%, rgba(244,63,94,0) 75%);
            transform: translate(-50%, -50%) scale(0.4);
            pointer-events: none;
            z-index: 99998;
            opacity: 1;
            transition: transform 650ms cubic-bezier(0.16, 1, 0.3, 1), opacity 650ms ease-out;
        `;
        document.body.appendChild(flash);

        requestAnimationFrame(() => {
            flash.style.transform = 'translate(-50%, -50%) scale(16)';
            flash.style.opacity = '0';
        });
        setTimeout(() => flash.remove(), 700);

        // Insignia flotante de 2 meses juntos
        const badge = document.createElement('div');
        badge.textContent = '🎉 ¡2 meses juntos! 🎉';
        badge.style.cssText = `
            position: fixed;
            top: 12%;
            left: 50%;
            transform: translate(-50%, 10px) scale(0.92);
            background: linear-gradient(135deg, rgba(244, 63, 94, 0.95), rgba(236, 72, 153, 0.95));
            color: #ffffff;
            padding: 10px 22px;
            border-radius: 999px;
            font-weight: 800;
            font-size: 1rem;
            letter-spacing: 0.3px;
            box-shadow: 0 10px 28px rgba(244, 63, 94, 0.45), 0 0 18px rgba(251, 191, 36, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.45);
            pointer-events: none;
            z-index: 100000;
            opacity: 0;
            transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease;
        `;
        document.body.appendChild(badge);

        requestAnimationFrame(() => {
            badge.style.opacity = '1';
            badge.style.transform = 'translate(-50%, 0) scale(1)';
        });

        setTimeout(() => {
            badge.style.opacity = '0';
            badge.style.transform = 'translate(-50%, -18px) scale(0.96)';
        }, 2100);

        setTimeout(() => badge.remove(), 2600);

        // Confeti doble
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 95,
                spread: 95,
                origin: { y: 0.65 },
                colors: ['#f43f5e', '#ec4899', '#fbbf24', '#38bdf8', '#ffffff']
            });

            setTimeout(() => {
                confetti({
                    particleCount: 55,
                    angle: 60,
                    spread: 70,
                    origin: { x: 0.15, y: 0.7 },
                    colors: ['#f43f5e', '#fbbf24', '#f9a8d4']
                });
                confetti({
                    particleCount: 55,
                    angle: 120,
                    spread: 70,
                    origin: { x: 0.85, y: 0.7 },
                    colors: ['#f43f5e', '#fbbf24', '#f9a8d4']
                });
            }, 220);
        }

        // Globitos, estrellitas y corazones
        const icons = ['🎈', '✨', '⭐', '🎈', '💖'];
        for (let i = 0; i < 18; i++) {
            setTimeout(() => {
                const el = document.createElement('span');
                el.textContent = icons[Math.floor(Math.random() * icons.length)];
                const leftPos = 8 + Math.random() * 84;
                const duration = 2200 + Math.random() * 1400;
                const drift = (Math.random() - 0.5) * 90;

                el.style.cssText = `
                    position: fixed;
                    bottom: -36px;
                    left: ${leftPos}vw;
                    font-size: ${1.3 + Math.random() * 1.1}rem;
                    pointer-events: none;
                    z-index: 99999;
                    transition: transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${duration}ms ease-out;
                    opacity: 1;
                `;
                document.body.appendChild(el);

                requestAnimationFrame(() => {
                    el.style.transform = `translate(${drift}px, -88vh) rotate(${(Math.random() - 0.5) * 35}deg)`;
                    el.style.opacity = '0';
                });

                setTimeout(() => el.remove(), duration + 100);
            }, i * 85);
        }
    }

    function showLovePopup(title, gifList) {
        if (!lovePopup) return;
        lovePopupTitle.textContent = title;
        lovePopupGif.src = gifList[Math.floor(Math.random() * gifList.length)];
        if (lovePopupMsg) lovePopupMsg.textContent = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        lovePopup.classList.add('active');

        if (typeof confetti === 'function') {
            confetti({ particleCount: 30, spread: 70, origin: { y: 0.75 }, colors: ['#f43f5e', '#ec4899', '#fbbf24'] });
        }
    }

    if (lovePopupClose) lovePopupClose.addEventListener('click', () => lovePopup.classList.remove('active'));
    if (lovePopup) lovePopup.addEventListener('click', (e) => { if (e.target === lovePopup) lovePopup.classList.remove('active'); });

    if (btnHug) {
        btnHug.addEventListener('click', (e) => {
            hugs++; localStorage.setItem('gf_hugs', hugs); countHugs.textContent = hugs;
            spawnFloatingEmoji(e, ['🤗', '💖', '🫂', '✨']);
            showLovePopup("¡Abrazo de osito para tiiiii! 💖", hugGifs);
        });
    }

    if (btnKiss) {
        btnKiss.addEventListener('click', (e) => {
            kisses++; localStorage.setItem('gf_kisses', kisses); countKisses.textContent = kisses;
            spawnFloatingEmoji(e, ['💋', '😘', '💌', '❤️']);
            showLovePopup("¡Un besito rico para ti jejeje! ✨", kissGifs);
        });
    }

    // --- MODO PRUEBAS / DEV OCULTO (Ctrl + Shift + D) ---
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
            e.preventDefault();
            devMode = !devMode;
            renderGrid();

            const toast = document.createElement('div');
            toast.textContent = devMode ? "🔓 Modo Pruebas Activado (Todo Desbloqueado)" : "🔒 Modo Usuario Normal";
            toast.style.cssText = "position:fixed; top:20px; right:20px; background:#f43f5e; color:white; padding:12px 20px; border-radius:12px; z-index:99999; font-weight:bold; box-shadow:0 10px 25px rgba(0,0,0,0.5); font-family:'Inter', sans-serif;";
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2500);

            if (devMode && typeof confetti === 'function') {
                confetti({ particleCount: 80, spread: 100, origin: { y: 0.2 } });
            }
        }
    });

    function showLockedModal(date) {
        if (!lockedModal) return;
        lockedModalMsg.textContent = `Aún no es hora de abrir este regalito mi linda jeje... Se desbloquea el ${date} 💖`;
        lockedModal.classList.add('active');
    }

    if (lockedModalClose) lockedModalClose.addEventListener('click', () => lockedModal.classList.remove('active'));
    if (lockedModal) lockedModal.addEventListener('click', (e) => { if (e.target === lockedModal) lockedModal.classList.remove('active'); });

   function renderGrid() {
        if (!gridContainer) return;
        gridContainer.innerHTML = '';
        
        // TRUCO: Obtenemos la fecha de Perú y le sumamos 1 día para que todo abra antes
        const peruNowObj = getPeruDate();
        peruNowObj.setDate(peruNowObj.getDate() + 1);

        const peruFormatter = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'America/Lima',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        const todayPeru = peruFormatter.format(peruNowObj);

        const activeDaysData = getDaysData();
        let unlockedCount = 0;

        activeDaysData.forEach((item) => {
            const isDayZero = (item.day === 0);
            const isGrandGift = (item.day === 55);
            const isUnlocked = isDayZero || devMode || (todayPeru >= item.date);
            const isFav = favorites.includes(item.day);

            if (currentFilter !== 'all') {
                if (currentFilter === 'fav' && !isFav) return;
                if (currentFilter !== 'fav' && item.type !== currentFilter && !isDayZero && !isGrandGift) return;
            }

            const card = document.createElement('div');
            card.classList.add('day-card');

            if (isDayZero) {
                card.classList.add('day-zero');
            } else if (isGrandGift) {
                card.classList.add('grand-gift');
            }

            const isToday = (todayPeru === item.date);
            let timeBadgeHTML = '';

            if (!isUnlocked) {
                card.classList.add('locked');
                const unlockDate = new Date(`${item.date}T00:00:00-05:00`);
                const diff = unlockDate.getTime() - peruNowObj.getTime();

                if (diff > 0) {
                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                    
                    let badgeText = `Faltan ${days}d ${hours}h`;
                    if (days === 0) {
                        const mins = Math.floor((diff / 1000 / 60) % 60);
                        badgeText = `Faltan ${hours}h ${mins}m`;
                    }
                    if (isGrandGift) {
                        badgeText = `⌛ Faltan ${days}d y ${hours}h`;
                    }

                    timeBadgeHTML = `<span class="time-badge">${badgeText}</span>`;
                    card.setAttribute('data-countdown', badgeText);
                } else {
                    timeBadgeHTML = `<span class="time-badge">¡Hoy!</span>`;
                }
            } else {
                if (!isDayZero) unlockedCount++;
            }

            if (isToday && !devMode && !isGrandGift && !isDayZero) {
                card.classList.add('today');
            }

            const favIconHTML = isUnlocked && !isDayZero ? `<button class="fav-btn" title="Favorito">${isFav ? '⭐' : '☆'}</button>` : '';

            if (isDayZero) {
                card.innerHTML = `
                    <div class="day-num" style="font-size: 1.1rem; color: #fda4af;">Día 0</div>
                    <div class="status-icon" style="font-size: 1.8rem;">💌</div>
                    <div style="font-size: 0.85rem; color: #f8fafc; font-weight: 600;">Presiona aquí para tu primer regalo jiji... ✨</div> 
                `;
            } else {
                card.innerHTML = `
                    ${favIconHTML}
                    <div class="day-num">${item.day}</div>
                    <div class="status-icon">${isUnlocked ? (isGrandGift ? '👑🎁' : '🎁') : '🔒'}</div>
                    ${timeBadgeHTML}
                `;
            }

            const favBtn = card.querySelector('.fav-btn');
            if (favBtn) {
                favBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (favorites.includes(item.day)) {
                        favorites = favorites.filter(id => id !== item.day);
                    } else {
                        favorites.push(item.day);
                    }
                    localStorage.setItem('gf_favorites', JSON.stringify(favorites));
                    renderGrid();
                });
            }

            card.addEventListener('click', () => {
                if (item.day === 12) {
                    // Fecha exacta de apertura: 11 de noviembre de 2026 a las 17:32:00 (Hora Perú UTC-5)
                    const fechaApertura = new Date('2026-11-11T17:32:00-05:00').getTime();
                    const ahoraPeru = getPeruDate().getTime(); // Usando la función que ya tiene tu app.js

                    if (ahoraPeru < fechaApertura && !devMode) {
                        const diferencia = fechaApertura - ahoraPeru;
                        const horas = Math.floor(diferencia / (1000 * 60 * 60));
                        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

                        showLockedModal(`mañana 11 de noviembre a las 5:32 p. m. (Faltan aprox. ${horas}h ${minutos}m) 💖`);
                        return; // Detiene la apertura para que no cargue el minijuego todavía
                    }
                }

                if (isUnlocked) {
                    card.classList.add('opening');
                    if (typeof confetti === 'function') {
                        confetti({ 
                            particleCount: isGrandGift ? 130 : (isDayZero ? 60 : 40), 
                            spread: isGrandGift ? 100 : 70, 
                            origin: { y: 0.6 }, 
                            colors: ['#f43f5e', '#fbbf24', '#ffffff'] 
                        });
                    }
                    if (Number(item.day) === 42) {
                        launchTwoMonthsCelebration();
                    }
                    setTimeout(() => card.classList.remove('opening'), 500);

                    openModal(item);
                } else {
                    showLockedModal(item.date);
                }
            });

            gridContainer.appendChild(card);
        });

        const total = 55;
        const percentage = Math.round((unlockedCount / total) * 100);
        if (progressFill) progressFill.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${unlockedCount} / ${total} Regalitos (${percentage}%)`;
    }

    function openEditor(item) {
        currentEditingDay = item.day;
        if (editDayNum) editDayNum.textContent = item.day;
        if (editTitle) editTitle.value = item.title || '';
        if (editContent) editContent.value = item.content || '';
        if (editType) editType.value = item.type || 'text';
        if (editColor) editColor.value = item.textColor || '#e2e8f0';
        if (editFile) editFile.value = ''; 
        if (editorModal) editorModal.classList.add('active');
    }

    // Botón de Vista Previa en el Editor
    if (editorPreview) {
        editorPreview.addEventListener('click', () => {
            const activeDaysData = getDaysData();
            const currentItem = activeDaysData.find(d => d.day === currentEditingDay) || {};

            let previewMediaUrl = currentItem.mediaUrl || "";
            if (editFile && editFile.files && editFile.files[0]) {
                previewMediaUrl = URL.createObjectURL(editFile.files[0]);
            }

            const tempItem = {
                day: currentEditingDay,
                date: currentItem.date || "2026-12-01",
                title: editTitle.value || `Día ${currentEditingDay}`,
                content: editContent.value || '',
                type: editType.value || 'text',
                textColor: editColor ? editColor.value : '#2c1810',
                mediaUrl: previewMediaUrl
            };

            if (editorModal) editorModal.classList.remove('active');
            openModal(tempItem);
        });
    }

    if (editorClose) editorClose.addEventListener('click', () => editorModal.classList.remove('active'));
    if (editorModal) editorModal.addEventListener('click', (e) => { if (e.target === editorModal) editorModal.classList.remove('active'); });

    // --- GUARDAR CAMBIOS AUTOMÁTICAMENTE EN GITHUB ---
    if (editorSave) {
        editorSave.addEventListener('click', async () => {
            if (currentEditingDay === null || currentEditingDay === undefined) {
                alert("Error: No hay ningún día seleccionado para editar.");
                return;
            }

            const file = editFile && editFile.files ? editFile.files[0] : null;
            
            async function pushToGitHub(newMediaUrl = null) {
                const activeDaysData = getDaysData();
                const currentItem = activeDaysData.find(d => d.day === currentEditingDay) || {};

                savedCustomData[currentEditingDay] = {
                    title: editTitle ? editTitle.value : '',
                    content: editContent ? editContent.value : '',
                    type: editType ? editType.value : 'text',
                    textColor: editColor ? editColor.value : '#e2e8f0',
                    mediaUrl: newMediaUrl !== null ? newMediaUrl : (currentItem.mediaUrl || "")
                };

                // Guardado seguro para evitar el error de almacenamiento lleno
                try {
                    localStorage.setItem('gf_advent_custom', JSON.stringify(savedCustomData));
                } catch (storageError) {
                    console.warn("localStorage lleno, omitiendo guardado local pesado:", storageError);
                    // Guardamos una versión ligera sin la URL gigante en el navegador, GitHub se encargará de la buena
                    const tempLightData = { ...savedCustomData };
                    tempLightData[currentEditingDay] = { 
                        ...tempLightData[currentEditingDay], 
                        mediaUrl: newMediaUrl ? "[Archivo pesado en GitHub]" : (tempLightData[currentEditingDay].mediaUrl || "") 
                    };
                    try {
                        localStorage.setItem('gf_advent_custom', JSON.stringify(tempLightData));
                    } catch (e) {
                        // Si de plano está saturado, limpiamos el caché viejo
                        localStorage.removeItem('gf_advent_custom');
                    }
                }

                const updatedArray = activeDaysData.map(item => {
                    const custom = savedCustomData[item.day] || {};
                    return {
                        day: item.day,
                        date: item.date,
                        title: custom.title !== undefined ? custom.title : (item.title || ""),
                        content: custom.content !== undefined ? custom.content : (item.content || ""),
                        type: custom.type !== undefined ? custom.type : (item.type || "text"),
                        textColor: custom.textColor !== undefined ? custom.textColor : (item.textColor || "#e2e8f0"),
                        mediaUrl: custom.mediaUrl !== undefined ? custom.mediaUrl : (item.mediaUrl || "")
                    };
                });

                const fileContentString = `const adventDaysData = ${JSON.stringify(updatedArray, null, 4)};`;
                const encodedContent = btoa(unescape(encodeURIComponent(fileContentString)));

                editorSave.textContent = "Guardando en la nube... ⏳";
                editorSave.disabled = true;

                try {
                    const GITHUB_TOKEN = getGitHubToken();
                    if (!GITHUB_TOKEN) {
                        alert("Se requiere el token de GitHub para guardar.");
                        return;
                    }

                    const getUrl = `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/datos.js`;
                    const getRes = await fetch(getUrl, {
                        headers: { "Authorization": `token ${GITHUB_TOKEN}` }
                    });

                    if (!getRes.ok) {
                        alert("Token inválido o error de autenticación con GitHub.");
                        localStorage.removeItem('gf_gh_token');
                        return;
                    }

                    const fileData = await getRes.json();
                    const fileSha = fileData.sha;

                    const putRes = await fetch(getUrl, {
                        method: "PUT",
                        headers: {
                            "Authorization": `token ${GITHUB_TOKEN}`,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            message: `Actualización automática del Día ${currentEditingDay} desde el Editor ✨`,
                            content: encodedContent,
                            sha: fileSha
                        })
                    });

                    if (putRes.ok) {
                        alert("¡Guardado y publicado en la web con éxito! 💖");
                        editorModal.classList.remove('active');
                        renderGrid();
                    } else {
                        alert("Hubo un error al sincronizar con GitHub.");
                    }
                } catch (err) {
                    console.error(err);
                    alert("Error de conexión con GitHub.");
                } finally {
                    editorSave.textContent = "Guardar Cambios ✨";
                    editorSave.disabled = false;
                }
            }

            if (file) {
                // Verificamos opcionalmente si pesa más de 50MB para avisar
                if (file.size > 50 * 1024 * 1024) {
                    alert("¡El archivo es muy pesado! Trata de que pese menos de 50MB para que suba fluido a GitHub.");
                }

                const reader = new FileReader();
                
                // Mostramos estado de carga inicial en el botón
                editorSave.textContent = "Leyendo archivo pesado... 📂";
                editorSave.disabled = true;

                reader.onload = function(uploadEvent) {
                    const base64Content = uploadEvent.target.result;
                    
                    // Guardamos solo los textos en el localStorage de forma ligera
                    savedCustomData[currentEditingDay] = {
                        title: editTitle ? editTitle.value : '',
                        content: editContent ? editContent.value : '',
                        type: editType ? editType.value : 'text',
                        textColor: editColor ? editColor.value : '#2c1810',
                        mediaUrl: base64Content
                    };
                    
                    try {
                        // Limpiamos el localStorage de datos pesados previos para liberar espacio
                        const lightStorage = { ...savedCustomData };
                        lightStorage[currentEditingDay].mediaUrl = "[Archivo multimedia en GitHub]";
                        localStorage.setItem('gf_advent_custom', JSON.stringify(lightStorage));
                    } catch (e) {
                        localStorage.removeItem('gf_advent_custom');
                    }

                    // Enviamos el contenido completo directamente a la API de GitHub
                    pushToGitHub(base64Content);
                };

                reader.onerror = function() {
                    alert("Hubo un error al leer el archivo desde tu equipo.");
                    editorSave.textContent = "Guardar Cambios ✨";
                    editorSave.disabled = false;
                };

                // Leemos el archivo como una URL de datos (Base64)
                reader.readAsDataURL(file);
            } else {
                pushToGitHub(null);
            }
        });
    }

    function syncSunflowerModal(item) {
        const sunflowerBox = document.getElementById('sunflowerDay20Container');
        if (!sunflowerBox) return;

        const isDay20 = Boolean(
            item && (
                Number(item.day) === 20 ||
                item.date === '2026-11-20' ||
                item.hasSunflower === true
            )
        );

        if (isDay20) {
            sunflowerBox.style.display = 'block';
            requestAnimationFrame(() => {
                if (typeof initSunflower === 'function') {
                    initSunflower(sunflowerBox);
                }
            });
        } else {
            sunflowerBox.style.display = 'none';
        }
    }

    
    function openModal(item) {
        currentOpenDayNum = item.day;
        updateSlideButtonsState();

        if (modalTitle) modalTitle.textContent = item.title || `Día ${item.day}`;
        if (modalBody) {
            const rawText = item.content || 'Muy pronto jejeje...';
            if (item.textColor) {
                modalBody.style.color = item.textColor;
            } else {
                modalBody.style.color = '#e2e8f0';
            }

            const isAcrosticDay = Number(item.day) === 21 || item.hasAcrostic === true;
            const lines = rawText.split('\n').filter(line => line.trim() !== '');

            if (isAcrosticDay && lines.length > 1) {
                modalBody.innerHTML = lines.map(line => {
                    const trimmed = line.trimStart();
                    const firstChar = trimmed.charAt(0);
                    const rest = trimmed.slice(1);
                    return `<p class="acrostic-line"><span class="acrostic-initial">${firstChar}</span>${rest}</p>`;
                }).join('');
            } else {
                modalBody.textContent = rawText;
            }
        }
        if (modalMedia) modalMedia.innerHTML = '';

        if (item.type === 'embed'){
            modalMedia.innerHTML = item.mediaUrl;
            syncSunflowerModal(item);
            if (modal) modal.classList.add('active');
            return;
        }
        if (devMode) {
            const editBtnBtn = document.createElement('button');
            editBtnBtn.textContent = '✏️ Editar este Día';
            editBtnBtn.style.cssText = 'background:#22c55e; color:white; border:none; padding:8px 16px; border-radius:12px; font-weight:bold; cursor:pointer; margin-bottom:12px; font-size:0.85rem; position: relative; z-index: 99;';
            editBtnBtn.onclick = (e) => {
                e.stopPropagation(); // Evita que el clic se propague al modal de fondo
                if (modal) modal.classList.remove('active');
                openEditor(item);
            };
            modalMedia.prepend(editBtnBtn); 
        }

        if (item.type === 'game') {
            modalMedia.innerHTML = `
                <div style="width: 100%; height: 420px; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.6); margin-top: 10px;">
                    <iframe src="${item.mediaUrl}" style="width: 100%; height: 100%; border: none;"></iframe>
                </div>
            `;
            syncSunflowerModal(item);
            if (modal) modal.classList.add('active');
            return;
        }

        if (item.type === 'plushie' || Number(item.day) === 42) {
            const plushieUrl = (item.mediaUrl && item.mediaUrl.trim() !== '') ? item.mediaUrl.trim() : 'plushie/index.html';
            modalMedia.innerHTML += `
                <div style="margin-top: 14px; display: flex; flex-direction: column; align-items: center; gap: 10px;">
                    <a href="${plushieUrl}" target="_blank" rel="noopener noreferrer"
                       style="display: inline-block; background: linear-gradient(135deg, #f43f5e, #ec4899); color: #ffffff; text-decoration: none; padding: 12px 22px; border-radius: 14px; font-weight: bold; font-size: 0.95rem; box-shadow: 0 8px 20px rgba(244, 63, 94, 0.35);">
                        🧸 Abrir Plushie (100 idiomas) ✨
                    </a>
                </div>
            `;
            syncSunflowerModal(item);
            if (modal) modal.classList.add('active');
            return;
        }

        const flap = document.createElement('div');
        flap.classList.add('envelope-header');
        modalMedia.appendChild(flap);

        if (item.mediaUrl && item.mediaUrl.trim() !== '') {
            if (item.type === 'photo' || item.type === 'image') {
                modalMedia.innerHTML += `<img src="${item.mediaUrl}" alt="Recuerdito jiji" />`;
            } else if (item.type === 'audio') {
                modalMedia.innerHTML += `
                    <div class="voice-note-card">
                        <div style="font-size: 0.85rem; color: #fb7185; font-weight: bold;">🎙️ Nota de voz especial para ti</div>
                        <div class="voice-waves">
                            <div class="wave-bar"></div>
                            <div class="wave-bar"></div>
                            <div class="wave-bar"></div>
                            <div class="wave-bar"></div>
                            <div class="wave-bar"></div>
                        </div>
                        <audio controls src="${item.mediaUrl}" style="width: 100%; border-radius: 12px;"></audio>
                    </div>
                `;
            } else if (item.type === 'video') {
                modalMedia.innerHTML += `<video controls src="${item.mediaUrl}" style="max-width: 100%; border-radius: 10px;"></video>`;
            }
        }
        syncSunflowerModal(item);
        if (modal) modal.classList.add('active');
    }

    function hideSunflowerModal() {
        const sunflowerBox = document.getElementById('sunflowerDay20Container');
        if (sunflowerBox) sunflowerBox.style.display = 'none';
    }

    if (modalClose) modalClose.addEventListener('click', () => modal.classList.remove('active'));
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    // --- LÓGICA DE NAVEGACIÓN TIPO SLIDE ---
    function navigateSlide(direction) {
        const activeDaysData = getDaysData();
        const currentIndex = activeDaysData.findIndex(d => d.day === currentOpenDayNum);
        
        if (currentIndex === -1) return;
        
        const nextIndex = currentIndex + direction;
        
        if (nextIndex >= 0 && nextIndex < activeDaysData.length) {
            const nextItem = activeDaysData[nextIndex];
            
            const peruNow = getPeruDate();
            const todayPeru = peruNow.toISOString().split('T')[0];
            const isDayZero = (nextItem.day === 0);
            const isUnlocked = isDayZero || devMode || (todayPeru >= nextItem.date);

            if (isUnlocked) {
                openModal(nextItem);
            } else {
                showLockedModal(nextItem.date);
            }
        }
    }

    function updateSlideButtonsState() {
        const activeDaysData = getDaysData();
        const currentIndex = activeDaysData.findIndex(d => d.day === currentOpenDayNum);
        
        const prevBtn = document.getElementById('modal-prev-btn');
        const nextBtn = document.getElementById('modal-next-btn');

        if (prevBtn) prevBtn.disabled = (currentIndex <= 0);
        if (nextBtn) nextBtn.disabled = (currentIndex >= activeDaysData.length - 1 || currentIndex === -1);
    }

    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => navigateSlide(-1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => navigateSlide(1));
    }

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('modal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'ArrowLeft') navigateSlide(-1);
            if (e.key === 'ArrowRight') navigateSlide(1);
        }
    });

    renderFilterBar();
    renderGrid();
});