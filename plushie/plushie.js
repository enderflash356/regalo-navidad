const plushieAudioFiles = [
  { id: 1, name: "Albanés", file: "Albanes.m4a" },
  { id: 2, name: "Alemán", file: "Aleman.m4a" },
  { id: 3, name: "Amárico", file: "Amarico.m4a" },
  { id: 4, name: "Árabe", file: "Arabe.m4a" },
  { id: 5, name: "Aragonés", file: "Aragones.m4a" },
  { id: 6, name: "Armenio", file: "Armenio.m4a" },
  { id: 7, name: "Aimara", file: "Aymara.m4a" },
  { id: 8, name: "Bengalí", file: "Bengali.m4a" },
  { id: 9, name: "Bielorruso", file: "Bielorruso.m4a" },
  { id: 10, name: "Birmano", file: "Birmano.m4a" },
  { id: 11, name: "Bosnio", file: "Bosnio.m4a" },
  { id: 12, name: "Bretón", file: "Breton.m4a" },
  { id: 13, name: "Búlgaro", file: "Bulgaro.m4a" },
  { id: 14, name: "Camboyano", file: "Camboyano.m4a" },
  { id: 15, name: "Canarés", file: "Canares.m4a" },
  { id: 16, name: "Cantonés", file: "Cantones.m4a" },
  { id: 17, name: "Catalán", file: "Catalan.m4a" },
  { id: 18, name: "Chamorro", file: "Chamorro.m4a" },
  { id: 19, name: "Checo", file: "Checo.m4a" },
  { id: 20, name: "Cingalés", file: "Cingales.m4a" },
  { id: 21, name: "Coreano", file: "Coreano.m4a" },
  { id: 22, name: "Corso", file: "Corsicano.m4a" },
  { id: 23, name: "Croata", file: "Croata.m4a" },
  { id: 24, name: "Escocés", file: "Escoces.m4a" },
  { id: 25, name: "Eslovaco", file: "Eslovaco.m4a" },
  { id: 26, name: "Esloveno", file: "Esloveno.m4a" },
  { id: 27, name: "Español", file: "Español.m4a" },
  { id: 28, name: "Esperanto", file: "Esperanto.m4a" },
  { id: 29, name: "Estonio", file: "Estonio.m4a" },
  { id: 30, name: "Filipino", file: "Filipino.m4a" },
  { id: 31, name: "Finlandés", file: "Finlandes.m4a" },
  { id: 32, name: "Fiyiano", file: "Fiyiano.m4a" },
  { id: 33, name: "Francés", file: "Frances.m4a" },
  { id: 34, name: "Frisón", file: "Frison.m4a" },
  { id: 35, name: "Galés", file: "Gales.m4a" },
  { id: 36, name: "Gallego", file: "Gallego.m4a" },
  { id: 37, name: "Georgiano", file: "Georgiano.m4a" },
  { id: 38, name: "Griego", file: "Griego.m4a" },
  { id: 39, name: "Guaraní", file: "Guarani.m4a" },
  { id: 40, name: "Guyaratí", file: "Guyarati.m4a" },
  { id: 41, name: "Hausa", file: "Hausa.m4a" },
  { id: 42, name: "Hawaiano", file: "Hawaiano.m4a" },
  { id: 43, name: "Hebreo", file: "Hebreo.m4a" },
  { id: 44, name: "Hindi", file: "Hindi.m4a" },
  { id: 45, name: "Holandés", file: "Holandes.m4a" },
  { id: 46, name: "Húngaro", file: "Hungaro.m4a" },
  { id: 47, name: "Igbo", file: "Igbo.m4a" },
  { id: 48, name: "Indonesio", file: "Indonesio.m4a" },
  { id: 49, name: "Inglés", file: "Ingles.m4a" },
  { id: 50, name: "Irlandés", file: "Irlandes.m4a" },
  { id: 51, name: "Islandés", file: "Islandes.m4a" },
  { id: 52, name: "Italiano", file: "Italiano.m4a" },
  { id: 53, name: "Japonés", file: "Japones.m4a" },
  { id: 54, name: "Javanés", file: "Javanes.m4a" },
  { id: 55, name: "K'iche'", file: "Kiche.m4a" },
  { id: 56, name: "Klingon", file: "Klingon.m4a" },
  { id: 57, name: "Kurdo", file: "Kurdo.m4a" },
  { id: 58, name: "Lao", file: "Lao.m4a" },
  { id: 59, name: "Letón", file: "Leton.m4a" },
  { id: 60, name: "Lituano", file: "Lituano.m4a" },
  { id: 61, name: "Luxemburgués", file: "Luxemburgues.m4a" },
  { id: 62, name: "Macedonio", file: "Macedonio.m4a" },
  { id: 63, name: "Malabar", file: "Malabar.m4a" },
  { id: 64, name: "Malgache", file: "Malagasy.m4a" },
  { id: 65, name: "Malayo", file: "Malayo.m4a" },
  { id: 66, name: "Maltés", file: "Maltes.m4a" },
  { id: 67, name: "Mandarín", file: "Mandarin.m4a" },
  { id: 68, name: "Maorí", file: "Maori.m4a" },
  { id: 69, name: "Maratí", file: "Marati.m4a" },
  { id: 70, name: "Mongol", file: "Mongol.m4a" },
  { id: 71, name: "Náhuatl", file: "Nahuatl.m4a" },
  { id: 72, name: "Nepalí", file: "Nepali.m4a" },
  { id: 73, name: "Occitano", file: "Occitano.m4a" },
  { id: 74, name: "Panyabí", file: "Panyabi.m4a" },
  { id: 75, name: "Persa", file: "Persa.m4a" },
  { id: 76, name: "Polaco", file: "Polaco.m4a" },
  { id: 77, name: "Portugués", file: "Portugues.m4a" },
  { id: 78, name: "Quechua", file: "Quechua.m4a" },
  { id: 79, name: "Rumano", file: "Rumano.m4a" },
  { id: 80, name: "Ruso", file: "Ruso.m4a" },
  { id: 81, name: "Sami septentrional", file: "Sami septentrional.m4a" },
  { id: 82, name: "Samoano", file: "Samoano.m4a" },
  { id: 83, name: "Sardo", file: "Sardo.m4a" },
  { id: 84, name: "Somalí", file: "Somali.m4a" },
  { id: 85, name: "Suajili", file: "Suajili.m4a" },
  { id: 86, name: "Suazi", file: "Suazi.m4a" },
  { id: 87, name: "Sueco", file: "Sueco.m4a" },
  { id: 88, name: "Tailandés", file: "Tailandes.m4a" },
  { id: 89, name: "Tamil", file: "Tamil.m4a" },
  { id: 90, name: "Telugu", file: "Telugu.m4a" },
  { id: 91, name: "Tibetano", file: "Tibetano.m4a" },
  { id: 92, name: "Setsuana", file: "Tswana.m4a" },
  { id: 93, name: "Turco", file: "Turco.m4a" },
  { id: 94, name: "Ucraniano", file: "Ucraniano.m4a" },
  { id: 95, name: "Urdu", file: "Urdu.m4a" },
  { id: 96, name: "Vasco", file: "Vasco.m4a" },
  { id: 97, name: "Vietnamita", file: "Vietnamita.m4a" },
  { id: 98, name: "Xhosa", file: "Xhosa.m4a" },
  { id: 99, name: "Yoruba", file: "Yoruba.m4a" },
  { id: 100, name: "Zulu", file: "Zulu.m4a" }
];

