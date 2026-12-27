{
const B = window.BASE || '';
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tenue = id => TENUES.find(t => t.id === id);
gsap.registerPlugin(ScrollTrigger);

/* Mémoire du visiteur : favoris, panier, devise */
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem('jiheje-' + k)) ?? d } catch { return d } };
const garder = (k, v) => { try { localStorage.setItem('jiheje-' + k, JSON.stringify(v)) } catch {} };
let favoris = lire('favoris', []).filter(tenue), panier = lire('panier', []).filter(l => tenue(l.id)), devise = lire('devise', 'f');
const argent = f => devise === 'e'
  ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(f / EURO)
  : new Intl.NumberFormat('fr-FR').format(f).replace(/\s/g, '\u00a0') + '\u00a0F\u00a0CFA';

/* ---------- Cartes ---------- */
const COEUR = '<svg viewBox="0 0 24 24"><path d="M12 20.5C5 15.8 2.8 12.3 2.8 8.9A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 2.3c0 3.4-2.2 6.9-9.2 11.6Z"/></svg>';
const flou = i => `url(data:image/webp;base64,${FLOUS[i][2]})`;
/* Petite photo d'abord, grande photo seulement dans la fiche et les grandes cartes. Un aperçu flou tient la place pendant le chargement. */
const image = (t, grand) => { const [w, h] = FLOUS[t.id], src = !grand ? `${B}p/${t.id}.webp` : t.video ? `${B}vid/${t.id}.webp` : `${B}img/${t.id}.webp`;
  return `<img class="${t.video || t.cadre ? 'plein' : 'piece'}" src="${src}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async" data-flou style="background-image:${flou(t.id)}">` };
document.addEventListener('load', e => { const i = e.target; if (i.tagName === 'IMG' && 'flou' in i.dataset) i.style.backgroundImage = '' }, true);
/* Réseau instable : une image qui échoue est redemandée trois fois */
document.addEventListener('error', e => { const i = e.target; if (i.tagName !== 'IMG') return; const n = +(i.dataset.essai || 0); if (n < 3) { i.dataset.essai = n + 1; setTimeout(() => { let u = i.src.split('?')[0]; if (n && B && u.startsWith(B)) u = u.slice(B.length); i.src = u + '?r=' + (n + 1) }, 1200 * (n + 1)) } }, true);
const survol = matchMedia('(hover:hover)').matches, reseau = navigator.connection, lent = !!reseau && (reseau.saveData || /2g|3g/.test(reseau.effectiveType || ''));
const carte = (t, grande) => `<article class="carte${t.coupe ? ' coupe' : ''}${grande ? ' grande' : ''}" style="--f:${t.fond || '#eceae8'}">
  <button class="vue" type="button" data-tenue="${t.id}" aria-label="Voir : ${t.nom}">${image(t, grande)}</button>
  <button class="coeur" type="button" data-coeur="${t.id}" aria-pressed="${favoris.includes(t.id)}" aria-label="Garder en favori : ${t.nom}">${COEUR}</button>
  <div class="infos"><h3>${t.nom}</h3><p data-prix="${TARIF}">${argent(TARIF)}</p><button class="plus" type="button" data-plus="${t.id}" aria-label="Ajouter au panier : ${t.nom}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></article>`;

/* Défilé : une vidéo ne charge que si l'on s'arrête dessus, jamais sur un réseau lent */
const oeil = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
  clearTimeout(v.attente);
  if (isIntersecting && !calme && !lent) v.attente = setTimeout(() => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}) }, 450); else v.pause();
}), { threshold: .6 });
document.addEventListener('playing', e => e.target.classList.add('joue'), true);
const veiller = p => $$('video[data-src]', p).forEach(v => oeil.observe(v));

