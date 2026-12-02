/* ---------- Data kayu ---------- */

const W = [
  {
    n: 'Jati',
    img: 'images/jati.jpg',
    l: 'Tectona grandis',
    c: '#B98A55',
    d: '#8A5E31',
    den: 0.67,
    aw: [1, 2],
    ku: [2, 2],
    h: 3,
    u: ['furniture', 'konstruksi', 'lantai', 'kapal'],
    a: 'Jawa (Perhutani), Pulau Muna',
    t: 'Jati tumbuh luas di hutan Perhutani Jawa dan di Pulau Muna. Minyak alami di dalam kayunya menolak rayap dan air, jadi pengrajin memakainya untuk meja, kusen, dan rumah joglo. Pohon berumur 40 tahun ke atas menghasilkan serat paling rapat.'
  },
  {
    n: 'Ulin',
    img: 'images/ulin.jpeg',
    l: 'Eusideroxylon zwageri',
    c: '#5A4535',
    d: '#34281E',
    den: 1.04,
    aw: [1, 1],
    ku: [1, 1],
    h: 3,
    u: ['konstruksi', 'kapal'],
    a: 'Kalimantan, Sumatra bagian selatan',
    t: 'Orang Kalimantan menyebutnya kayu besi. Ulin tenggelam di air dan bertahan puluhan tahun di tanah basah, sehingga pembangun memakainya untuk tiang rumah, dermaga, dan jembatan. Populasinya menurun, jadi pilih yang berdokumen legal.'
  },
  {
    n: 'Merbau',
    img: 'images/merbau.jpeg',
    l: 'Intsia bijuga',
    c: '#7E4A35',
    d: '#55301F',
    den: 0.8,
    aw: [1, 2],
    ku: [1, 2],
    h: 3,
    u: ['lantai', 'konstruksi', 'furniture'],
    a: 'Papua, Maluku',
    t: 'Merbau berwarna cokelat kemerahan dan menggelap seiring waktu. Kayunya keras dan stabil, cocok untuk lantai, tangga, dan decking. Kayu baru melepas getah kuning yang bisa menodai dinding, jadi bilas permukaannya sebelum finishing.'
  },
  {
    n: 'Meranti',
    img: 'images/meranti.jpeg',
    l: 'Shorea spp.',
    c: '#B8603F',
    d: '#8A3F27',
    den: 0.55,
    aw: [3, 3],
    ku: [2, 3],
    h: 2,
    u: ['konstruksi', 'olahan'],
    a: 'Kalimantan, Sumatra',
    t: 'Meranti merah menjadi kayu konstruksi harian di Indonesia. Seratnya lurus dan mudah digergaji. Tukang memakainya untuk kusen, rangka atap, dan papan, dan melapisinya dengan pengawet bila terkena hujan.'
  },
  {
    n: 'Mahoni',
    img: 'images/mahoni.jpeg',
    l: 'Swietenia macrophylla',
    c: '#A5493A',
    d: '#6E2A21',
    den: 0.56,
    aw: [3, 3],
    ku: [2, 3],
    h: 2,
    u: ['furniture', 'kerajinan'],
    a: 'Jawa, ditanam di tepi jalan',
    t: 'Belanda membawa mahoni ke Jawa pada masa kolonial, dan sekarang pohonnya berjajar di banyak jalan. Warna merah cokelatnya merata dan kayunya mudah dibubut, sehingga pembuat kursi, lemari, dan panel dinding menyukainya.'
  },
  {
    n: 'Sengon',
    img: 'images/sengon.jpeg',
    l: 'Falcataria moluccana',
    c: '#D9C39A',
    d: '#B49B6B',
    den: 0.33,
    aw: [4, 5],
    ku: [4, 5],
    h: 1,
    u: ['olahan'],
    a: 'Jawa Barat, Jawa Timur',
    t: 'Sengon siap panen dalam lima sampai delapan tahun. Kayunya ringan dan lunak, jadi pabrik membuat palet, papan kemasan, dan triplek darinya. Petani Jawa menanamnya di kebun sendiri sebagai tabungan jangka menengah.'
  },
  {
    n: 'Sonokeling',
    img: 'images/sonokeling.jpeg',
    l: 'Dalbergia latifolia',
    c: '#4A3340',
    d: '#261820',
    den: 0.8,
    aw: [2, 2],
    ku: [2, 2],
    h: 3,
    u: ['furniture', 'kerajinan'],
    a: 'Jawa, Nusa Tenggara',
    t: 'Sonokeling punya garis ungu kehitaman yang mudah dikenali. Pembuat gitar, gamelan, dan patung ukir mencarinya. CITES Appendix II mengatur perdagangan internasionalnya, jadi eksportir perlu izin.'
  },
  {
    n: 'Kamper',
    img: 'images/kamper.jpeg',
    l: 'Dryobalanops aromatica',
    c: '#C9A46A',
    d: '#9A7743',
    den: 0.7,
    aw: [2, 3],
    ku: [1, 2],
    h: 2,
    u: ['konstruksi', 'lantai', 'kapal'],
    a: 'Sumatra (Barus), Kalimantan',
    t: 'Kamper dari Barus, Sumatra Utara, mengeluarkan aroma kapur yang khas. Kayunya kuat untuk rangka bangunan, lantai, dan lambung kapal. Kadar damar yang tinggi membuatnya awet di tempat lembap.'
  }
];

