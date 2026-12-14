const S=window.SITE,U=(id,w)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
document.title=`${S.name} | ${S.tag}`;
document.querySelector('meta[name=description]').content=S.desc;
document.getElementById('app').innerHTML=`
<header class="nav"><a class="logo" href="#top">${S.name}</a><nav>${['Events','Awards','Clients','Gallery','Stories'].map(x=>`<a href="#${x.toLowerCase()}">${x}</a>`).join('')}<a class="btn" href="#contact">${S.cta}</a></nav></header>
<section class="hero" id="top" style="--hero:url(${U(S.hero,1600)})"><div><p class="kicker">${S.kicker}</p><h1>${S.headline}</h1><p class="sub">${S.sub}</p><a class="btn" href="#contact">${S.cta}</a></div></section>
<section class="stats">${S.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</section>
<section id="events"><h2>Recent events</h2><div class="grid">${S.events.map(e=>`<article><img loading="lazy" src="${U(e[2],700)}" alt="${e[0]}"><h3>${e[0]}</h3><p>${e[1]}</p></article>`).join('')}</div></section>
<section id="awards"><h2>Awards</h2><ul>${S.awards.map(a=>`<li><b>${a[0]}</b><span>${a[1]}</span></li>`).join('')}</ul></section>
<section id="clients"><h2>Clients we work with</h2><div class="logos">${S.clients.map(c=>`<span>${c}</span>`).join('')}</div></section>
<section id="gallery"><h2>Gallery</h2><div class="gal">${S.gallery.map(g=>`<img loading="lazy" src="${U(g,600)}" alt="Photo from a ${S.name} event">`).join('')}</div><a class="reel" href="${S.reel}" style="--hero:url(${U(S.gallery[0],1000)})"><i>&#9654;</i><span>Watch the highlight reel</span></a></section>
<section id="stories"><h2>What clients say</h2><div class="quotes">${S.quotes.map(q=>`<blockquote>&ldquo;${q[0]}&rdquo;<cite>${q[1]}</cite></blockquote>`).join('')}</div></section>
<section id="contact" class="final"><h2>${S.ctaHead}</h2><a class="btn" href="mailto:hello@example.com">${S.cta}</a></section>
<footer><span>&copy; 2026 ${S.name}</span><span>Concept design by <a href="https://minimall.in">Minimall</a></span></footer>`;