/* ---------- Podium : lettres taillées dans le tissu ---------- */
const podium = $('#accueil'), dame = $('#dame'); let actif = 0, occupe = false, minuteur;
{
  const place = (mot, x, y, k) => { const g = []; for (const l of mot) { g.push([l, x, y, k]); x += (LETTRES[l].w + 44) * k } return g };
  const dessin = (cl, w, h, ls) => `<svg class="${cl}" viewBox="0 0 ${w} ${h}"><defs>${['a', 'b'].map(n =>
    `<pattern id="${cl}-${n}" patternUnits="userSpaceOnUse" width="760" height="760"><rect width="760" height="760" fill="#b8295f"/><image href="${B}img/m${PODIUM[0].id}.webp" width="760" height="760"/></pattern>`).join('')}
    ${ls.map((_, i) => `<clipPath id="${cl}-c${i}"><rect class="volet" x="-5" y="0" width="700" height="700" transform="scale(1 0)"/></clipPath>`).join('')}</defs>
    ${ls.map(([l, x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="lettre"><path d="${LETTRES[l].d}" fill="url(#${cl}-a)"/><path d="${LETTRES[l].d}" fill="url(#${cl}-b)" clip-path="url(#${cl}-c${i})"/><path class="couture" d="${LETTRES[l].c}"/></g></g>`).join('')}</svg>`;
  $('#lettres').innerHTML = dessin('long', 2846, 700, place('JIHEJE', 0, 0, 1)) + dessin('haut', 1472, 1520, [...place('JIH', 0, 0, 1.107), ...place('EJE', 0, 820, 1)]);
}
$('#echantillons').innerHTML = PODIUM.map((p, i) => `<button type="button" aria-pressed="${!i}" data-pas="${i}" aria-label="${tenue(p.id).nom}"><img src="${B}p/t${p.id}.webp" alt=""><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22"/></svg></button>`).join('');
/* Les tenues à la une se préparent une par une, après la première */
const pretes = {}, preparer = n => pretes[n] ||= Promise.all(['L', 'm'].map(k => { const i = new Image(); i.src = k === 'L' ? `${B}vid/${PODIUM[n].id}.webp` : `${B}img/m${PODIUM[n].id}.webp`; return i.decode().catch(() => {}) })).then(() => { pretes[n].fini = true });
addEventListener('load', async () => { for (let n = 1; n < PODIUM.length; n++) { await new Promise(f => setTimeout(f, 700)); if (scrollY < innerHeight) await preparer(n) } });