(function initPlushiePage() {
  const plushieBtn = document.getElementById("plushieBtn");
  const plushieSprite = document.getElementById("plushieSprite");
  const randomBtn = document.getElementById("plushieRandomBtn");
  const searchInput = document.getElementById("plushieSearch");
  const listEl = document.getElementById("plushieLangList");
  const currentLangEl = document.getElementById("plushieCurrentLang");
  const audioEl = document.getElementById("plushieAudioPlayer");

  if (!plushieBtn || !listEl || !audioEl || !plushieAudioFiles.length) return;

  const IDLE_IMG = "img/plushie-idle.png";
  const SELECTED_IMG = "img/plushie-selected.png";

  let selectedIndex = 0;

  function setPlushieState(isSelected) {
    plushieBtn.classList.toggle("is-selected", isSelected);
    plushieBtn.classList.toggle("is-idle", !isSelected);
    if (plushieSprite) {
      plushieSprite.src = isSelected ? SELECTED_IMG : IDLE_IMG;
    }
  }

  function getAudioSrc(filename) {
    return encodeURI(`../media/audios plushie/${filename}`);
  }

  function triggerPressAnimation() {
    plushieBtn.classList.remove("is-pressed");
    void plushieBtn.offsetWidth;
    plushieBtn.classList.add("is-pressed");
  }

  function selectLanguage(index, shouldPlay = false) {
    selectedIndex = (index + plushieAudioFiles.length) % plushieAudioFiles.length;
    const item = plushieAudioFiles[selectedIndex];

    if (currentLangEl) {
      currentLangEl.textContent = `Idioma: ${item.name}`;
    }

    listEl.querySelectorAll(".plushie-chip").forEach((btn) => {
      const itemId = Number(btn.dataset.id);
      btn.classList.toggle("is-active", itemId === item.id);
    });

    if (shouldPlay) {
      audioEl.pause();
      audioEl.currentTime = 0;
      audioEl.src = getAudioSrc(item.file);
      setPlushieState(true);
      triggerPressAnimation();
      audioEl.play().catch(() => {
        setPlushieState(false);
      });
    } else {
      setPlushieState(false);
    }
  }

  function renderChips(filterText = "") {
    const query = filterText.trim().toLowerCase();
    const filtered = plushieAudioFiles.filter((lang) =>
      lang.name.toLowerCase().includes(query)
    );

    listEl.innerHTML = "";
    filtered.forEach((lang) => {
      const realIndex = plushieAudioFiles.findIndex((x) => x.id === lang.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "plushie-chip" + (realIndex === selectedIndex ? " is-active" : "");
      chip.dataset.id = String(lang.id);
      chip.textContent = lang.name;
      chip.addEventListener("click", () => {
        selectLanguage(realIndex, true);
      });
      listEl.appendChild(chip);
    });
  }

  plushieBtn.addEventListener("click", () => {
    selectLanguage(selectedIndex, true);
  });

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      if (plushieAudioFiles.length === 1) {
        selectLanguage(0, true);
        return;
      }
      let nextIdx = selectedIndex;
      while (nextIdx === selectedIndex) {
        nextIdx = Math.floor(Math.random() * plushieAudioFiles.length);
      }
      selectLanguage(nextIdx, true);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderChips(e.target.value);
    });
  }

  audioEl.addEventListener("playing", () => {
    setPlushieState(true);
  });

  audioEl.addEventListener("ended", () => {
    plushieBtn.classList.remove("is-pressed");
    setPlushieState(false);
  });

  audioEl.addEventListener("pause", () => {
    if (audioEl.ended || audioEl.currentTime === 0) {
      plushieBtn.classList.remove("is-pressed");
      setPlushieState(false);
    }
  });

  renderChips();
  selectLanguage(0, false);
})();