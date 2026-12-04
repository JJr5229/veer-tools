/* Veer Tools — the header menu on every marketing page.
   The header's own links (tools, Pricing, "Veer site") are plain HTML so they work without JS.
   This adds a Menu button and panel: every tool, plus the way back to veersolutions.com.
   On phones it is the whole menu; on wide screens the links sit in the header and Menu still opens the panel. */
(function(){
  var head = document.querySelector('.site-head .wrap'); if(!head) return;
  var nav = head.querySelector('.nav');
  if(!nav){ nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label','Main'); head.appendChild(nav); }
  var me = document.currentScript, base = me ? me.src.replace(/assets\/nav\.js.*$/, '') : '/tools/';
  var here = location.pathname.replace(/index\.html$/, '');
  var V = 'https://veersolutions.com/';
  var groups = [
    ['Veer Tools', [['All tools', base], ['NFC Studio', base + 'nfc-studio/'], ['Vectorizer', base + 'vectorizer/'], ['Light Box Studio', base + 'lightbox/'], ['Pricing & licenses', base + '#pricing']]],
    ['Veer · veersolutions.com', [['Home', V], ['Our work', V + 'work'], ['Website pricing', V + 'pricing'], ['Client portal', V + 'portal'], ['Start a project', V + 'start']]]
  ];
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'menu-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'site-menu');
  btn.innerHTML = '<span>Menu</span><i aria-hidden="true"></i>';
  var panel = document.createElement('div');
  panel.id = 'site-menu'; panel.className = 'site-menu'; panel.hidden = true;
  panel.innerHTML = '<div class="wrap">' + groups.map(function(g){
    return '<div class="mgrp"><h4>' + g[0] + '</h4><ul>' + g[1].map(function(l){
      var cur = new URL(l[1], location.href).pathname.replace(/index\.html$/, '') === here && l[1].indexOf('#') < 0 && l[1].indexOf(V) !== 0;
      return '<li><a href="' + l[1] + '"' + (cur ? ' aria-current="page"' : '') + '>' + l[0].replace('&', '&amp;') + '</a></li>';
    }).join('') + '</ul></div>';
  }).join('') + '<a class="mback" href="' + V + '"><span aria-hidden="true">&larr;</span> Back to veersolutions.com</a></div>';
  nav.appendChild(btn);
  head.closest(".site-head").after(panel);
  function set(open){
    btn.setAttribute('aria-expanded', open ? 'true' : 'false'); panel.hidden = !open;
    document.documentElement.classList.toggle('menu-open', open);
  }
  btn.addEventListener('click', function(){ set(panel.hidden); });
  panel.addEventListener('click', function(e){ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !panel.hidden){ set(false); btn.focus(); } });
  document.addEventListener('click', function(e){ if(!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) set(false); });
})();