const montrer = n => {
  n = (n + PODIUM.length) % PODIUM.length; if (n === actif || occupe) return;
  const sens = n > actif ? 1 : -1, p = PODIUM[n], t = tenue(p.id), avant = $('img', dame), apres = new Image();
  actif = n; occupe = true; apres.src = `${B}vid/${p.id}.webp`; apres.alt = t.nom + ', porté';
  $$('#echantillons button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  $$('[id$="-b"] image').forEach(i => i.setAttribute('href', `${B}img/m${p.id}.webp`));
  const fin = () => { $$('[id$="-a"] image').forEach(i => i.setAttribute('href', `${B}img/m${p.id}.webp`)); gsap.set('.volet', { attr: { transform: 'scale(1 0)' } }); avant.remove(); occupe = false };
  const lancer = () => {
    dame.append(apres); $('meta[name=theme-color]').content = p.fond;
    const ecrire = () => { $('#textePodium h2').textContent = t.nom; $('#textePodium .desc').textContent = t.d };
    if (calme) { podium.style.setProperty('--champ', p.fond); ecrire(); return fin() }
    const o = { v: 0 }, volets = $$('#lettres svg').map(s => $$('.volet', s)), l = dame.offsetWidth;
    gsap.timeline({ onComplete: fin })
      .to(podium, { '--champ': p.fond, duration: .9, ease: 'power2.inOut' }, 0)
      .to(o, { v: 1, duration: 1.15, ease: 'none', onUpdate() { volets.forEach(vs => vs.forEach((r, i) => { const e = gsap.parseEase('power3.inOut')(gsap.utils.clamp(0, 1, (o.v * 1.6 - i * .12))); r.setAttribute('transform', `scale(1 ${e})`) })) } }, 0)
      .to(avant, { x: -l * sens, duration: .95, ease: 'power3.inOut' }, .1)
      .fromTo(apres, { x: l * sens }, { x: 0, duration: .95, ease: 'power3.inOut' }, .1)
      .to('#textePodium', { y: 16, opacity: 0, duration: .25, onComplete: ecrire }, .1)
      .to('#textePodium', { y: 0, opacity: 1, duration: .5, ease: 'power3.out' }, .6)
      .to('#lettres .couture', { strokeDashoffset: '-=82', duration: 1.3, ease: 'power2.out' }, 0);
  };
  preparer(n).then(lancer);
};
const relancer = () => { clearInterval(minuteur); if (!calme) minuteur = setInterval(() => { if (scrollY < innerHeight * .5 && !document.hidden && !$('dialog[open]') && preparer((actif + 1) % PODIUM.length) && pretes[(actif + 1) % PODIUM.length].fini) montrer(actif + 1) }, 5200) };
$('#echantillons').onclick = e => { const b = e.target.closest('[data-pas]'); if (b) { montrer(+b.dataset.pas); clearInterval(minuteur) } };
$('#voirPodium').onclick = () => ouvrirTenue(PODIUM[actif].id);
{ let x0; podium.addEventListener('pointerdown', e => x0 = e.clientX); podium.addEventListener('pointerup', e => { const d = e.clientX - x0; if (Math.abs(d) > 50) { montrer(actif + (d < 0 ? 1 : -1)); clearInterval(minuteur) } }) }
podium.addEventListener('focusin', () => clearInterval(minuteur)); relancer();

/* ---------- Défilé ---------- */
const piste = $('#piste');
piste.innerHTML = TENUES.filter(t => t.video === 1).map(t => `<button class="passage" type="button" data-tenue="${t.id}"><span class="cadre">${image(t)}<video data-src="${B}vid/${t.id}.mp4" muted loop playsinline preload="none"></video></span><span class="nom"><span>${t.nom}</span><u>Voir</u></span></button>`).join('');
const pas = s => piste.scrollBy({ left: s * ($('.passage').offsetWidth + 26), behavior: calme ? 'auto' : 'smooth' });
$('#defPrec').onclick = () => pas(-1); $('#defSuiv').onclick = () => pas(1);
piste.onkeydown = e => { if (e.target === piste && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); pas(e.key === 'ArrowLeft' ? -1 : 1) } };
if (!calme) { // la tenue du centre avance, les autres reculent
  const cadres = $$('.passage'); let prevu;
  const ranger = () => { prevu = 0; const c = innerWidth / 2; cadres.forEach(p => { const r = p.getBoundingClientRect(), d = Math.min(1, Math.abs(r.left + r.width / 2 - c) / (innerWidth * .6)); p.firstElementChild.style.cssText = `scale:${1 - d * .13};opacity:${1 - d * .4};transform-origin:50% 100%` }) };
  const demander = () => prevu ||= requestAnimationFrame(ranger);
  piste.addEventListener('scroll', demander, { passive: true }); addEventListener('resize', demander); ranger();
}
{ const deux = $$('.passage')[2]; piste.scrollLeft = innerWidth > 760 ? deux.offsetLeft - innerWidth / 2 + deux.offsetWidth / 2 : 0 }

