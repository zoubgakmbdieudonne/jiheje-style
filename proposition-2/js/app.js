{
const B = '';
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tenue = id => TENUES.find(t => t.id === id);

/* Mémoire du visiteur : favoris, panier, devise */
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem('jiheje-' + k)) ?? d } catch { return d } };
const garder = (k, v) => { try { localStorage.setItem('jiheje-' + k, JSON.stringify(v)) } catch {} };
let favoris = lire('favoris', []).filter(tenue), panier = lire('panier', []).filter(l => tenue(l.id)), devise = lire('devise', 'f');
const argent = f => devise === 'e'
  ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(f / EURO)
  : new Intl.NumberFormat('fr-FR').format(f).replace(/\s/g, '\u00a0') + '\u00a0F\u00a0CFA';

const COEUR = '<svg viewBox="0 0 24 24"><path d="M12 20.5C5 15.8 2.8 12.3 2.8 8.9A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 2.3c0 3.4-2.2 6.9-9.2 11.6Z"/></svg>';

/* Chaque photo garde ses vraies proportions : rien n'est recadré */
const image = (t, grand) => { const [w, h] = DIM[t.id]; return `<img src="${grand ? 'g' : 's'}/${t.id}.webp" width="${w}" height="${h}" alt="${t.nom}" loading="${grand ? 'eager' : 'lazy'}" decoding="async" style="background:url(${grand ? `s/${t.id}.webp` : `data:image/webp;base64,${FLOU[t.id]}`}) 0/100% 100%">` };
const carte = t => `<article class="carte"><button class="vue" type="button" data-tenue="${t.id}" aria-label="Voir : ${t.nom}">${image(t)}</button>
  <button class="coeur" type="button" data-coeur="${t.id}" aria-pressed="${favoris.includes(t.id)}" aria-label="Garder en favori : ${t.nom}">${COEUR}</button>
  <h3>${t.nom}</h3><p data-prix="${TARIF}">${argent(TARIF)}</p><button class="plus" type="button" data-plus="${t.id}">Ajouter au panier</button></article>`;

