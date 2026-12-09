document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const original = button.textContent;
      button.textContent = 'کپی شد!';
      setTimeout(() => button.textContent = original, 1400);
    } catch (error) {
      button.textContent = 'کپی نشد';
    }
  });
});

// Province search (Dari, Pashto, English)
(() => {
  const input = document.getElementById('province-search');
  const list = document.getElementById('search-results');
  const status = document.getElementById('search-status');
  if (!input || !list || !status) return;

  const toLatinDigits = (s) => s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  // Normalise so small spelling differences still match:
  // trim, lower-case, unify Arabic/Persian/Pashto letter variants, drop diacritics, ZWNJ and punctuation.
  const normalize = (value) =>
    toLatinDigits(String(value || ''))
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '')
      .replace(/[يىېۍئ]/g, 'ی')
      .replace(/[كګگ]/g, 'ک')
      .replace(/[ةۀ]/g, 'ه')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ؤ/g, 'و')
      .replace(/[\u200c\u200d\u0640]/g, '')
      .replace(/[-_'’.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  let provinces = [];
  const fail = () => { status.textContent = 'بارگذاری داده‌ها ممکن نشد. لطفاً صفحه را دوباره باز کنید.'; };

  fetch('data/provinces.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      provinces = data.map((p) => ({
        p,
        keys: [p.name.fa, p.name.ps, p.name.en].map(normalize),
      }));
      if (input.value) render();
    })
    .catch(fail);

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  function render() {
    const q = normalize(input.value);
    list.replaceChildren();
    if (!q) { status.textContent = ''; return; }
    if (!provinces.length) return;

    const scored = [];
    for (const { p, keys } of provinces) {
      let best = Infinity;
      for (const k of keys) {
        if (k === q) best = Math.min(best, 0);
        else if (k.startsWith(q)) best = Math.min(best, 1);
        else if (k.split(' ').some((w) => w.startsWith(q))) best = Math.min(best, 2);
        else if (k.includes(q)) best = Math.min(best, 3);
      }
      if (best !== Infinity) scored.push([best, p]);
    }
    scored.sort((a, b) => a[0] - b[0] || a[1].id - b[1].id);

    if (!scored.length) {
      const li = el('li', 'search-empty', `ولایتی با نام «${input.value.trim()}» پیدا نشد. املای دیگری را امتحان کنید.`);
      list.append(li);
      status.textContent = 'نتیجه‌ای پیدا نشد.';
      return;
    }

    status.textContent = `${scored.length.toLocaleString('fa-AF')} ولایت پیدا شد.`;
    for (const [, p] of scored) {
      const li = el('li');
      const names = el('div', 'names', p.name.fa);
      if (p.name.ps && p.name.ps !== p.name.fa) names.append(el('span', null, ` · ${p.name.ps}`));
      names.append(el('span', null, ' · '), el('span', 'en', p.name.en));
      const meta = el('div', 'meta', `مرکز: ${p.capital.fa} · ${p.region.fa}`);
      li.append(names, meta, el('code', null, p.iso_3166_2));
      list.append(li);
    }
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { input.value = ''; render(); }
  });
})();