/* Label kegunaan dan anggaran */

const U = {
  semua: 'Semua',
  furniture: 'Furniture',
  konstruksi: 'Konstruksi',
  lantai: 'Lantai',
  kapal: 'Kapal',
  kerajinan: 'Kerajinan & musik',
  olahan: 'Kayu olahan'
};

const B = { 0: 'Bebas', 1: 'Murah', 2: 'Sedang' };

/* Rincian pemakaian: f = furniture, k = konstruksi, o = kegunaan lain */

const D = {
  Jati: {
    f: ['Meja makan', 'Kursi dan bangku', 'Lemari pakaian dan buffet', 'Tempat tidur', 'Kursi taman'],
    k: ['Kusen pintu dan jendela', 'Rumah joglo dan limasan', 'Lantai parket', 'Rangka atap rumah adat'],
    o: ['Dek kapal', 'Ukiran Jepara']
  },
  Ulin: {
    f: ['Meja dan bangku luar ruang'],
    k: ['Tiang rumah panggung', 'Dermaga dan jembatan', 'Sirap atap', 'Pondasi di tanah basah'],
    o: ['Lambung perahu', 'Tiang pancang']
  },
  Merbau: {
    f: ['Meja tamu', 'Rak besar'],
    k: ['Lantai kayu', 'Tangga', 'Decking teras', 'Kusen luar'],
    o: ['Panel dinding dalam']
  },
  Meranti: {
    f: ['Lemari dapur', 'Rangka sofa', 'Meja kerja sederhana'],
    k: ['Kusen pintu dan jendela', 'Rangka atap', 'Papan bekisting', 'Dinding papan'],
    o: ['Triplek dan blockboard']
  },
  Mahoni: {
    f: ['Kursi tamu', 'Lemari pakaian', 'Tempat tidur', 'Meja rias', 'Kursi goyang'],
    k: ['Panel interior', 'Daun pintu', 'Lis dan plafon'],
    o: ['Patung dan topeng', 'Bingkai foto']
  },
  Sengon: {
    f: ['Rak sederhana', 'Laci dalam lemari', 'Furniture murah dari papan sambung'],
    k: ['Papan bekisting', 'Perancah sementara', 'Partisi ringan'],
    o: ['Palet', 'Peti kemas dan kotak buah', 'Triplek']
  },
  Sonokeling: {
    f: ['Meja konsol', 'Kursi ukir', 'Lemari hias', 'Veneer furniture'],
    k: ['Pegangan tangga', 'Panel dekoratif'],
    o: ['Gitar akustik', 'Alat musik tradisional', 'Patung ukir']
  },
  Kamper: {
    f: ['Lemari penyimpan', 'Peti pakaian', 'Meja panjang'],
    k: ['Rangka rumah', 'Lantai', 'Papan dinding', 'Jembatan kecil'],
    o: ['Lambung kapal', 'Kapur barus dari getahnya']
  }
};