/* Boutique : colonnes équilibrées, photos entières */
let type = '', moment = '', teinte = '', nombre = 16;
const puces = (el, l, cle, tout) => $(el).innerHTML = (tout ? `<button type="button" data-${cle}="">${tout}</button>` : '') + l.map(([k, n]) => `<button type="button" data-${cle}="${k}">${n}</button>`).join('');
puces('#types', Object.entries(TYPES), 'type', 'Toutes');
puces('#moments', MOMENTS, 'moment');
$('#teintes').innerHTML = Object.entries(COULEURS).map(([k, [n, c]]) => `<button type="button" data-teinte="${k}" aria-label="${n}" title="${n}"><i style="background:${c}"></i></button>`).join('');
const nbCol = () => innerWidth >= 1100 ? 4 : innerWidth >= 700 ? 3 : 2; let col = nbCol();
const rayon = () => {
  const l = TENUES.filter(t => (!type || t.type === type) && (!moment || t.o.includes(moment)) && (!teinte || t.c.includes(teinte))), vus = l.slice(0, nombre), h = Array(col).fill(0), c = h.map(() => '');
  vus.forEach(t => { const i = h.indexOf(Math.min(...h)), [w, hh] = DIM[t.id]; c[i] += carte(t); h[i] += hh / w + .42 });
  $('#grille').innerHTML = c.map(x => `<div>${x}</div>`).join('');
  $('#compte').textContent = l.length > 1 ? `${l.length} tenues` : l.length ? '1 tenue' : '';
  $('#suite').hidden = l.length <= nombre; $('#vide').hidden = l.length > 0;
  for (const [k, v] of [['type', type], ['moment', moment], ['teinte', teinte]]) $$(`#filtres [data-${k}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === v));
};
$('#filtres').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; nombre = 16;
  if ('type' in d) { type = d.type; if (!type) moment = teinte = '' } if (d.moment) moment = moment === d.moment ? '' : d.moment; if (d.teinte) teinte = teinte === d.teinte ? '' : d.teinte; rayon() };
$('#toutVoir').onclick = () => { type = moment = teinte = ''; rayon() };
$('#suite').onclick = () => { nombre += 16; rayon() };
addEventListener('resize', () => { if (nbCol() !== col) { col = nbCol(); rayon() } });
$('#familles').onclick = e => { const b = e.target.closest('[data-famille]'); if (!b) return; type = b.dataset.famille; moment = teinte = ''; nombre = 16; rayon(); $('#boutique').scrollIntoView() };

/* Tenues filmées */
const reseau = navigator.connection, lent = !!reseau && (reseau.saveData || /2g|3g/.test(reseau.effectiveType || ''));
/* Une vidéo ne charge que si l'on s'arrête dessus, jamais sur un réseau lent */
const oeil = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => { clearTimeout(v.attente); if (isIntersecting && !calme && !lent) v.attente = setTimeout(() => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}) }, 500); else v.pause() }), { threshold: .8 });
$('#piste').innerHTML = TENUES.filter(t => t.video === 1).map(t => `<button class="passage" type="button" data-tenue="${t.id}"><video data-src="v/${t.id}.mp4" data-poster="s/${t.id}.webp" style="background:url(data:image/webp;base64,${FLOU[t.id]}) 0/100% 100%" width="540" height="960" muted loop playsinline preload="none"></video><span>${t.nom}</span></button>`).join('');
$$('video[data-src]').forEach(v => oeil.observe(v));
const affiche = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; affiche.unobserve(e.target) } }), { rootMargin: '600px' });
$$('video[data-poster]').forEach(v => affiche.observe(v));
const pas = s => $('#piste').scrollBy({ left: s * $('.passage').offsetWidth * 2, behavior: calme ? 'auto' : 'smooth' });
$('#defPrec').onclick = () => pas(-1); $('#defSuiv').onclick = () => pas(1);

/* Fiche, favoris, panier */
let retour = '';
const ouvrirTenue = id => {
  const t = tenue(id), f = $('#fiche'), autres = TENUES.filter(x => x.id !== id && x.type === t.type).slice(0, 6);
  $('#ficheCorps').innerHTML = `<div class="duo"><div class="scene">${t.video ? `<video src="v/${id}.mp4" poster="s/${id}.webp" width="540" height="960" muted loop playsinline ${calme ? 'controls' : 'autoplay'}></video>` : image(t, 1)}</div>
    <div class="corps"><h2 id="ficheNom">${t.nom}</h2><strong class="tarif" data-prix="${TARIF}">${argent(TARIF)}</strong><p>${t.d}</p>
    <label for="taille">Votre taille habituelle</label><select id="taille"><option value="à conseiller">Je ne sais pas, conseillez-moi</option>${[36, 38, 40, 42, 44, 46, 48].map(n => `<option>${n}</option>`).join('')}</select>
    <button class="bouton large" type="button" data-ajoute="${id}">Ajouter au panier</button>
    <button class="lien" type="button" data-coeur="${id}" data-texte aria-pressed="false">Garder en favori</button>
    <p class="note">Nous confirmons la taille et la disponibilité avec vous avant la livraison. Référence ${t.ref}.</p></div></div>
    <div class="aussi"><h3>Dans le même style</h3><div class="rail">${autres.map(carte).join('')}</div></div>`;
  $$('dialog[open]').forEach(d => d !== f && d.close());
  if (!f.open) { retour = location.hash; f.showModal() } f.scrollTop = 0; maj(); try { history.replaceState(null, '', '#tenue-' + id) } catch {}
};
const vignette = t => `<span class="vignette">${image(t)}</span>`;
const maj = () => {
  garder('favoris', favoris); garder('panier', panier); garder('devise', devise);
  const n = panier.reduce((s, l) => s + l.q, 0);
  $$('[data-nb=favoris]').forEach(b => b.textContent = favoris.length || ''); $$('[data-nb=panier]').forEach(b => b.textContent = n || '');
  $$('[data-prix]').forEach(p => p.textContent = argent(+p.dataset.prix));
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
  if (d.coeur) { const o = favoris.includes(d.coeur); favoris = o ? favoris.filter(x => x !== d.coeur) : [...favoris, d.coeur]; maj(); dire(o ? 'Retirée de vos favoris' : 'Gardée dans vos favoris'); }
  else if (d.tenue) ouvrirTenue(d.tenue);
  else if (d.plus) { ajouter(d.plus, 'à conseiller'); dire('Ajoutée au panier') }
  else if (d.ajoute) { ajouter(d.ajoute, $('#taille').value); $('#fiche').close(); $('#panier').showModal() }
  else if (d.ouvre) { $$('dialog[open]').forEach(x => x.close()); $('#' + d.ouvre).showModal() }
  else if ('ferme' in d) b.closest('dialog').close();
  else if (d.moins) { const l = panier[d.moins]; --l.q || panier.splice(d.moins, 1); maj() }
  else if (d.enplus) { panier[d.enplus].q++; maj() }
  else if (d.retire) { panier.splice(d.retire, 1); maj() }
  else if (b.id === 'devise') { devise = devise === 'f' ? 'e' : 'f'; maj() }
});
$('#fiche').addEventListener('close', () => { $('#ficheCorps').innerHTML = ''; try { history.replaceState(null, '', retour || location.pathname + location.search) } catch {} });


rayon(); maj();
const lien = () => { const m = location.hash.match(/^#tenue-(\w+)$/); if (m && tenue(m[1])) ouvrirTenue(m[1]) }; addEventListener('hashchange', lien); lien();
}