/* ---------- Boutique ---------- */
let type = '', teinte = '';
$('#types').innerHTML = `<button type="button" data-type="" aria-pressed="true">Tout voir</button>` + Object.entries(TYPES).map(([k, v]) => `<button type="button" data-type="${k}" aria-pressed="false">${v}</button>`).join('');
$('#teintes').innerHTML = Object.entries(COULEURS).map(([k, [n, i]]) => `<button type="button" data-teinte="${k}" aria-pressed="false"><span><img src="${B}p/${i}.webp" alt=""></span>${n}</button>`).join('');
const nbCol = () => innerWidth >= 1000 ? 4 : innerWidth >= 760 ? 3 : 2; let col = nbCol();
addEventListener('resize', () => { if (nbCol() !== col) { col = nbCol(); rayon() } });
const rayon = () => {
  const l = TENUES.filter(t => (!type || t.type === type) && (!teinte || t.c.includes(teinte)));
const h = Array(col).fill(0), c = h.map(() => '');
  l.forEach(t => { const i = h.indexOf(Math.min(...h)), [w, hh] = FLOUS[t.id]; c[i] += carte(t); h[i] += hh / w + .4 });
  $('#grille').innerHTML = c.map(x => `<div>${x}</div>`).join('');
  $('#compte').textContent = l.length > 1 ? `${l.length} tenues, choisies par coupe ou par tissu.` : l.length ? 'Une tenue correspond.' : '';
  $('#vide').hidden = l.length > 0;
  $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === type));
  $$('[data-teinte]').forEach(b => b.setAttribute('aria-pressed', b.dataset.teinte === teinte));
  veiller($('#grille')); ScrollTrigger.refresh();
};
const animer = () => { if (!calme) gsap.from('#grille .carte', { y: 40, opacity: 0, duration: .6, stagger: { amount: .35 }, ease: 'power3.out', clearProps: 'all' }) };
$('#types').onclick = e => { const b = e.target.closest('button'); if (b) { type = b.dataset.type; if (!type) teinte = ''; rayon(); animer() } };
$('#teintes').onclick = e => { const b = e.target.closest('button'); if (b) { teinte = teinte === b.dataset.teinte ? '' : b.dataset.teinte; rayon(); animer() } };
$('#toutVoir').onclick = () => { type = teinte = ''; rayon(); animer() };
$('#grille').addEventListener('pointerover', e => { const v = e.target.closest('.vue'); if (!v || v.contains(e.relatedTarget)) return; const r = v.getBoundingClientRect(); v.style.setProperty('--x', e.clientX - r.left + 'px'); v.style.setProperty('--y', e.clientY - r.top + 'px'); if (survol && !lent && e.pointerType === 'mouse') { const t = tenue(v.dataset.tenue); if (!v.dataset.riche) { v.dataset.riche = 1; if (t.video) v.insertAdjacentHTML('beforeend', `<video src="${B}vid/${t.id}.mp4" muted loop playsinline></video>`); else if (!t.cadre) v.insertAdjacentHTML('afterbegin', `<img class="matiere" src="${B}img/t${t.id}.webp" alt="">`) } if (!calme) $('video', v)?.play().catch(() => {}) } });
$('#grille').addEventListener('pointerout', e => { const v = e.target.closest('.vue'); if (v && !v.contains(e.relatedTarget)) $('video', v)?.pause() });

/* ---------- Moments ---------- */
$('#choix').innerHTML = MOMENTS.map((m, i) => `<button type="button" role="tab" id="m-${m.id}" aria-controls="reponse" aria-selected="${!i}" data-moment="${m.id}">${m.t}</button>`).join('');
const moment = id => { const m = MOMENTS.find(x => x.id === id); $$('[data-moment]').forEach(b => b.setAttribute('aria-selected', b.dataset.moment === id)); $('#reponse').setAttribute('aria-labelledby', 'm-' + id); $('#reponse').innerHTML = `<p>${m.d}</p><div class="rail">${TENUES.filter(t => t.o.includes(id)).map(t => carte(t)).join('')}</div>`; veiller($('#reponse')) };
$('#choix').onclick = e => { const b = e.target.closest('button'); if (!b) return; moment(b.dataset.moment); if (!calme) gsap.from('#reponse .carte', { x: 60, opacity: 0, duration: .55, stagger: .05, ease: 'power3.out', clearProps: 'all' }) };

