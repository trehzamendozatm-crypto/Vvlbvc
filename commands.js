// 570 commandes utilisateur (bot Telegram + communauté). Les 100 premières sont gratuites.
const crypto = require('crypto');
const list = [];
const add = (cat, name, hint, run) => list.push({ cat, name, hint, run });
const pick = a => a[crypto.randomInt(a.length)];
const nums = s => (s.match(/-?\d+(?:[.,]\d+)?/g) || []).map(x => +x.replace(',', '.'));
const one = s => { const n = nums(s); if (!n.length) throw Error('Envoyez un nombre.'); return n[0]; };
const many = (s, k = 1) => { const n = nums(s); if (n.length < k) throw Error(`Envoyez au moins ${k} nombre(s).`); return n; };
const fmt = x => Number.isFinite(x) ? String(+x.toPrecision(12)) : 'Résultat impossible';
function calc(src) {
  const s = src.replace(/\s/g, '').replace(/,/g, '.').replace(/[x×]/g, '*').replace(/÷/g, '/'); let i = 0;
  if (s.length > 300) throw Error('Calcul trop long.');
  const atom = () => {
    if (s[i] === '-') { i++; return -atom(); }
    if (s[i] === '(') { i++; const v = sum(); if (s[i++] !== ')') throw Error('Parenthèse manquante.'); return v; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw Error('Exemple : (12+3)*4'); i += m[0].length; return +m[0];
  };
  const pow = () => { let v = atom(); if (s[i] === '^') { i++; v = v ** pow(); } return v; };
  const mul = () => { let v = pow(); while ('*/%'.includes(s[i]) && i < s.length) { const o = s[i++], w = pow(); v = o === '*' ? v * w : o === '/' ? v / w : v % w; } return v; };
  const sum = () => { let v = mul(); while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + mul() : v - mul(); return v; };
  const r = sum(); if (i !== s.length) throw Error('Exemple : (12+3)*4'); return fmt(r);
}
// ----- Infos
let c = 'Infos';
add(c,'alive','',() => ({ alive: true }));
add(c,'ping','',() => 'Pong !');
add(c,'uptime','',() => { const s=Math.floor(process.uptime()); return `En ligne depuis ${Math.floor(s/3600)} h ${Math.floor(s/60)%60} min`; });
add(c,'owner','',() => 'TREHZA MENDOZA\nhttps://t.me/Trehza_Mendoza');
add(c,'date','',() => new Date().toLocaleString('fr',{dateStyle:'full',timeStyle:'short',timeZone:'Africa/Ouagadougou'}));
// ----- Jeux et fun
c = 'Jeux & Fun';
add(c,'dice','',() => 'Dé : ' + (1 + crypto.randomInt(6)));
add(c,'coinflip','',() => pick(['Pile','Face']));
add(c,'rps','pierre, feuille ou ciseaux',a => { const k=['pierre','feuille','ciseaux'], u=k.indexOf(a.toLowerCase().trim()); if(u<0) throw Error('Écrivez : pierre, feuille ou ciseaux'); const b=crypto.randomInt(3); return `Bot : ${k[b]}\n` + ['Égalité','Gagné !','Perdu'][(u-b+3)%3]; });
add(c,'slots','',() => { const r=[0,0,0].map(() => pick(['7','BAR','A','K','Q'])); return r.join(' | ') + '\n' + (new Set(r).size===1 ? 'JACKPOT !' : 'Réessayez'); });
add(c,'roulette','',() => 'La bille tombe sur ' + crypto.randomInt(37));
add(c,'spinwheel','choix1, choix2, choix3',a => 'La roue choisit : ' + pick(a.split(',').map(x => x.trim()).filter(Boolean)));
add(c,'love','deux prénoms',a => { const h=crypto.createHash('md5').update(a.toLowerCase()).digest()[0]%101; return `Compatibilité (pour rire) : ${h}%`; });
add(c,'eightball','votre question',() => pick(['Oui','Non','Peut-être','Sans aucun doute','Redemande plus tard','Ça sent bon']));
add(c,'joke','',() => pick(['Pourquoi les plongeurs plongent en arrière ? Sinon ils tombent dans le bateau.','Un développeur va faire les courses : « Prends du pain, et s’il y a des œufs, prends-en six. » Il revient avec six pains.','Il y a 10 types de personnes : celles qui comprennent le binaire et les autres.']));
add(c,'truth','',() => pick(['Quel est ton plus grand rêve ?','Quelle est ta plus grande peur ?','Ton moment le plus gênant ?','Qui admires-tu le plus ?']));
add(c,'dare','',() => pick(['Envoie un vocal en chantant.','Fais un compliment à la dernière personne à qui tu as écrit.','Fais 10 pompes.','Change ta bio pendant 10 minutes.']));
add(c,'riddle','',() => pick(['Plus on m’enlève, plus je grandis. Qui suis-je ? (un trou)','J’ai des villes mais pas de maisons. Qui suis-je ? (une carte)','Je parle sans bouche. Qui suis-je ? (l’écho)']));
add(c,'numbergame','',() => 'Nombre mystère tiré : ' + (1 + crypto.randomInt(100)));
add(c,'mathgame','',() => { const a=2+crypto.randomInt(30), b=2+crypto.randomInt(12); return `Combien font ${a} x ${b} ?\n\n\n(réponse : ${a*b})`; });
add(c,'trivia','',() => pick(['Capitale du Burkina Faso ? (Ouagadougou)','Planète la plus proche du Soleil ? (Mercure)','Que veut dire HTML ? (HyperText Markup Language)']));
add(c,'penalty','gauche, milieu ou droite',a => { const k=['gauche','milieu','droite'], g=pick(k); if(!k.includes(a.toLowerCase().trim())) throw Error('Écrivez : gauche, milieu ou droite'); return `Le gardien part ${g}.\n` + (g===a.toLowerCase().trim() ? 'Arrêté !' : 'BUT !'); });
// ----- Motivation
c = 'Motivation';
const Q = {motivation:['Commence petit, mais commence.','Un jour ou jour un : c’est toi qui décides.'],quote:['Petit à petit, l’oiseau fait son nid.','Qui veut aller loin ménage sa monture.'],success:['Le succès, c’est la régularité.','Finis ce que tu commences.'],discipline:['La discipline continue quand la motivation s’arrête.'],confidence:['Tu as déjà réussi des choses difficiles.'],morning:['Bonjour ! Une chose importante à finir aujourd’hui : laquelle ?'],night:['Bonne nuit. Repose-toi, tu as fait ta part.'],wisdom:['Écoute deux fois plus que tu ne parles.'],kindness:['Envoie un merci à quelqu’un aujourd’hui.'],compliment:['Ton travail a de la valeur.','Tu as de bonnes idées.'],inspiration:['Chaque expert a été débutant.'],goals:['Écris ton objectif, une date et la première étape.']};
for (const [k,v] of Object.entries(Q)) add(c,k,'',() => pick(v));
// ----- Développeur
c = 'Développeur';
add(c,'uuid','',() => crypto.randomUUID());
add(c,'passwordgen','',() => crypto.randomBytes(15).toString('base64url'));
add(c,'timestamp','',() => `${Math.floor(Date.now()/1000)}\n${new Date().toISOString()}`);
add(c,'base64','texte',a => Buffer.from(a).toString('base64'));
add(c,'decode','texte en base64',a => Buffer.from(a,'base64').toString());
add(c,'hex','texte',a => Buffer.from(a).toString('hex'));
add(c,'unhex','texte hexadécimal',a => Buffer.from(a,'hex').toString());
for (const h of ['md5','sha1','sha256','sha512']) add(c,h,'texte',a => crypto.createHash(h).update(a).digest('hex'));
add(c,'json','du JSON',a => JSON.stringify(JSON.parse(a),null,2));
add(c,'urlencode','texte',a => encodeURIComponent(a));
add(c,'urldecode','texte',a => decodeURIComponent(a));
add(c,'urlinfo','un lien',a => { const u=new URL(a); return `Protocole : ${u.protocol}\nDomaine : ${u.hostname}\nChemin : ${u.pathname}`; });
add(c,'bin','nombre',a => Math.trunc(one(a)).toString(2));
add(c,'oct','nombre',a => Math.trunc(one(a)).toString(8));
add(c,'tohex','nombre',a => Math.trunc(one(a)).toString(16));
// ----- Texte et style
c = 'Texte & Style';
const X = {upper:s=>s.toUpperCase(),lower:s=>s.toLowerCase(),reverse:s=>[...s].reverse().join(''),capitalize:s=>s.replace(/(^|\s)(\p{L})/gu,m=>m.toUpperCase()),trim:s=>s.replace(/\s+/g,' ').trim(),
 countchars:s=>[...s].length+' caractères',countwords:s=>s.trim().split(/\s+/).length+' mots',noaccent:s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,''),slug:s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
 spaced:s=>[...s].join(' '),shuffle:s=>{const a=[...s];for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a.join('')},
 mock:s=>[...s].map((x,i)=>i%2?x.toUpperCase():x.toLowerCase()).join(''),sortwords:s=>s.trim().split(/\s+/).sort((a,b)=>a.localeCompare(b)).join(' '),
 palindrome:s=>{const t=s.toLowerCase().replace(/[^\p{L}\d]/gu,'');return t===[...t].reverse().join('')?'C’est un palindrome':'Ce n’est pas un palindrome'},
 rot13:s=>s.replace(/[a-z]/gi,x=>{const b=x<='Z'?65:97;return String.fromCharCode((x.charCodeAt(0)-b+13)%26+b)})};