/* ---------- Pembantu ---------- */

const HN = ['', 'murah', 'sedang', 'tinggi'];
const RM = ['', 'I', 'II', 'III', 'IV', 'V'];

const st = { sel: 0, use: 'semua', bud: 0, cmp: [] };

const $ = id => document.getElementById(id);

const cls = r => (r[0] === r[1] ? RM[r[0]] : RM[r[0]] + '–' + RM[r[1]]);
const sc = r => 6 - (r[0] + r[1]) / 2;

const match = w =>
  (st.use === 'semua' || w.u.includes(st.use)) &&
  (!st.bud || w.h <= st.bud);

/* ---------- Filter ---------- */

function chips(box, obj, key) {
  Object.entries(obj).forEach(([k, v]) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = v;
    b.setAttribute('aria-pressed', String(String(st[key]) === k));
    b.dataset.k = k;

    b.onclick = () => {
      st[key] = key === 'bud' ? +k : k;
      [...box.querySelectorAll('.chip')].forEach(x =>
        x.setAttribute('aria-pressed', String(x === b))
      );
      draw();
    };

    box.appendChild(b);
  });
}

chips($('fUse'), U, 'use');
chips($('fBud'), B, 'bud');

/* ---------- Tampilan ---------- */

function bar(label, txt, pct) {
  return `<div class="row">
    <div><span>${label}</span><em>${txt}</em></div>
    <div class="bar"><i data-p="${pct}"></i></div>
  </div>`;
}

function draw() {
  const ok = W.filter(match);

  $('hasil').textContent = ok.length
    ? `${ok.length} kayu cocok: ${ok.map(w => w.n).join(', ')}.`
    : 'Tidak ada kayu yang cocok. Naikkan anggaran atau ganti kegunaan.';

  /* Rak papan */
  const rack = $('rack');
  rack.innerHTML = '';

  W.forEach((w, i) => {
    const b = document.createElement('button');
    b.className = 'plank' + (match(w) ? '' : ' off');
    b.style.setProperty('--c', w.c);
    b.style.setProperty('--d', w.d);
    b.style.backgroundImage =
      `linear-gradient(rgba(0, 0, 0, .05), rgba(0, 0, 0, .45)), url('${w.img}')`;
    b.setAttribute('aria-pressed', String(i === st.sel));
    b.innerHTML = `<span>${w.n}</span>`;
    b.onclick = () => {
      st.sel = i;
      draw();
    };
    rack.appendChild(b);
  });

  /* Panel detail */
  const w = W[st.sel];
  document.documentElement.style.setProperty('--w', w.c);
  const inCmp = st.cmp.includes(st.sel);

  const tags = w.u.map(u => `<i>${U[u]}</i>`).join('');

  const uses = [
    ['Cocok untuk furniture', 'f'],
    ['Cocok untuk konstruksi', 'k'],
    ['Kegunaan lain', 'o']
  ]
    .map(([title, key]) => {
      const items = D[w.n][key].map(x => `<li>${x}</li>`).join('');
      return `<div class="use"><b>${title}</b><ul>${items}</ul></div>`;
    })
    .join('');

  const photos = [
    ['furniture', 'furniture kayu ' + w.n],
    ['bangunan', 'bangunan kayu ' + w.n]
  ]
    .map(([text, q]) => {
      const href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);
      return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
    })
    .join(', ');

  $('panel').innerHTML = `
    <div>
      <h2>${w.n}</h2>
      <p class="lat">${w.l}</p>
      <p>${w.t}</p>
      <div class="tags">${tags}</div>
      <p class="meta">Sebaran: ${w.a}. Harga: ${HN[w.h]}.</p>
      ${uses}
      <p class="meta">Foto-foto sebagai referensi: ${photos}.</p>
      <button class="go" id="cb" aria-pressed="${inCmp}">${inCmp ? 'Hapus dari perbandingan' : 'Bandingkan'}</button>
    </div>
    <div>
      <img class="foto" src="${w.img}" alt="Foto kayu ${w.n}">
      ${bar('Kerapatan', w.den.toFixed(2) + ' g/cm³', Math.round((w.den / 1.1) * 100))}
      ${bar('Keawetan', `Kelas ${cls(w.aw)}`, sc(w.aw) * 20)}
      ${bar('Kekuatan', `Kelas ${cls(w.ku)}`, sc(w.ku) * 20)}
      ${bar('Harga relatif', HN[w.h], w.h * 33)}
    </div>`;

  $('cb').onclick = () => {
    if (inCmp) {
      st.cmp = st.cmp.filter(x => x !== st.sel);
    } else {
      st.cmp.push(st.sel);
      if (st.cmp.length > 2) st.cmp.shift();
    }
    draw();
  };

  drawCmp();

  /* Animasi bar: tunggu dua frame agar transisi jalan */
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      document.querySelectorAll('.bar i').forEach(i => {
        i.style.width = i.dataset.p + '%';
      })
    )
  );
}