/* ---------- Fiche, favoris, panier ---------- */
let retour = '';
const ouvrirTenue = id => {
  const t = tenue(id), f = $('#fiche'), autres = TENUES.filter(x => x.id !== id && x.o.some(o => t.o.includes(o))).slice(0, 6);
  $('#ficheCorps').innerHTML = `<div class="duo"><div class="scene${t.coupe ? ' coupe' : ''}" style="--f:${t.fond || '#eceae8'}">${t.video ? `<video src="${B}vid/${id}.mp4" poster="${B}p/${id}.webp" muted loop playsinline ${calme ? 'controls' : 'autoplay'}></video>` : image(t, 1)}</div>
    <div><div class="corps"><h2 id="ficheNom">${t.nom}</h2><strong class="tarif" data-prix="${TARIF}">${argent(TARIF)}</strong><p>${t.d}</p>
    <label for="taille">Votre taille habituelle</label><select id="taille"><option value="à conseiller">Je ne sais pas, conseillez-moi</option>${[36, 38, 40, 42, 44, 46, 48].map(n => `<option>${n}</option>`).join('')}</select>
    <button class="bouton large" type="button" data-ajoute="${id}">Ajouter au panier</button>
    <button class="lien" type="button" data-coeur="${id}" data-texte aria-pressed="${favoris.includes(id)}">${favoris.includes(id) ? 'Retirer de mes favoris' : 'Garder en favori'}</button>
    <p class="note">Nous confirmons la taille et la disponibilité avec vous avant la livraison, en Côte d'Ivoire ou à l'international. Référence ${t.ref}.</p></div>
    <div class="aussi"><h3>Pour le même moment</h3><div class="rail">${autres.map(x => carte(x)).join('')}</div></div></div></div>`;
  $$('dialog[open]').forEach(d => d !== f && d.close());
  if (!f.open) { retour = location.hash; f.showModal() } f.scrollTop = 0; try { history.replaceState(null, '', '#tenue-' + id) } catch {}
};
const vignette = t => `<span class="vignette" style="--f:${t.fond || '#eceae8'}">${image(t)}</span>`;
const maj = () => {
  garder('favoris', favoris); garder('panier', panier); garder('devise', devise);
  const n = panier.reduce((s, l) => s + l.q, 0);
  $$('[data-nb=favoris]').forEach(b => b.textContent = favoris.length || ''); $$('[data-nb=panier]').forEach(b => b.textContent = n || '');
  $$('[data-prix]').forEach(p => p.textContent = argent(+p.dataset.prix)); $('#tarifPodium').textContent = argent(TARIF);
  $$('[data-dev]').forEach(s => s.classList.toggle('on', s.dataset.dev === devise));
  $$('[data-coeur]').forEach(b => { const o = favoris.includes(b.dataset.coeur); b.setAttribute('aria-pressed', o); if ('texte' in b.dataset) b.textContent = o ? 'Retirer de mes favoris' : 'Garder en favori' });
  $('#favCorps').innerHTML = favoris.length ? favoris.map(tenue).map(t => `<div class="ligne">${vignette(t)}<div><h3>${t.nom}</h3><p>${argent(TARIF)}</p><div class="qte"><button class="lien" type="button" data-tenue="${t.id}">Voir</button><button class="retire" type="button" data-coeur="${t.id}" data-garde aria-label="Retirer ${t.nom}">Retirer</button></div></div></div>`).join('').replace(/data-garde[^>]*>[^<]*/g, 'aria-label="Retirer des favoris">Retirer') : '<p>Touchez le cœur d\'une tenue pour la retrouver ici.</p>';
  $('#panCorps').innerHTML = panier.length ? panier.map((l, i) => { const t = tenue(l.id); return `<div class="ligne">${vignette(t)}<div><h3>${t.nom}</h3><p>Taille ${l.t}</p><p><b>${argent(TARIF * l.q)}</b></p><div class="qte"><button type="button" data-moins="${i}" aria-label="Une de moins">−</button><b>${l.q}</b><button type="button" data-enplus="${i}" aria-label="Une de plus">+</button><button class="retire" type="button" data-retire="${i}">Retirer</button></div></div></div>` }).join('') : '<p>Votre panier est vide. Choisissez une tenue dans la boutique.</p>';
  $('#commande').hidden = !panier.length; $('#total').textContent = argent(TARIF * n); lienCommande();
};
const lienCommande = () => {
  const nom = $('#cNom').value.trim(), ville = $('#cVille').value.trim(), n = panier.reduce((s, l) => s + l.q, 0);
  const m = ['Bonjour Jiheje Style, je souhaite commander :', '', ...panier.map((l, i) => `${i + 1}. ${tenue(l.id).nom} (${tenue(l.id).ref}), taille ${l.t}, quantité ${l.q} : ${argent(TARIF * l.q)}`), '', `Total hors livraison : ${argent(TARIF * n)}`, `Nom : ${nom}`, `Livraison : ${ville}`].join('\n').replace(/\u00a0|\u202f/g, ' ');
  $('#envoyer').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
};
$('#cNom').value = lire('nom', ''); $('#cVille').value = lire('ville', '');
$('#commande').oninput = () => { garder('nom', $('#cNom').value); garder('ville', $('#cVille').value); $('#erreur').textContent = ''; lienCommande() };
$('#commande').onsubmit = e => { e.preventDefault(); $('#envoyer').click() };
$('#envoyer').onclick = e => { const v = [$('#cNom'), $('#cVille')].find(i => !i.value.trim()); if (v) { e.preventDefault(); $('#erreur').textContent = v.id === 'cNom' ? 'Indiquez votre nom pour préparer la commande.' : 'Indiquez la ville et le pays de livraison.'; v.focus() } };
let chrono; const dire = m => { const a = $('#annonce'); ($('dialog[open]') || document.body).append(a); a.textContent = m; requestAnimationFrame(() => a.classList.add('vu')); clearTimeout(chrono); chrono = setTimeout(() => a.classList.remove('vu'), 2200) };
const ajouter = (id, taille) => { const l = panier.find(x => x.id === id && x.t === taille); l ? l.q++ : panier.push({ id, t: taille, q: 1 }); maj() };