for (const [k,f] of Object.entries(X)) add(c,k,'texte',f);
const font = (up, low) => s => [...s].map(x => { const k=x.codePointAt(0); return k>=65&&k<=90 ? String.fromCodePoint(up+k-65) : k>=97&&k<=122 ? String.fromCodePoint(low+k-97) : x; }).join('');
const F = {bold:[0x1D400,0x1D41A],bolditalic:[0x1D468,0x1D482],boldscript:[0x1D4D0,0x1D4EA],boldfraktur:[0x1D56C,0x1D586],sans:[0x1D5A0,0x1D5BA],sansbold:[0x1D5D4,0x1D5EE],sansitalic:[0x1D608,0x1D622],fancytext:[0x1D63C,0x1D656],mono:[0x1D670,0x1D68A],fullwidth:[0xFF21,0xFF41]};
for (const [k,[u,l]] of Object.entries(F)) add(c,k,'texte',font(u,l));
// ----- Maths
c = 'Maths';
add(c,'calculate','(12+3)*4',calc);
const M1 = {racine:Math.sqrt,cube:x=>x**3,carre:x=>x*x,racinecubique:Math.cbrt,inverse:x=>1/x,absolu:Math.abs,arrondi:Math.round,plancher:Math.floor,plafond:Math.ceil,sinus:x=>Math.sin(x*Math.PI/180),cosinus:x=>Math.cos(x*Math.PI/180),tangente:x=>Math.tan(x*Math.PI/180),log10:Math.log10,ln:Math.log,exp:Math.exp,
 factorielle:x=>{if(x<0||x>170||x%1)throw Error('Entier entre 0 et 170.');let r=1;for(let i=2;i<=x;i++)r*=i;return r}};
