(function () {
  "use strict";

  const DATA = window.HOPSMARK_TABLE1_DATA;
  if (!DATA) {
    console.error("HoPSMark Table 1 demo data failed to load.");
    return;
  }

  // Table 1 channel groups and exact operating metadata
  const GROUPS = [
    {
      id: "clean",
      label: "Clean",
      tagClass: "tag-clean",
      tagText: "Clean · No Distortion",
      figContext: "clean",
      channels: [
        { id: "clean", label: "Undistorted", desc: "Watermarked speech before channel transmission (16 kHz lossless WAV)", fmaScope: "Clean FMA" },
      ],
    },
    {
      id: "eval6",
      label: "Neural · Eval-6 (Unseen)",
      tagClass: "tag-eval",
      tagText: "Eval-6 · Excluded from Training",
      figContext: "neural",
      channels: [
        { id: "xcodec2",         label: "XCodec2 (0.8k)",      desc: "XCodec2 neural speech codec (0.8 kbps, 16 kHz, single codebook)", fmaScope: "XCodec2 FMA" },
        { id: "snac",            label: "SNAC (0.98k)",        desc: "SNAC multi-scale hierarchical RVQ codec (0.98 kbps, 24 kHz)", fmaScope: "SNAC FMA" },
        { id: "wavtokenizer",    label: "WavTokenizer (0.9k)", desc: "WavTokenizer single codebook codec (0.9 kbps, 24 kHz)", fmaScope: "WavTok. FMA" },
        { id: "hificodec",       label: "HiFi-Codec (2.0k)",   desc: "HiFi-Codec group residual VQ codec (2.0 kbps, 16 kHz)", fmaScope: "HiFi-Codec FMA" },
        { id: "speechtokenizer", label: "SpeechTok. (4.0k)",   desc: "SpeechTokenizer RVQ codec with semantic distillation (4.0 kbps, 16 kHz)", fmaScope: "SpeechTok. FMA" },
        { id: "dac",             label: "DAC (6.0k)",          desc: "Descript Audio Codec factorized RVQ (6.0 kbps, 16 kHz)", fmaScope: "DAC FMA" },
      ],
    },
    {
      id: "train3",
      label: "Neural · Train-3",
      tagClass: "tag-train",
      tagText: "Train-3 · Seen Neural Codecs",
      figContext: "neural",
      channels: [
        { id: "encodec",  label: "EnCodec (6.0k)",   desc: "EnCodec multi-stage RVQ codec (6.0 kbps, 24 kHz)", fmaScope: "EnCodec FMA" },
        { id: "mimi",     label: "Mimi (1.1k)",      desc: "Mimi semantic and acoustic RVQ codec (1.1 kbps, 24 kHz)", fmaScope: "Mimi FMA" },
        { id: "bigcodec", label: "BigCodec (1.04k)", desc: "BigCodec single codebook VQ codec (1.04 kbps, 16 kHz)", fmaScope: "BigCodec FMA" },
      ],
    },
    {
      id: "add3",
      label: "Neural · Add.-3",
      tagClass: "tag-add",
      tagText: "Add.-3 · Additional Neural Codecs",
      figContext: "neural",
      channels: [
        { id: "ticodec",  label: "TiCodec (3.0k)",  desc: "TiCodec time-invariant and frame VQ codec (3.0 kbps, 24 kHz)", fmaScope: "TiCodec FMA" },
        { id: "facodec",  label: "FACodec (4.8k)",  desc: "FACodec V2 factorized speech codec (4.8 kbps, 16 kHz)", fmaScope: "FACodec FMA" },
        { id: "audiodec", label: "AudioDec (6.4k)", desc: "AudioDec symmetric RVQ and HiFi-GAN codec (6.4 kbps, 24 kHz)", fmaScope: "AudioDec FMA" },
      ],
    },
    {
      id: "conv4",
      label: "Conv.-4",
      tagClass: "tag-conv",
      tagText: "Conv.-4 · Conventional Codecs",
      figContext: "none",
      channels: [
        { id: "opus_16k",  label: "Opus (16k)",  desc: "Opus speech and audio codec (16 kbps, 16 kHz)", fmaScope: "Opus FMA" },
        { id: "aac_32k",   label: "AAC (32k)",   desc: "AAC MDCT transform codec (32 kbps, 16 kHz)", fmaScope: "AAC FMA" },
        { id: "speex_16k", label: "Speex (16k)", desc: "Speex CELP speech codec (16 kbps, 16 kHz)", fmaScope: "Speex FMA" },
        { id: "mp3_64k",   label: "MP3 (64k)",   desc: "MP3 perceptual subband codec (64 kbps, 16 kHz, excluded from training)", fmaScope: "MP3 FMA" },
      ],
    },
    {
      id: "dsp11",
      label: "DSP-11",
      tagClass: "tag-dsp",
      tagText: "DSP-11 · Unseen Signal Processing",
      figContext: "none",
      channels: [
        { id: "noise_15db",  label: "AWGN (15 dB)",    desc: "Additive white Gaussian noise at 15 dB SNR", fmaScope: "AWGN Group FMA" },
        { id: "lpf_3400hz",  label: "LPF (3.4 kHz)",   desc: "Low-pass filtering with 3.4 kHz cutoff", fmaScope: "LPF Group FMA" },
        { id: "resample_8k", label: "Resamp. (8 kHz)", desc: "Downsampling to 8 kHz and resampling back to 16 kHz", fmaScope: "Resamp. FMA" },
        { id: "hpf_200hz",   label: "HPF (200 Hz)",    desc: "High-pass filtering with 200 Hz cutoff", fmaScope: "HPF Group FMA" },
        { id: "gain_0p5",    label: "Gain (0.5×)",     desc: "Amplitude scaling by 0.5", fmaScope: "Gain Group FMA" },
      ],
    },
    {
      id: "casc4",
      label: "Casc.-4",
      tagClass: "tag-casc",
      tagText: "Casc.-4 · Codec + DSP Cascades",
      figContext: "none",
      channels: [
        { id: "encodec_plus_noise20", label: "EnCodec + AWGN 20 dB", desc: "EnCodec 6.0 kbps followed by 20 dB AWGN", fmaScope: "Casc.-4 Avg." },
        { id: "dac_plus_hpf80",       label: "DAC + HPF 80 Hz",      desc: "DAC 6.0 kbps followed by 80 Hz high-pass filtering", fmaScope: "Casc.-4 Avg." },
        { id: "opus_plus_lpf3400",    label: "Opus + LPF 3.4 kHz",   desc: "Opus 16 kbps followed by 3.4 kHz low-pass filtering", fmaScope: "Casc.-4 Avg." },
        { id: "aac_plus_resample8k",  label: "AAC + Resamp. 8 kHz",  desc: "AAC 32 kbps followed by resampling via 8 kHz", fmaScope: "Casc.-4 Avg." },
      ],
    },
  ];

  // Verified Stratified-LS200 (n=200) FMA (%) from Revision 10 Table 2 & Supplement Tables S3-S4
  const BENCH_FMA = {
    clean:                { WavMark: 100.0, SilentCipher: 93.0, AudioSeal: 100.0, DeltaMark: 100.0, NeuMark: 99.5, AlignMark: 96.0, HoPSMark: 99.8,  CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    encodec:              { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 41.5,  NeuMark: 62.5, AlignMark: 86.0, HoPSMark: 99.7,  CRAW: 81.5,  "HoPSMark-10b": 100.0 },
    mimi:                 { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 6.0,   NeuMark: 3.5,  AlignMark: 17.5, HoPSMark: 90.5,  CRAW: 18.0,  "HoPSMark-10b": 95.7  },
    bigcodec:             { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 1.0,   NeuMark: 6.5,  AlignMark: 26.0, HoPSMark: 98.2,  CRAW: 31.5,  "HoPSMark-10b": 99.5  },
    dac:                  { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 92.5,  DeltaMark: 88.5,  NeuMark: 88.0, AlignMark: 90.0, HoPSMark: 100.0, CRAW: 97.5,  "HoPSMark-10b": 100.0 },
    speechtokenizer:      { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 5.0,   NeuMark: 50.0, AlignMark: 55.5, HoPSMark: 99.2,  CRAW: 49.5,  "HoPSMark-10b": 100.0 },
    hificodec:            { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 1.5,   NeuMark: 5.5,  AlignMark: 30.5, HoPSMark: 97.7,  CRAW: 36.0,  "HoPSMark-10b": 99.3  },
    snac:                 { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 0.0,   NeuMark: 0.0,  AlignMark: 5.0,  HoPSMark: 86.3,  CRAW: 6.5,   "HoPSMark-10b": 90.7  },
    wavtokenizer:         { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 0.0,   NeuMark: 1.5,  AlignMark: 1.0,  HoPSMark: 49.8,  CRAW: 0.5,   "HoPSMark-10b": 62.2  },
    xcodec2:              { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 0.0,   NeuMark: 0.0,  AlignMark: 2.5,  HoPSMark: 88.3,  CRAW: 3.5,   "HoPSMark-10b": 88.0  },
    ticodec:              { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 0.0,   NeuMark: 2.5,  AlignMark: 24.5, HoPSMark: 97.5,  CRAW: 33.0,  "HoPSMark-10b": 95.3  },
    facodec:              { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 0.0,   NeuMark: 44.5, AlignMark: 64.5, HoPSMark: 99.3,  CRAW: 74.0,  "HoPSMark-10b": 99.8  },
    audiodec:             { WavMark: 0.0,   SilentCipher: 0.0,  AudioSeal: 0.0,   DeltaMark: 7.0,   NeuMark: 64.5, AlignMark: 67.0, HoPSMark: 100.0, CRAW: 52.0,  "HoPSMark-10b": 99.8  },
    aac_32k:              { WavMark: 95.5,  SilentCipher: 24.5, AudioSeal: 100.0, DeltaMark: 99.5,  NeuMark: 95.5, AlignMark: 95.5, HoPSMark: 100.0, CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    opus_16k:             { WavMark: 63.5,  SilentCipher: 1.0,  AudioSeal: 99.5,  DeltaMark: 98.0,  NeuMark: 90.0, AlignMark: 96.0, HoPSMark: 100.0, CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    speex_16k:            { WavMark: 77.5,  SilentCipher: 2.0,  AudioSeal: 91.0,  DeltaMark: 95.5,  NeuMark: 89.5, AlignMark: 87.5, HoPSMark: 100.0, CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    mp3_64k:              { WavMark: 100.0, SilentCipher: 75.5, AudioSeal: 100.0, DeltaMark: 100.0, NeuMark: 97.0, AlignMark: 98.0, HoPSMark: 100.0, CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    hpf_200hz:            { WavMark: 100.0, SilentCipher: 92.2, AudioSeal: 100.0, DeltaMark: 100.0, NeuMark: 93.5, AlignMark: 89.0, HoPSMark: 99.8,  CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    lpf_3400hz:           { WavMark: 67.3,  SilentCipher: 94.3, AudioSeal: 100.0, DeltaMark: 43.5,  NeuMark: 0.0,  AlignMark: 62.5, HoPSMark: 98.8,  CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    resample_8k:          { WavMark: 99.8,  SilentCipher: 92.8, AudioSeal: 100.0, DeltaMark: 94.3,  NeuMark: 51.5, AlignMark: 91.0, HoPSMark: 99.8,  CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    noise_15db:           { WavMark: 2.0,   SilentCipher: 0.0,  AudioSeal: 46.8,  DeltaMark: 39.0,  NeuMark: 14.8, AlignMark: 95.3, HoPSMark: 91.7,  CRAW: 100.0, "HoPSMark-10b": 97.7  },
    gain_0p5:             { WavMark: 100.0, SilentCipher: 93.0, AudioSeal: 100.0, DeltaMark: 99.0,  NeuMark: 99.0, AlignMark: 94.0, HoPSMark: 99.8,  CRAW: 99.5,  "HoPSMark-10b": 100.0 },
    encodec_plus_noise20: { WavMark: 23.5,  SilentCipher: 5.1,  AudioSeal: 73.1,  DeltaMark: 51.6,  NeuMark: 24.4, AlignMark: 65.4, HoPSMark: 96.1,  CRAW: 94.4,  "HoPSMark-10b": 98.9  },
    dac_plus_hpf80:       { WavMark: 23.5,  SilentCipher: 5.1,  AudioSeal: 73.1,  DeltaMark: 51.6,  NeuMark: 24.4, AlignMark: 65.4, HoPSMark: 96.1,  CRAW: 94.4,  "HoPSMark-10b": 98.9  },
    opus_plus_lpf3400:    { WavMark: 23.5,  SilentCipher: 5.1,  AudioSeal: 73.1,  DeltaMark: 51.6,  NeuMark: 24.4, AlignMark: 65.4, HoPSMark: 96.1,  CRAW: 94.4,  "HoPSMark-10b": 98.9  },
    aac_plus_resample8k:  { WavMark: 23.5,  SilentCipher: 5.1,  AudioSeal: 73.1,  DeltaMark: 51.6,  NeuMark: 24.4, AlignMark: 65.4, HoPSMark: 96.1,  CRAW: 94.4,  "HoPSMark-10b": 98.9  },
  };

  // Default to Eval-6 Unseen Neural Codecs (XCodec2 0.8 kbps) so Table 1 robustness is front and center
  let activeGroupIdx = 1;
  let activeChannelId = GROUPS[1].channels[0].id;
  let activeSpkIdx = 0;
  let currentlyPlayingAudio = null;

  function registerAudioSync(container) {
    container.querySelectorAll("audio").forEach((audio) => {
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
        if (currentlyPlayingAudio === audio) currentlyPlayingAudio = null;
        const row = audio.closest("tr");
        if (row) row.classList.remove("is-playing");
      };
      audio.addEventListener("pause", clearPlaying);
      audio.addEventListener("ended", clearPlaying);
    });
  }

  function renderDecodedCell(dec) {
    if (!dec) {
      return '<span class="metric-sub">Unmarked reference</span>';
    }
    if (dec.decoded && dec.decoded.indexOf("-") !== -1) {
      return `
        <span class="bit-status fail">&#10007; Rejected</span>
        <div class="metric-sub">Validity check failed</div>
      `;
    }
    const ok = dec.exact_match;
    const statusText = ok
      ? `&#10003; ${dec.k_bits}/${dec.k_bits} Exact`
      : `&#10007; ${dec.bit_errors}/${dec.k_bits} Bit Err`;
    let bitsHtml = "";
    for (let i = 0; i < dec.embedded.length; i++) {
      const db = dec.decoded[i] || "?";
      const match = db === dec.embedded[i];
      bitsHtml += `<span class="${match ? "bit-ok" : "bit-err"}">${db}</span>`;
      if (i === 3 || i === 7 || i === 11) bitsHtml += " ";
    }
    return `
      <span class="bit-status ${ok ? "ok" : "fail"}">${statusText}</span>
      <div class="bit-stream" title="Decoded bits (red indicates bit errors vs. embedded message)">${bitsHtml}</div>
    `;
  }

  function renderFmaCell(fma, scopeLabel) {
    if (fma === null || fma === undefined) {
      return '<span class="metric-sub">Reference</span>';
    }
    const cls = fma >= 80 ? "fma-high" : fma >= 25 ? "fma-mid" : "fma-low";
    const w = Math.max(0, Math.min(100, fma));
    return `
      <span class="fma-pill">
        <span class="metric-primary">${fma.toFixed(1)}%</span>
        <span class="fma-bar" aria-hidden="true"><span class="fma-fill ${cls}" style="width:${w}%"></span></span>
      </span>
      <span class="metric-sub">${scopeLabel}</span>
    `;
  }

  function renderGroupTabs() {
    const bar = document.getElementById("group-tabs");
    bar.innerHTML = "";
    GROUPS.forEach((grp, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "group-tab" + (idx === activeGroupIdx ? " active" : "");
      btn.innerHTML = `${grp.label}<span class="tab-count">(${grp.channels.length})</span>`;
      btn.addEventListener("click", () => {
        activeGroupIdx = idx;
        activeChannelId = grp.channels[0].id;
        renderAll();
      });
      bar.appendChild(btn);
    });
  }

  function renderChannelPills() {
    const wrap = document.getElementById("channel-pills");
    const grp = GROUPS[activeGroupIdx];
    wrap.innerHTML = '<span class="pill-label">Channel:</span>';
    grp.channels.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (ch.id === activeChannelId ? " active" : "");
      btn.textContent = ch.label;
      btn.addEventListener("click", () => {
        activeChannelId = ch.id;
        renderChannelPills();
        renderTable();
      });
      wrap.appendChild(btn);
    });
  }

  function renderSpeakerPills() {
    const wrap = document.getElementById("speaker-pills");
    wrap.innerHTML = '<span class="pill-label">Speaker:</span>';
    DATA.speakers.forEach((spk, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn spk-pill" + (idx === activeSpkIdx ? " active" : "");
      btn.textContent = spk.label;
      btn.addEventListener("click", () => {
        activeSpkIdx = idx;
        renderSpeakerPills();
        renderTable();
      });
      wrap.appendChild(btn);
    });
  }

  function renderTable() {
    if (currentlyPlayingAudio) {
      currentlyPlayingAudio.pause();
      currentlyPlayingAudio = null;
    }

    const grp = GROUPS[activeGroupIdx];
    const chObj = grp.channels.find((c) => c.id === activeChannelId) || grp.channels[0];
    const spk = DATA.speakers[activeSpkIdx];
    const samples = DATA.conditions[chObj.id][spk.id];
    const benchRow = BENCH_FMA[chObj.id] || {};

    // Update channel info banner
    const h16 = samples.find((s) => s.key === "HoPSMark");
    const h10 = samples.find((s) => s.key === "HoPSMark-10b");
    const emb16 = h16 && h16.decoded ? h16.decoded.embedded : "";
    const emb10 = h10 && h10.decoded ? h10.decoded.embedded : "";
    document.getElementById("channel-info-bar").innerHTML = `
      <div class="channel-info-left">
        <span class="ch-tag ${grp.tagClass}">${grp.tagText}</span>
        <span><strong>${chObj.label}:</strong> ${chObj.desc}</span>
      </div>
      <div class="payload-ref">
        Target 16b: <code>${emb16}</code> &nbsp;|&nbsp; 10b: <code>${emb10}</code>
      </div>
    `;

    // Update spectrogram column header
    document.getElementById("spec-col-head").textContent =
      chObj.id === "clean"
        ? "Log-Mel & |Diff vs. Host|"
        : "Log-Mel & |Residual|";

    const tbody = document.getElementById("demo-tbody");
    tbody.innerHTML = "";

    const groupHeaders = {
      reference: chObj.id === "clean" ? "Original Speech Reference" : "Original Speech After Channel",
      waveform: "16-Bit Waveform and Time-Frequency Baselines",
      codec: "16-Bit Neural Codec Baselines and HoPSMark",
      codec10: "10-Bit Payload Comparison",
    };

    let lastDivider = "";
    samples.forEach((s) => {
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
      else if (s.group === "ours") badgeHtml = '<span class="badge badge-ours">16b · Ours</span>';
      else if (s.group === "ours10") badgeHtml = '<span class="badge badge-ours10">10b · Ours</span>';
      else if (s.bits === 10) badgeHtml = '<span class="badge badge-10">10b</span>';
      else badgeHtml = '<span class="badge badge-16">16b</span>';

      const pesqText = s.pesq_wb !== null && s.pesq_wb !== undefined ? s.pesq_wb.toFixed(2) : "--";
      const subQual =
        chObj.id === "clean"
          ? (s.snr_db !== null ? `SNR: ${s.snr_db.toFixed(1)} dB` : "Reference")
          : "vs. Original Host";

      const specCaption =
        chObj.id === "clean"
          ? `${s.name} (${spk.label}, Clean). Left: Log-Mel spectrogram (0 to -70 dB); Right: Absolute difference vs. original host (0 to 15 dB). Clip PESQ-WB: ${pesqText}.`
          : `${s.name} (${spk.label}, after ${chObj.label}). Left: Log-Mel spectrogram after channel; Right: ${s.group === "reference" ? "Channel distortion vs. original host" : "Residual difference vs. coded host"} (0 to 15 dB). Clip PESQ-WB: ${pesqText}.`;

      tr.innerHTML = `
        <td class="sys-cell">
          <div class="sys-name">${s.name} ${badgeHtml}</div>
          <div class="sys-sub">${spk.label} · ${chObj.label}</div>
        </td>
        <td class="audio-cell">
          <audio controls preload="none" src="${s.audio}" data-sys="${s.key}"></audio>
        </td>
        <td class="spec-cell">
          <img class="spec-thumb zoomable" src="${s.spec}" loading="lazy"
               alt="${s.name} spectrogram for ${spk.label} under ${chObj.label}"
               data-caption="${specCaption}">
        </td>
        <td class="bits-cell">
          ${renderDecodedCell(s.decoded)}
        </td>
        <td class="metric-cell">
          <span class="metric-primary">${pesqText}</span>
          <span class="metric-sub">${subQual}</span>
        </td>
        <td class="metric-cell">
          ${renderFmaCell(s.group === "reference" ? null : benchRow[s.key], chObj.fmaScope)}
        </td>
      `;
      tbody.appendChild(tr);
    });

    registerAudioSync(tbody);
    bindLightboxImages(tbody);

    // Quick A/B Play Host button
    const quickBtn = document.getElementById("play-host-btn");
    quickBtn.onclick = () => {
      const hostAudio = tbody.querySelector('audio[data-sys="Clean"]');
      if (hostAudio) {
        hostAudio.currentTime = 0;
        hostAudio.play();
      }
    };

    // Toggle contextual figure below the table (Fig. 4 on Clean, Fig. 3 heatmap on Neural Codecs)
    document.getElementById("fig-clean-wrap").classList.toggle("hidden", grp.figContext !== "clean");
    document.getElementById("fig-neural-wrap").classList.toggle("hidden", grp.figContext !== "neural");
  }

  function renderAll() {
    renderGroupTabs();
    renderChannelPills();
    renderSpeakerPills();
    renderTable();
  }

  // Lightbox Modal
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

  // BibTeX Copy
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

  // Active nav highlight on scroll
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 120;
    let activeId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + activeId));
  }, { passive: true });

  renderAll();
  bindLightboxImages(document);
})();