/* ---------- Perbandingan ---------- */

function drawCmp() {
  const c = st.cmp;

  $('cmpHint').style.display = c.length === 2 ? 'none' : 'block';
  $('cmpHint').textContent =
    c.length === 1
      ? `${W[c[0]].n} sudah dipilih. Pilih satu kayu lagi.`
      : 'Pilih sebuah kayu, lalu tekan Bandingkan di panel detail. Ulangi untuk kayu kedua.';

  if (c.length < 2) {
    $('cmp').innerHTML = '';
    return;
  }

  const [a, b] = c.map(i => W[i]);

  const cell = (w, txt, p) =>
    `<td style="--w:${w.c}">${txt}<div class="bar"><i data-p="${p}"></i></div></td>`;

  const rows = [
    ['Kerapatan', w => cell(w, w.den.toFixed(2) + ' g/cm³', Math.round((w.den / 1.1) * 100))],
    ['Keawetan', w => cell(w, 'Kelas ' + cls(w.aw), sc(w.aw) * 20)],
    ['Kekuatan', w => cell(w, 'Kelas ' + cls(w.ku), sc(w.ku) * 20)],
    ['Harga', w => cell(w, HN[w.h], w.h * 33)],
    ['Kegunaan', w => `<td>${w.u.map(u => U[u]).join(', ')}</td>`]
  ];

  const body = rows
    .map(r => `<tr><th>${r[0]}</th>${r[1](a)}${r[1](b)}</tr>`)
    .join('');

  $('cmp').innerHTML = `<table>
    <thead><tr><th></th><th>${a.n}</th><th>${b.n}</th></tr></thead>
    <tbody>${body}</tbody>
  </table>`;
}

/* ---------- Mulai ---------- */

draw();

/* ---------- Header ---------- */

const root = document.documentElement;
const savedTheme = localStorage.getItem('kayu-theme');
if (savedTheme) {
  root.dataset.theme = savedTheme;
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  root.dataset.theme = 'dark';
}

const themeButton = $('theme-toggle');
if (themeButton) {
  themeButton.onclick = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('kayu-theme', next);
  };
}

const menuButton = document.querySelector('.menu-toggle');
const mainNav = $('main-nav');

if (menuButton && mainNav) {
  menuButton.onclick = () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Buka menu' : 'Tutup menu');
    mainNav.classList.toggle('open', !open);
  };

  mainNav.querySelectorAll('a').forEach(link => {
    link.onclick = () => {
      mainNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Buka menu');
    };
  });
}
