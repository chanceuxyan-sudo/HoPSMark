(function () {
  "use strict";

  const DATA = window.HOPSMARK_DEMO_DATA;
  if (!DATA) {
    console.error("HoPSMark demo data failed to load.");
    return;
  }

  let currentlyPlayingAudio = null;

  function registerAudioSync(container) {
    const audios = container.querySelectorAll("audio");
    audios.forEach((audio) => {
      audio.addEventListener("play", () => {
        if (currentlyPlayingAudio && currentlyPlayingAudio !== audio) {
          currentlyPlayingAudio.pause();
        }
        currentlyPlayingAudio = audio;
        document.querySelectorAll(".demo-table tbody tr.is-playing").forEach((tr) => {
          tr.classList.remove("is-playing");
        });
        const row = audio.closest("tr");
        if (row) row.classList.add("is-playing");
      });
      const clearPlaying = () => {
        if (currentlyPlayingAudio === audio) {
          currentlyPlayingAudio = null;
        }
        const row = audio.closest("tr");
        if (row) row.classList.remove("is-playing");
      };
      audio.addEventListener("pause", clearPlaying);
      audio.addEventListener("ended", clearPlaying);
    });
  }

  function fmaBadgeHtml(fma) {
    if (fma === null || fma === undefined) {
      return '<span class="metric-sub">Reference</span>';
    }
    const cls = fma >= 80 ? "fma-high" : fma >= 25 ? "fma-mid" : "fma-low";
    const width = Math.max(0, Math.min(100, fma));
    return `
      <span class="fma-pill">
        <span class="metric-primary">${fma.toFixed(1)}%</span>
        <span class="fma-bar" aria-hidden="true"><span class="fma-fill ${cls}" style="width:${width}%"></span></span>
      </span>
    `;
  }

  // -------------------------------------------------------------------------
  // Suite 1: Main Multi-System Showcase (5 Speakers x 10 Systems)
  // -------------------------------------------------------------------------
  let activeSpkIdx = 0;

  function renderSuite1Controls() {
    const group = document.getElementById("suite1-speakers");
    group.innerHTML = "";
    DATA.suite1_main.forEach((spk, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (idx === activeSpkIdx ? " active" : "");
      btn.textContent = spk.label;
      btn.addEventListener("click", () => {
        activeSpkIdx = idx;
        renderSuite1Controls();
        renderSuite1Table();
      });
      group.appendChild(btn);
    });
  }

  function renderSuite1Table() {
    const spk = DATA.suite1_main[activeSpkIdx];
    const tbody = document.getElementById("suite1-tbody");
    const quickBtn = document.getElementById("suite1-play-host");
    tbody.innerHTML = "";

    const groupHeaders = {
      reference: "Original Speech Reference",
      waveform: "16-Bit Waveform and Time-Frequency Baselines",
      codec: "16-Bit Codec-Latent Baselines and HoPSMark",
      codec10: "10-Bit Payload Comparison",
    };

    let lastDivider = "";
    spk.samples.forEach((s) => {
      const dividerKey = s.group === "ours" ? "codec" : s.group === "ours10" ? "codec10" : s.group;
      if (dividerKey !== lastDivider && groupHeaders[dividerKey]) {
        const dtr = document.createElement("tr");
        dtr.className = "row-group-divider";
        dtr.innerHTML = `<td colspan="6">${groupHeaders[dividerKey]}</td>`;
        tbody.appendChild(dtr);
        lastDivider = dividerKey;
      }

      const tr = document.createElement("tr");
      if (s.group === "ours") tr.className = "row-ours";
      if (s.group === "ours10") tr.className = "row-ours10";

      let badgeHtml = "";
      if (s.group === "reference") badgeHtml = '<span class="badge badge-ref">Host</span>';
      else if (s.group === "ours") badgeHtml = '<span class="badge badge-ours">16-bit · Ours</span>';
      else if (s.group === "ours10") badgeHtml = '<span class="badge badge-ours10">10-bit · Ours</span>';
      else if (s.bits === 10) badgeHtml = '<span class="badge badge-10">10-bit</span>';
      else badgeHtml = '<span class="badge badge-16">16-bit</span>';

      const pesqText = s.clip_pesq !== null ? s.clip_pesq.toFixed(2) : "--";
      const snrText = s.clip_snr !== null ? `${s.clip_snr.toFixed(1)} dB` : "Original";
      const add3Line = s.add3_fma !== null ? `<span class="metric-sub">Add.-3: ${s.add3_fma.toFixed(1)}%</span>` : "";

      tr.innerHTML = `
        <td class="sys-cell">
          <div class="sys-name">${s.name} ${badgeHtml}</div>
          <div class="sys-note">${spk.corpus} · ${spk.label}</div>
        </td>
        <td class="audio-cell">
          <audio controls preload="none" src="${s.audio}" data-sys="${s.key}"></audio>
        </td>
        <td class="spec-cell">
          <img class="spec-thumb zoomable" src="${s.spec}" loading="lazy"
               alt="${s.name} Log-Mel spectrogram and residual difference for ${spk.label}"
               data-caption="${s.name} (${spk.label}). Left: Log-Mel spectrogram (0 to -70 dB); Right: Absolute Log-Mel difference vs. original host (0 to 15 dB). Clip PESQ-WB: ${pesqText}.">
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${pesqText}</span>
          <span class="metric-sub">SNR: ${snrText}</span>
        </td>
        <td class="metric-cell">
          ${fmaBadgeHtml(s.eval6_fma)}
          ${add3Line}
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${s.smos}</span>
          <span class="metric-sub">Mean PESQ: ${s.bench_pesq.toFixed(2)}</span>
        </td>
      `;
      tbody.appendChild(tr);
    });

    registerAudioSync(tbody);
    bindLightboxImages(tbody);

    quickBtn.onclick = () => {
      const hostAudio = tbody.querySelector('audio[data-sys="Clean"]');
      if (hostAudio) {
        hostAudio.currentTime = 0;
        hostAudio.play();
      }
    };
  }

  // -------------------------------------------------------------------------
  // Suite 2: Synthesis Pathway Ablation (4 Utterances x 5 Conditions)
  // -------------------------------------------------------------------------
  let activeSynthIdx = 0;

  function renderSuite2Controls() {
    const group = document.getElementById("suite2-utterances");
    group.innerHTML = "";
    DATA.suite2_synthesis.forEach((u, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (idx === activeSynthIdx ? " active" : "");
      btn.textContent = u.label;
      btn.addEventListener("click", () => {
        activeSynthIdx = idx;
        renderSuite2Controls();
        renderSuite2Table();
      });
      group.appendChild(btn);
    });
  }

  function renderSuite2Table() {
    const u = DATA.suite2_synthesis[activeSynthIdx];
    const tbody = document.getElementById("suite2-tbody");
    const quickBtn = document.getElementById("suite2-play-host");
    tbody.innerHTML = "";

    u.samples.forEach((s) => {
      const tr = document.createElement("tr");
      if (s.group === "ours") tr.className = "row-ours";

      let badgeHtml = '<span class="badge badge-16">Ablation</span>';
      if (s.group === "reference") badgeHtml = '<span class="badge badge-ref">Host</span>';
      else if (s.group === "baseline") badgeHtml = '<span class="badge badge-10">No WM</span>';
      else if (s.group === "ours") badgeHtml = '<span class="badge badge-ours">Ours</span>';

      tr.innerHTML = `
        <td class="sys-cell">
          <div class="sys-name">${s.name} ${badgeHtml}</div>
          <div class="sys-note">${s.note}</div>
        </td>
        <td class="audio-cell">
          <audio controls preload="none" src="${s.audio}" data-sys="${s.key}"></audio>
        </td>
        <td class="spec-cell">
          <img class="spec-thumb zoomable" src="${s.spec}" loading="lazy"
               alt="${s.name} spectrogram for ${u.label}"
               data-caption="${s.name} (${u.label}). Clip PESQ-WB: ${s.clip_pesq.toFixed(2)}, STOI: ${s.clip_stoi.toFixed(3)}.">
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${s.clip_pesq.toFixed(2)}</span>
          <span class="metric-sub">vs. Host x</span>
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${s.clip_stoi.toFixed(3)}</span>
          <span class="metric-sub">Intelligibility</span>
        </td>
      `;
      tbody.appendChild(tr);
    });

    registerAudioSync(tbody);
    bindLightboxImages(tbody);

    quickBtn.onclick = () => {
      const hostAudio = tbody.querySelector('audio[data-sys="Original"]');
      if (hostAudio) {
        hostAudio.currentTime = 0;
        hostAudio.play();
      }
    };
  }

  // -------------------------------------------------------------------------
  // Suite 3: Subspace & EnCodec-Free Control (3 Speakers x 4 Conditions)
  // -------------------------------------------------------------------------
  let activeSubIdx = 0;

  function renderSuite3Controls() {
    const group = document.getElementById("suite3-speakers");
    group.innerHTML = "";
    DATA.suite3_subspace.forEach((u, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (idx === activeSubIdx ? " active" : "");
      btn.textContent = u.label;
      btn.addEventListener("click", () => {
        activeSubIdx = idx;
        renderSuite3Controls();
        renderSuite3Table();
      });
      group.appendChild(btn);
    });
  }

  function renderSuite3Table() {
    const u = DATA.suite3_subspace[activeSubIdx];
    const tbody = document.getElementById("suite3-tbody");
    const quickBtn = document.getElementById("suite3-play-host");
    tbody.innerHTML = "";

    u.samples.forEach((s) => {
      const tr = document.createElement("tr");
      if (s.group === "ours") tr.className = "row-ours";

      let badgeHtml = '<span class="badge badge-16">Control</span>';
      if (s.group === "reference") badgeHtml = '<span class="badge badge-ref">Host</span>';
      else if (s.group === "ablation") badgeHtml = '<span class="badge badge-10">No Codec</span>';
      else if (s.group === "ours") badgeHtml = '<span class="badge badge-ours">Ours</span>';

      const snrText = s.clip_snr !== null ? `${s.clip_snr.toFixed(1)} dB` : "Original";
      const fmaHtml = s.eval6_fma !== null
        ? fmaBadgeHtml(s.eval6_fma)
        : (s.group === "ablation" ? '<span class="metric-sub">See Supp. S3</span>' : '<span class="metric-sub">Reference</span>');

      tr.innerHTML = `
        <td class="sys-cell">
          <div class="sys-name">${s.name} ${badgeHtml}</div>
          <div class="sys-note">${s.note}</div>
        </td>
        <td class="audio-cell">
          <audio controls preload="none" src="${s.audio}" data-sys="${s.key}"></audio>
        </td>
        <td class="spec-cell">
          <img class="spec-thumb zoomable" src="${s.spec}" loading="lazy"
               alt="${s.name} spectrogram for ${u.label}"
               data-caption="${s.name} (${u.label}). Clip PESQ-WB: ${s.clip_pesq.toFixed(2)}, SNR: ${snrText}.">
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${s.clip_pesq.toFixed(2)}</span>
          <span class="metric-sub">SNR: ${snrText}</span>
        </td>
        <td class="metric-cell">
          ${fmaHtml}
        </td>
      `;
      tbody.appendChild(tr);
    });

    registerAudioSync(tbody);
    bindLightboxImages(tbody);

    quickBtn.onclick = () => {
      const hostAudio = tbody.querySelector('audio[data-sys="Hidden_Reference"]');
      if (hostAudio) {
        hostAudio.currentTime = 0;
        hostAudio.play();
      }
    };
  }

  // -------------------------------------------------------------------------
  // Generic Tab Switcher (Audio Suites, Quantitative Tables, Mechanism Tabs)
  // -------------------------------------------------------------------------
  function setupTabGroup(barSelector) {
    const bar = document.querySelector(barSelector);
    if (!bar) return;
    const buttons = bar.querySelectorAll("[data-tab-target]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab-target");
        const groupName = btn.getAttribute("data-tab-group");
        bar.querySelectorAll("[data-tab-target]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(`[data-panel-group="${groupName}"]`).forEach((p) => {
          p.classList.toggle("active", p.id === targetId);
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // Image Lightbox
  // -------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
  }

  function bindLightboxImages(root) {
    root.querySelectorAll("img.zoomable").forEach((img) => {
      if (img.dataset.zoomBound) return;
      img.dataset.zoomBound = "1";
      img.addEventListener("click", () => {
        openLightbox(img.src, img.getAttribute("data-caption") || img.alt);
      });
    });
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // -------------------------------------------------------------------------
  // BibTeX Copy Button
  // -------------------------------------------------------------------------
  const copyBtn = document.getElementById("copy-bibtex");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const text = document.getElementById("bibtex-code").textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = "Copied";
          setTimeout(() => (copyBtn.textContent = "Copy BibTeX"), 1800);
        });
      }
    });
  }

  // -------------------------------------------------------------------------
  // Active Top-Nav Highlight on Scroll
  // -------------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 120;
    let activeId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + activeId);
    });
  }, { passive: true });

  // Initialize everything
  renderSuite1Controls();
  renderSuite1Table();
  renderSuite2Controls();
  renderSuite2Table();
  renderSuite3Controls();
  renderSuite3Table();
  setupTabGroup("#demo-suite-tabs");
  setupTabGroup("#results-table-tabs");
  setupTabGroup("#mechanism-tabs");
  bindLightboxImages(document);
})();
