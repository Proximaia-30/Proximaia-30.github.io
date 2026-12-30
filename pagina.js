/* Próxima IA — renderiza a página da loja a partir do banco (Supabase).
   Uso: <script src="/pagina.js" data-loja="lb-iphonejpb" defer></script>
   A página precisa ter os elementos com os data-slots abaixo. */
(function () {
  var SUPABASE_URL = 'https://epcsenacshdzqwiyjafv.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_zewFTpK0O8f7FiYSwLUbww_xj8jsqrl';
  var script = document.currentScript;
  var loja = (script && script.dataset.loja) || new URLSearchParams(location.search).get('loja') || '';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var ICON_WA = 'M16.04 3C9.4 3 4 8.4 4 15.03c0 2.13.56 4.2 1.62 6.03L4 29l8.1-1.58a12.1 12.1 0 0 0 3.94.66C22.68 28.08 28 22.68 28 16.05 28 9.4 22.68 3 16.04 3zm0 22.1c-1.2 0-2.38-.3-3.42-.9l-.25-.14-4.8.94.98-4.67-.16-.26a9.1 9.1 0 0 1-1.4-4.84c0-5.04 4.12-9.14 9.18-9.14 5.04 0 9.1 4.1 9.1 9.14 0 5.04-4.06 9.17-9.23 9.17zm5-6.86c-.27-.14-1.62-.8-1.87-.9-.25-.08-.43-.13-.6.14-.19.27-.7.9-.86 1.08-.15.18-.3.2-.57.07-.27-.14-1.15-.42-2.2-1.35-.8-.72-1.35-1.6-1.5-1.87-.16-.27-.02-.4.12-.55.12-.12.27-.3.4-.46.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.46-.84-2-.22-.52-.44-.45-.6-.46h-.5c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.1 2.8.14.18 1.92 2.93 4.65 4.1.65.28 1.16.45 1.55.58.65.2 1.24.17 1.7.1.52-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.11-.25-.18-.52-.32z';
  var ICON_IG = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>';

  function waIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('fill', 'currentColor');
    p.setAttribute('d', ICON_WA);
    svg.appendChild(p);
    return svg;
  }

  function igIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.innerHTML = ICON_IG;
    return svg;
  }

  function waLink(numero, texto) {
    var n = String(numero || '').replace(/\D/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(texto);
  }

  function botaoWa(href, rotulo, classe) {
    var a = el('a', classe || 'btn');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.appendChild(waIcon());
    a.appendChild(el('span', null, rotulo));
    return a;
  }

  function render(d) {
    if (!d || !d.nome) {
      var main = document.querySelector('main');
      if (main) {
        main.innerHTML = '';
        main.appendChild(el('p', 'tag', 'Esta página está sendo atualizada. Volte em instantes.'));
      }
      return;
    }
    document.title = d.nome + ' | Link in Bio';
    var raiz = document.documentElement;
    if (d.cores && d.cores.c1) raiz.style.setProperty('--c1', d.cores.c1);
    if (d.cores && d.cores.c2) raiz.style.setProperty('--c2', d.cores.c2);

    var logo = document.querySelector('[data-slot="logo"]');
    if (logo) {
      if (d.logo) { logo.src = d.logo; logo.alt = 'Logo ' + d.nome; logo.style.display = ''; }
      else { logo.style.display = 'none'; }
    }
    var h1 = document.querySelector('[data-slot="nome"]');
    if (h1) h1.textContent = d.nome;
    var tag = document.querySelector('[data-slot="tag"]');
    if (tag) tag.textContent = d.tag || '';

    var topo = document.querySelector('[data-slot="botoes"]');
    if (topo) {
      topo.innerHTML = '';
      if (d.whatsapp) topo.appendChild(botaoWa(waLink(d.whatsapp, 'Olá! Vim pelo Instagram e gostaria de saber mais.'), 'Chamar no WhatsApp', 'btn'));
      if (d.instagram) {
        var a = el('a', 'btn alt');
        a.href = d.instagram;
        a.target = '_blank';
        a.rel = 'noopener';
        a.appendChild(igIcon());
        var arroba = (d.instagram.match(/instagram\.com\/([^\/?#]+)/i) || [])[1];
        a.appendChild(el('span', null, arroba ? '@' + arroba + ' no Instagram' : 'Instagram'));
        topo.appendChild(a);
      }
    }

    var grade = document.querySelector('[data-slot="catalogo"]');
    if (grade) {
      grade.innerHTML = '';
      var modelos = Array.isArray(d.modelos) ? d.modelos : [];
      modelos.forEach(function (m, i) {
        if (!m || !m.nome) return;
        var card = el('article', 'card');
        card.style.setProperty('--d', (40 + i * 30) + 'ms');
        var ph = el('div', 'ph');
        if (m.foto) {
          var img = el('img');
          img.src = m.foto;
          img.alt = m.nome;
          img.width = 400; img.height = 400;
          img.loading = 'lazy';
          ph.appendChild(img);
        }
        card.appendChild(ph);
        card.appendChild(el('h3', null, m.nome));
        if (m.preco) card.appendChild(el('p', 'preco', m.preco));
        if (m.nota) card.appendChild(el('p', 'nota', m.nota));
        var msg = 'Olá! Vi o ' + m.nome + (m.preco ? ' (' + m.preco + ')' : '') + ' no catálogo de vocês. Ele está disponível?';
        card.appendChild(botaoWa(waLink(d.whatsapp, msg), 'Consultar', 'btn sm'));
        grade.appendChild(card);
      });
      var secao = grade.closest('section');
      if (secao && !modelos.length) secao.style.display = 'none';
    }

    var sobre = document.querySelector('[data-slot="sobre"]');
    if (sobre) {
      sobre.innerHTML = '';
      (d.sobre || []).forEach(function (linha) {
        if (linha) sobre.appendChild(el('li', null, linha));
      });
    }

    var cta = document.querySelector('[data-slot="cta"]');
    if (cta) {
      cta.innerHTML = '';
      cta.appendChild(el('h2', null, 'Fale com a ' + d.nome));
      cta.appendChild(el('p', null, 'Atendimento direto pelo WhatsApp.'));
      if (d.whatsapp) cta.appendChild(botaoWa(waLink(d.whatsapp, 'Olá! Vim pelo Instagram e gostaria de saber mais.'), 'Chamar no WhatsApp', 'btn'));
    }

    var rodape = document.querySelector('[data-slot="rodape"]');
    if (rodape) {
      rodape.innerHTML = '';
      var ic = el('div', 'ic');
      if (d.whatsapp) {
        var aw = el('a');
        aw.href = waLink(d.whatsapp, 'Olá!');
        aw.setAttribute('aria-label', 'WhatsApp');
        aw.appendChild(waIcon());
        ic.appendChild(aw);
      }
      if (d.instagram) {
        var ai = el('a');
        ai.href = d.instagram;
        ai.target = '_blank';
        ai.rel = 'noopener';
        ai.setAttribute('aria-label', 'Instagram');
        ai.appendChild(igIcon());
        ic.appendChild(ai);
      }
      rodape.appendChild(ic);
      rodape.appendChild(document.createTextNode('Demonstração criada pela Próxima IA'));
    }
  }

  function carregar() {
    if (!loja) return;
    fetch(SUPABASE_URL + '/rest/v1/rpc/pagina_publica', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_slug: loja })
    }).then(function (r) { return r.json(); })
      .then(render)
      .catch(function () { render(null); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', carregar);
  else carregar();
})();