document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-ferme]'); if (e.target.tagName === 'DIALOG') { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left) return e.target.close() } if (!b) return; const d = b.dataset;
  if (d.coeur) { const o = favoris.includes(d.coeur); favoris = o ? favoris.filter(x => x !== d.coeur) : [...favoris, d.coeur]; maj(); dire(o ? 'Retirée de vos favoris' : 'Gardée dans vos favoris'); if (!o && !calme && $('svg', b)) gsap.fromTo($('svg', b), { scale: .5 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' }) }
  else if (d.tenue) ouvrirTenue(d.tenue);
  else if (d.plus) { ajouter(d.plus, 'à conseiller'); dire('Ajoutée au panier') }
  else if (d.ajoute) { ajouter(d.ajoute, $('#taille').value); $('#fiche').close(); $('#panier').showModal() }
  else if (d.ouvre) { $$('dialog[open]').forEach(x => x.close()); $('#' + d.ouvre).showModal() }
  else if ('ferme' in d) b.closest('dialog').close();
  else if (d.moins) { const l = panier[d.moins]; --l.q || panier.splice(d.moins, 1); maj() }
  else if (d.enplus) { panier[d.enplus].q++; maj() }
  else if (d.retire) { panier.splice(d.retire, 1); maj() }
  else if (b.classList.contains('loupe')) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  else if (b.id === 'devise') { devise = devise === 'f' ? 'e' : 'f'; maj() }
});
$('#fiche').addEventListener('close', () => { $('#ficheCorps').innerHTML = ''; try { history.replaceState(null, '', retour || location.pathname + location.search) } catch {} });

/* ---------- Mouvements au défilement ---------- */
const coudre = svg => { // le fil d'or se coud point par point derrière l'aiguille
  const p = $('path', svg), L = p.getTotalLength(), k = 1440 / L; let ds = '', s = 0; while (s < L) { ds += '15 11 '; s += 26 }
  const ns = 'http://www.w3.org/2000/svg', m = document.createElementNS(ns, 'g');
  const id = 'f' + Math.random().toString(36).slice(2, 7), clip = document.createElementNS(ns, 'clipPath'), r = document.createElementNS(ns, 'rect');
  clip.id = id; r.setAttribute('x', -60); r.setAttribute('y', -80); r.setAttribute('height', 360); r.setAttribute('width', 1600); clip.append(r); svg.prepend(clip);
  p.style.strokeDasharray = '16 12'; if (calme) return; p.setAttribute('clip-path', `url(#${id})`);
  const a = document.createElement('i'); a.innerHTML = '<svg viewBox="0 0 110 14" width="110" height="14"><path d="M108 7 20 2C8 1 2 4 2 7s6 6 18 5L108 7ZM10 7h16" fill="#b9862b" stroke="#fff" stroke-width="1.6"/></svg>'; a.style.cssText = 'position:absolute;left:0;top:0;width:110px;height:14px;pointer-events:none;will-change:transform';
  const boite = document.createElement('div'); boite.style.cssText = 'position:relative;overflow:visible'; svg.replaceWith(boite); boite.append(svg, a);
  ScrollTrigger.create({ trigger: boite, start: 'top 95%', end: 'top 25%', scrub: .6, animation: gsap.to({ v: 0 }, { v: 1, ease: 'none', onUpdate() {
    const t = this.targets()[0].v * L, q = p.getPointAtLength(t), q2 = p.getPointAtLength(Math.min(L, t + 6)), W = boite.offsetWidth, H = boite.offsetHeight, x = q.x / 1440 * W, y = q.y / 180 * H, an = Math.atan2((q2.y - q.y) / 180 * H, (q2.x - q.x) / 1440 * W || 1);
    r.setAttribute('width', q.x + 60); a.style.transform = `translate(${x}px,${y - 7}px) rotate(${an}rad)`; a.style.transformOrigin = '0 50%' } }) });
};
$$('.fil').forEach(coudre);
if (!calme) {
  gsap.fromTo('.rouleau', { clipPath: 'inset(38% 0% 38% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '#tissu', start: 'top 75%', end: 'top top', scrub: true } });
  gsap.fromTo('.rouleau img', { scale: 1.6 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#tissu', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.timeline({ scrollTrigger: { trigger: '#tissu', start: 'top top', end: '+=70%', pin: true, scrub: true } }).from('.mots p', { yPercent: 40, opacity: 0, ease: 'power2.out' }).from('.mots .bouton', { y: 40, opacity: 0 }, '-=.15').to({}, { duration: .5 });
  gsap.to('#lettres', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: podium, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.from('.lettre', { y: 260, opacity: 0, duration: 1.1, stagger: .06, ease: 'power4.out' });
  gsap.from('#dame', { y: 140, opacity: 0, duration: 1.2, delay: .25, ease: 'power3.out' });
  gsap.from('.commander li', { y: 60, opacity: 0, stagger: .12, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.commander ol', start: 'top 82%' } });
}
{ const t = $('#tete'); let y0 = 0; addEventListener('scroll', () => { const y = scrollY; t.classList.toggle('pose', y > 8); t.classList.toggle('range', y > y0 && y > innerHeight); y0 = y }, { passive: true }) }

rayon(); moment('bureau'); veiller(piste); maj();
const lien = () => { const m = location.hash.match(/^#tenue-(\w+)$/); if (m && tenue(m[1])) ouvrirTenue(m[1]) }; addEventListener('hashchange', lien); lien();
addEventListener('load', () => ScrollTrigger.refresh());
}
