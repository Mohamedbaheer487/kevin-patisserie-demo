/* KEVIN - cake designer: tiers, shape, size by guests, flavour, cream colour, toppings and a message; the cake is drawn live, then ordered into the kitchen dashboard. */
window.FEATURE = (() => {
 const FL = [{ id: 'choc', c: '#5a3222', ar: 'شوكولاتة', en: 'Chocolate' }, { id: 'van', c: '#f3e3c3', ar: 'فانيليا', en: 'Vanilla' }, { id: 'mango', c: '#f5b335', ar: 'مانجو', en: 'Mango' }, { id: 'red', c: '#a3243b', ar: 'ريد فيلفت', en: 'Red velvet' }, { id: 'half', c: 'half', ar: 'نص ونص', en: 'Half & half' }];
 const CR = [{ id: 'white', c: '#fbf7f2' }, { id: 'blush', c: '#f6cfd6' }, { id: 'mint', c: '#cfe9dc' }, { id: 'sky', c: '#cfe1f5' }, { id: 'lilac', c: '#e2d3f2' }, { id: 'choc', c: '#6b3f2a' }];
 const TOP = [{ id: 'fruit', ar: 'فواكه', en: 'Fresh fruit' }, { id: 'drip', ar: 'شوكولاتة سايحة', en: 'Chocolate drip' }, { id: 'roses', ar: 'ورد كريمة', en: 'Cream roses' }, { id: 'candles', ar: 'شموع', en: 'Candles' }, { id: 'gold', ar: 'ذهبي', en: 'Gold touches' }];
 const GU = [8, 15, 25, 40, 80];
 const st = { tiers: 1, shape: 'round', guests: 15, flavor: 'mango', cream: 'blush', top: new Set(['fruit', 'candles']), msg: 'Happy Birthday', day: 2, how: 'pickup' };
 const L = {
  ar: { kick: 'صمّم تورتتك', title: 'شكّل تورتتك، <em>وشوفها قبل ما تطلبها.</em>', sub: 'اختار الأدوار والنكهة واللون والتزيين واكتب الكلام. الطلب بيوصل المطبخ على طول ونأكدلك على واتساب.', tiers: 'الأدوار', shape: 'الشكل', round: 'مدورة', square: 'مربعة', heart: 'قلب', guests: 'كام فرد؟', flavor: 'النكهة', cream: 'لون الكريمة', top: 'التزيين', msg: 'الكتابة على التورتة', when: 'إمتى؟', days: ['بعد يومين', 'بعد 3 أيام', 'بعد 4 أيام', 'بعد أسبوع'], how: ['استلام من المحل', 'توصيل'], name: 'الاسم', phone: 'واتساب', send: 'اطلب التورتة دي', need: 'اكتب اسمك ورقمك', ok: 'وصل طلبك! رقم الطلب', wa: 'ابعته على واتساب', ppl: 'فرد', note: 'شكل توضيحي، والشيف بيظبط التفاصيل معاك.' },
  en: { kick: 'Design a cake', title: 'Shape your cake, <em>see it before you order.</em>', sub: 'Pick tiers, flavour, colour and toppings and write your message. The order goes straight to the kitchen and we confirm on WhatsApp.', tiers: 'Tiers', shape: 'Shape', round: 'Round', square: 'Square', heart: 'Heart', guests: 'How many guests?', flavor: 'Flavour', cream: 'Cream colour', top: 'Toppings', msg: 'Message on the cake', when: 'When?', days: ['In 2 days', 'In 3 days', 'In 4 days', 'In a week'], how: ['Pick up in Heliopolis', 'Delivery'], name: 'Name', phone: 'WhatsApp', send: 'Order this cake', need: 'Add your name and number', ok: 'Order received! Order no.', wa: 'Send on WhatsApp', ppl: 'guests', note: 'An illustration; the chef finalises the details with you.' }
 };
 const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
 function cake() {
  const cr = CR.find(c => c.id === st.cream).c, fl = FL.find(f => f.id === st.flavor), dark = st.cream === 'choc';
  const T = st.tiers, base = 210, W = [base, base * .74, base * .52].slice(0, T), H = [74, 62, 54];
  let y = 300, out = '<ellipse cx="160" cy="306" rx="150" ry="16" fill="#e8d9cc"/><ellipse cx="160" cy="302" rx="138" ry="12" fill="#fff" stroke="#e3d3c4"/>';
  const tops = [];
  W.forEach((w, i) => {
   const h = H[i], x = 160 - w / 2, top = y - h, rx = st.shape === 'round' ? w / 2 : w / 2, ry = st.shape === 'round' ? 14 : 6;
   const layer = fl.c === 'half' ? `<rect x="${x}" y="${top + h * .45}" width="${w / 2}" height="7" fill="#5a3222"/><rect x="${160}" y="${top + h * .45}" width="${w / 2}" height="7" fill="#f5b335"/>` : `<rect x="${x}" y="${top + h * .45}" width="${w}" height="7" fill="${fl.c}" opacity=".85"/>`;
   if (st.shape === 'heart' && i === T - 1) {
    out += `<path d="M160 ${top + h} C ${160 - w * .7} ${top + h * .2}, ${160 - w * .45} ${top - h * .8}, 160 ${top - h * .1} C ${160 + w * .45} ${top - h * .8}, ${160 + w * .7} ${top + h * .2}, 160 ${top + h}Z" fill="${cr}" stroke="rgba(0,0,0,.08)"/>`;
   } else {
    out += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${st.shape === 'round' ? 6 : 2}" fill="${cr}" stroke="rgba(0,0,0,.07)"/>${layer}<ellipse cx="160" cy="${top}" rx="${rx}" ry="${ry}" fill="${cr}" stroke="rgba(0,0,0,.06)"/>`;
    if (st.top.has('drip')) { let d = `M${x} ${top}`; for (let k = 0; k <= 10; k++) { const px = x + w * k / 10; d += ` L${px} ${top + (k % 2 ? 16 + (k * 7 % 11) : 6)}`; } out += `<path d="${d} L${x + w} ${top} Z" fill="#4a2618"/><ellipse cx="160" cy="${top}" rx="${rx}" ry="${ry}" fill="#4a2618"/>`; }
    if (st.top.has('gold')) out += `<rect x="${x}" y="${top + h - 8}" width="${w}" height="5" fill="#d4a944"/>`;
    for (let k = 0; k < Math.round(w / 22); k++) out += `<circle cx="${x + 11 + k * 22}" cy="${top + h - 2}" r="6" fill="${dark ? '#8a5a42' : '#fff'}" opacity=".9"/>`;
   }
   tops.push({ y: top, w }); y = top;
  });
  const t = tops[tops.length - 1];
  if (st.top.has('fruit')) [-40, -14, 12, 36].forEach((dx, k) => { if (Math.abs(dx) < t.w / 2 - 8) out += `<circle cx="${160 + dx}" cy="${t.y - 6}" r="8" fill="${['#d7263d', '#5b2a86', '#f5b335', '#d7263d'][k]}"/><path d="M${160 + dx} ${t.y - 14} l3 -5" stroke="#3a7d44" stroke-width="2"/>`; });
  if (st.top.has('roses')) [-30, 0, 30].forEach(dx => { if (Math.abs(dx) < t.w / 2 - 10) out += `<circle cx="${160 + dx}" cy="${t.y - 8}" r="10" fill="#e98aa4"/><circle cx="${160 + dx}" cy="${t.y - 8}" r="5" fill="none" stroke="#fff" stroke-width="2"/>`; });
  if (st.top.has('candles')) [-24, -8, 8, 24].forEach(dx => { out += `<rect x="${160 + dx - 2}" y="${t.y - 40}" width="4" height="28" rx="1" fill="#6fb6e8"/><path d="M${160 + dx} ${t.y - 52} q5 6 0 11 q-5 -5 0 -11" fill="#ffb627"/>`; });
  const m = esc(st.msg).slice(0, 26);
  if (m) out += `<text x="160" y="${tops[0].y + H[0] * .78}" text-anchor="middle" font-family="Fraunces, serif" font-style="italic" font-size="${m.length > 16 ? 13 : 16}" fill="${dark ? '#f6e3c8' : '#7a3b2e'}">${m}</text>`;
  return `<svg viewBox="0 0 320 330" role="img" aria-label="cake preview">${out}</svg>`;
 }
 function draw(ctx) { ctx.$('#ckArt').innerHTML = cake(); ctx.$('#ckG').textContent = st.guests + ' ' + L[ctx.lang].ppl; }
 return {
  render(ctx) {
   const l = L[ctx.lang], seg = (k, arr, lab) => `<div class="ck-seg">${arr.map(([v, t]) => `<button type="button" data-${k}="${v}" class="${String(st[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
   return `<div class="feat ck-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="ck"><div class="ck-stage"><div class="ck-art" id="ckArt"></div><p class="ck-g" id="ckG"></p><p class="mut ck-note">${l.note}</p></div>
   <div class="ck-ctl">
    <div class="ck-two"><div><p class="ck-l">${l.tiers}</p>${seg('tiers', [[1, '1'], [2, '2'], [3, '3']])}</div><div><p class="ck-l">${l.shape}</p>${seg('shape', [['round', l.round], ['square', l.square], ['heart', l.heart]])}</div></div>
    <p class="ck-l">${l.guests}</p>${seg('guests', GU.map(g => [g, g]))}
    <p class="ck-l">${l.flavor}</p><div class="ck-fl">${FL.map(f => `<button type="button" data-flavor="${f.id}" class="${f.id === st.flavor ? 'on' : ''}"><i style="background:${f.c === 'half' ? 'linear-gradient(90deg,#5a3222 50%,#f5b335 50%)' : f.c}"></i>${ctx.nm(f)}</button>`).join('')}</div>
    <p class="ck-l">${l.cream}</p><div class="ck-cr">${CR.map(c => `<button type="button" data-cream="${c.id}" class="${c.id === st.cream ? 'on' : ''}" style="background:${c.c}" aria-label="${c.id}"></button>`).join('')}</div>
    <p class="ck-l">${l.top}</p><div class="ck-top">${TOP.map(t => `<button type="button" data-top="${t.id}" class="${st.top.has(t.id) ? 'on' : ''}">${ctx.nm(t)}</button>`).join('')}</div>
    <label><span>${l.msg}</span><input id="ckMsg" maxlength="26" value="${esc(st.msg)}"></label>
    <div class="ck-two"><label><span>${l.when}</span><select id="ckDay">${l.days.map((d, i) => `<option value="${[2, 3, 4, 7][i]}">${d}</option>`).join('')}</select></label><label><span>&nbsp;</span><select id="ckHow">${l.how.map((h, i) => `<option value="${i ? 'deliver' : 'pickup'}">${h}</option>`).join('')}</select></label></div>
    <div class="ck-two"><label><span>${l.name}</span><input id="ckName" autocomplete="name"></label><label><span>${l.phone}</span><input id="ckPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="ckSend">${l.send}</button><p class="err" id="ckErr" hidden>${l.need}</p><div class="ck-ok" id="ckOk" hidden></div>
   </div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ['tiers', 'shape', 'guests', 'flavor', 'cream'].forEach(k => ctx.$$(`[data-${k}]`).forEach(b => b.onclick = () => { const v = b.getAttribute('data-' + k); st[k] = isNaN(+v) ? v : +v; if (k === 'guests') st.tiers = st.guests >= 80 ? 3 : st.guests >= 40 ? Math.max(st.tiers, 2) : st.tiers; ctx.$$(`[data-${k}]`).forEach(x => x.classList.toggle('on', x === b)); ctx.$$('[data-tiers]').forEach(x => x.classList.toggle('on', +x.dataset.tiers === st.tiers)); draw(ctx); }));
   ctx.$$('[data-top]').forEach(b => b.onclick = () => { const k = b.dataset.top; st.top.has(k) ? st.top.delete(k) : st.top.add(k); b.classList.toggle('on'); draw(ctx); });
   $('#ckMsg').oninput = e => { st.msg = e.target.value; draw(ctx); };
   $('#ckSend').onclick = () => {
    const l = L[ctx.lang], n = $('#ckName').value.trim(), ph = $('#ckPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#ckErr').hidden = false; return; }
    $('#ckErr').hidden = true;
    const fl = FL.find(f => f.id === st.flavor).en, tops = TOP.filter(t => st.top.has(t.id)).map(t => t.en).join(', ');
    const design = `${st.tiers} tier(s), ${st.shape}, ${st.cream} cream, ${tops || 'no toppings'}. Message: "${st.msg}"`;
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.tiers > 1 && st.guests >= 40 ? 'wedding' : 'custom'], date: ctx.DB.off(+$('#ckDay').value), how: $('#ckHow').value, guests: st.guests, flavor: fl, design, status: 'new', source: 'website' });
    $('#ckOk').hidden = false; $('#ckOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`KEVIN cake order ${it.id}\n${design}\nFlavour: ${fl}, ${st.guests} guests\n${it.date} · ${it.how}\n${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