for (const [k,f] of Object.entries(M1)) add(c,k,'un nombre',a => fmt(f(one(a))));
const M2 = {somme:n=>n.reduce((a,b)=>a+b),produit:n=>n.reduce((a,b)=>a*b),moyenne:n=>n.reduce((a,b)=>a+b)/n.length,maximum:n=>Math.max(...n),minimum:n=>Math.min(...n),mediane:n=>{n.sort((a,b)=>a-b);const m=n.length>>1;return n.length%2?n[m]:(n[m-1]+n[m])/2}};
for (const [k,f] of Object.entries(M2)) add(c,k,'des nombres',a => fmt(f(many(a))));
add(c,'pourcentage','15 2000',a => { const [p,t]=many(a,2); return `${p}% de ${t} = ${fmt(p*t/100)}`; });
add(c,'puissance','2 10',a => { const [x,y]=many(a,2); return fmt(x**y); });
add(c,'premier','un nombre',a => { const n=one(a); if(n>1e12) throw Error('Nombre trop grand.'); if(n<2||n%1) return 'Pas premier'; for(let d=2;d*d<=n;d++) if(n%d===0) return `Pas premier (divisible par ${d})`; return 'Nombre premier'; });
add(c,'remise','prix 20',a => { const [p,r]=many(a,2); return `Prix final : ${fmt(p*(1-r/100))}`; });
// ----- Islam
c = 'Islam';
add(c,'islamiccalendar','',() => new Intl.DateTimeFormat('fr-u-ca-islamic-umalqura',{dateStyle:'long'}).format(new Date()) + '\n(date calculée, peut différer d’un jour)');
add(c,'dhikr','',() => pick(['SubhanAllah (33 fois)','Alhamdulillah (33 fois)','Allahu Akbar (34 fois)','Astaghfirullah']));
add(c,'dua','',() => pick(['Rabbi zidni ilma : Seigneur, accrois mon savoir. (Coran 20:114)','Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar. (Coran 2:201)']));
// ----- Convertisseurs (complètent jusqu'à 570)
const U = {
 'Longueurs':{mm:.001,cm:.01,dm:.1,m:1,km:1000,pouce:.0254,pied:.3048,yard:.9144,mile:1609.344,nautique:1852,micron:1e-6},
 'Poids':{mg:1e-6,g:.001,kg:1,tonne:1000,once:.028349523125,livre:.45359237,carat:.0002,quintal:100},
 'Volumes':{ml:.001,cl:.01,dl:.1,litre:1,m3:1000,gallon:3.785411784,pinte:.473176473,tasse:.2365882365},
 'Surfaces':{cm2:1e-4,m2:1,are:100,hectare:1e4,km2:1e6,acre:4046.8564224,pied2:.09290304},
 'Durées':{seconde:1,minute:60,heure:3600,jour:86400,semaine:604800,mois:2629800,annee:31557600},
 'Données':{octet:1,ko:1024,mo:1024**2,go:1024**3,to:1024**4,bit:.125},
 'Vitesses':{mps:1,kmh:1/3.6,mph:.44704,noeud:.514444,pps:.3048},
 'Énergie':{joule:1,kj:1000,cal:4.184,kcal:4184,wh:3600,kwh:3.6e6},
 'Pression':{pascal:1,kpa:1000,bar:1e5,atm:101325,psi:6894.757},
 'Puissance élec':{watt:1,kw:1000,mw:1e6,cheval:735.49875,hp:745.69987},
 'Fréquences':{hz:1,khz:1e3,mhz:1e6,ghz:1e9,rpm:1/60},
 'Angles':{degre:1,radian:180/Math.PI,grade:.9,tour:360,minarc:1/60}
};
const TOTAL = 570, seen = new Set(list.map(x => x.name));
for (const [cat,u] of Object.entries(U)) for (const a in u) for (const b in u) {
  const name = a + '2' + b;
  if (a === b || list.length >= TOTAL || seen.has(name)) continue;
  seen.add(name); add(cat, name, 'un nombre', s => { const x = one(s); return `${x} ${a} = ${fmt(x*u[a]/u[b])} ${b}`; });
}
list.forEach((x, i) => x.free = i < 100);
const map = new Map(list.map(x => [x.name, x]));
function run(name, arg) {
  const x = map.get(name); arg = String(arg || '').slice(0, 3000);
  if (x.hint && !arg.trim()) return { text: `Exemple : .${name} ${x.hint}` };
  try { const r = x.run(arg); return typeof r === 'string' ? { text: r.slice(0, 3900) || '(vide)' } : r; }
  catch (e) { return { text: 'Erreur : ' + e.message }; }
}
module.exports = { list, map, run, cats: [...new Set(list.map(x => x.cat))] };
