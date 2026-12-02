/* Sabor Celeste · pedido para llevar por WhatsApp en 3 toques */
(function () {
  'use strict';
  if (document.fonts && document.fonts.load) { document.fonts.load('16px "Libre Franklin"'); document.fonts.load('16px "Besley"'); }
  var WA = '34640758623';
  var HORARIO = { // 0 domingo … 6 sábado; minutos desde medianoche
    0: [[750, 960], [1140, 1410]], 6: [[750, 960], [1140, 1410]],
    1: [[1140, 1410]], 2: [[1140, 1410]], 3: [[1140, 1410]], 4: [[1140, 1410]], 5: [[1140, 1410]]
  };
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var movil = window.matchMedia('(max-width: 820px)');
  var $ = function (s, c) { return (c || document).querySelector(s); };

  var enc = function (t) { return encodeURIComponent(t).replace(/[!'()*]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }); };
  var euro = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };
  var hhmm = function (m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

  // ---------- Datos de la carta ----------
  var platos = {}, orden = [];
  window.CARTA.forEach(function (cat) {
    cat.platos.forEach(function (p) {
      platos[p[0]] = { id: p[0], nombre: p[1], precio: p[2], desc: p[3], uy: !!p[4], foto: p[5] || null, cat: cat.id };
      orden.push(p[0]);
    });
  });
  var pedido = {}; // id -> cantidad
  var CLAVE = 'saborceleste-pedido';
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify({ p: pedido, n: inNombreValor(), t: Date.now() })); } catch (e) {} }
  function inNombreValor() { var el = document.querySelector('[data-nombre]'); return el ? el.value : ''; }

  // ---------- Pintar la carta ----------
  var sol = '<svg aria-hidden="true"><use href="#sol"/></svg>';
  var cartaHTML = '', indiceHTML = '';
  window.CARTA.forEach(function (cat) {
    indiceHTML += '<a href="#cat-' + cat.id + '">' + (cat.corto || cat.nombre) + '</a>';
    var conFoto = !!cat.foto;
    var h = '<section class="cat' + (conFoto ? ' cat--foto' : '') + '" id="cat-' + cat.id + '" aria-labelledby="h-' + cat.id + '">';
    h += '<div class="cat-cab"><div><h3 id="h-' + cat.id + '">' + cat.nombre + '</h3>' + (cat.nota ? '<p class="cat-nota">' + cat.nota + '</p>' : '') + '</div></div>';
    if (conFoto) {
      var p0 = platos[cat.foto];
      h += '<figure class="cat-foto"><img src="img/' + cat.foto + '.webp" width="640" height="480" loading="lazy" alt="' + p0.nombre + ' de Sabor Celeste, vista desde arriba" data-foto-img><figcaption data-foto-txt>' + p0.nombre + '</figcaption></figure>';
    }
    h += '<ul class="platos">';
    cat.platos.forEach(function (row) {
      var p = platos[row[0]];
      h += '<li class="plato" data-id="' + p.id + '"' + (p.foto ? ' data-foto="' + p.foto + '"' : '') + '>' +
        '<div class="plato-txt"><span class="plato-nombre">' + p.nombre + (p.uy ? ' <span class="plato-uy" title="Receta uruguaya">' + sol + '<span class="vh"> (receta uruguaya)</span></span>' : '') + '</span>' +
        (p.desc ? '<span class="plato-desc">' + p.desc + '</span>' : '') + '</div>' +
        '<span class="plato-precio">' + euro(p.precio) + '</span>' +
        '<div class="cant"><button type="button" data-menos aria-label="Quitar una ' + p.nombre + '" disabled>−</button>' +
        '<output aria-label="Cantidad de ' + p.nombre + '">0</output>' +
        '<button type="button" data-mas aria-label="Añadir una ' + p.nombre + '">+</button></div></li>';
    });
    h += '</ul></section>';
    cartaHTML += h;
  });
  $('[data-carta]').innerHTML = cartaHTML;
  $('[data-indice]').innerHTML = indiceHTML;

  // Foto que cambia al pasar por un plato con foto (escritorio)
  document.querySelectorAll('.cat--foto').forEach(function (cat) {
    var img = $('[data-foto-img]', cat), txt = $('[data-foto-txt]', cat), actual = img.getAttribute('src');
    cat.querySelectorAll('.plato[data-foto]').forEach(function (li) {
      li.addEventListener('mouseenter', function () {
        var f = 'img/' + li.dataset.foto + '.webp';
        if (f === actual) return;
        actual = f;
        img.style.opacity = '0';
        setTimeout(function () {
          img.src = f; img.alt = platos[li.dataset.id].nombre + ' de Sabor Celeste, vista desde arriba';
          txt.textContent = platos[li.dataset.id].nombre;
          img.style.opacity = '1';
        }, 160);
      });
    });
  });

  // ---------- Horario ----------
  var ahora = new Date();
  var minHoy = ahora.getHours() * 60 + ahora.getMinutes();
  var hoy = ahora.getDay();
  function abiertoAhora() {
    return HORARIO[hoy].some(function (t) { return minHoy >= t[0] && minHoy < t[1]; });
  }
  function proximaApertura() {
    for (var d = 0; d < 8; d++) {
      var dia = (hoy + d) % 7;
      for (var i = 0; i < HORARIO[dia].length; i++) {
        var t = HORARIO[dia][i];
        if (d > 0 || t[0] > minHoy) return { d: d, dia: dia, min: t[0] };
      }
    }
  }
  var estado = $('[data-estado]');
  if (abiertoAhora()) {
    var cierre = HORARIO[hoy].filter(function (t) { return minHoy >= t[0] && minHoy < t[1]; })[0][1];
    estado.textContent = 'Abierto ahora, hasta las ' + hhmm(cierre);
    estado.classList.add('abierto');
  } else {
    var pa = proximaApertura();
    estado.textContent = 'Cerrado ahora · abre ' + (pa.d === 0 ? 'hoy' : pa.d === 1 ? 'mañana' : 'el ' + DIAS[pa.dia]) + ' a las ' + hhmm(pa.min);
  }
  document.querySelectorAll('.horario tr').forEach(function (tr) {
    if (tr.dataset.dias.split(',').indexOf(String(hoy)) > -1) tr.classList.add('hoy');
  });
  var fechaTxt = DIAS[hoy].charAt(0).toUpperCase() + DIAS[hoy].slice(1) + ' ' + ahora.getDate() + ' de ' + MESES[ahora.getMonth()];
  $('[data-fecha]').textContent = fechaTxt;
  $('[data-ticket-fecha]').textContent = fechaTxt;

  // Franjas de recogida: cada 15 min, desde ahora + 20 min, dentro del horario
  var selHora = $('[data-hora]');
  function franjas() {
    var opts = [];
    if (abiertoAhora()) opts.push(['Lo antes posible', 'lo antes posible']);
    for (var d = 0; d < 7 && opts.length < 2; d++) {
      var dia = (hoy + d) % 7;
      var etiqueta = d === 0 ? 'hoy' : d === 1 ? 'mañana' : 'el ' + DIAS[dia];
      HORARIO[dia].forEach(function (t) {
        var desde = t[0] + 15;
        if (d === 0) desde = Math.max(desde, Math.ceil((minHoy + 20) / 15) * 15);
        for (var m = desde; m <= t[1] - 15; m += 15) opts.push([etiqueta.charAt(0).toUpperCase() + etiqueta.slice(1) + ', ' + hhmm(m), etiqueta + ' a las ' + hhmm(m)]);
      });
    }
    selHora.innerHTML = opts.map(function (o) { return '<option value="' + o[1] + '">' + o[0] + '</option>'; }).join('');
  }
  franjas();

  // ---------- Comanda ----------
  var lineas = $('[data-lineas]'), vacio = $('[data-vacio]'), totalEl = $('[data-total]');
  var enviar = $('[data-enviar]'), aviso = $('[data-aviso]');
  var inNombre = $('[data-nombre]'), inNota = $('[data-nota]');
  var barra = $('[data-barra]'), barraN = $('[data-barra-n]'), barraT = $('[data-barra-total]'), barraBtn = $('[data-abrir]');

  function total() { return Object.keys(pedido).reduce(function (s, id) { return s + platos[id].precio * pedido[id]; }, 0); }
  function unidades() { return Object.keys(pedido).reduce(function (s, id) { return s + pedido[id]; }, 0); }

  function mensaje() {
    var ids = orden.filter(function (id) { return pedido[id]; });
    var txt = 'Hola, quiero hacer un pedido para llevar:\n\n';
    ids.forEach(function (id) { txt += pedido[id] + ' x ' + platos[id].nombre + ' · ' + euro(platos[id].precio * pedido[id]) + '\n'; });
    txt += '\nTotal: ' + euro(total()) + '\n';
    txt += 'Nombre: ' + (inNombre.value.trim() || '(sin nombre)') + '\n';
    txt += 'Recogida: ' + selHora.value + '\n';
    if (inNota.value.trim()) txt += 'Nota: ' + inNota.value.trim() + '\n';
    return txt;
  }
  function actualizarEnlace() {
    var listo = unidades() > 0 && inNombre.value.trim().length > 0;
    enviar.href = 'https://wa.me/' + WA + '?text=' + enc(mensaje());
    enviar.setAttribute('aria-disabled', unidades() > 0 ? 'false' : 'true');
    if (listo) aviso.textContent = '';
  }

  function pintarComanda(idNuevo) {
    var ids = orden.filter(function (id) { return pedido[id]; });
    var html = ids.map(function (id) {
      return '<li class="linea" data-linea="' + id + '"><span class="linea-n">' + pedido[id] + ' x</span>' +
        '<span>' + platos[id].nombre + ' <button type="button" class="linea-quitar" data-quitar="' + id + '" aria-label="Quitar ' + platos[id].nombre + ' del pedido">quitar</button></span>' +
        '<span>' + euro(platos[id].precio * pedido[id]) + '</span></li>';
    }).join('');
    lineas.innerHTML = html;
    vacio.hidden = ids.length > 0;
    totalEl.textContent = euro(total());
    var n = unidades();
    barraN.textContent = n;
    barraBtn.setAttribute('aria-label', 'Ver pedido: ' + (n === 1 ? '1 plato' : n + ' platos') + ', ' + euro(total()));
    barraT.textContent = euro(total());
    barraBtn.hidden = n === 0;
    barra.classList.toggle('con-pedido', n > 0);
    actualizarEnlace();
    guardar();
    if (idNuevo) imprimir(idNuevo);
    if (idNuevo && !reduce && window.gsap && movil.matches) window.gsap.fromTo(barraBtn, { y: 6 }, { y: 0, duration: 0.2, ease: 'steps(2)' });
  }

  // Animación protagonista: la línea sale de la impresora a saltos
  function imprimir(id) {
    var li = $('[data-linea="' + id + '"]', lineas);
    if (!li || reduce || !window.gsap) return;
    window.gsap.fromTo(li, { clipPath: 'inset(0 0 100% 0)', y: -9 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.33, ease: 'steps(3)' });
    window.gsap.fromTo(totalEl, { opacity: 0.2 }, { opacity: 1, duration: 0.15, delay: 0.3, ease: 'power1.out' });
  }

  function cambiar(id, delta) {
    var antes = pedido[id] || 0;
    var ahoraN = Math.max(0, Math.min(20, antes + delta));
    if (ahoraN === 0) delete pedido[id]; else pedido[id] = ahoraN;
    var li = $('.plato[data-id="' + id + '"]');
    if (li) {
      $('output', li).textContent = ahoraN;
      $('[data-menos]', li).disabled = ahoraN === 0;
      li.classList.toggle('en-pedido', ahoraN > 0);
    }
    pintarComanda(delta > 0 ? id : null);
  }

  $('[data-carta]').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var id = b.closest('.plato').dataset.id;
    if (b.hasAttribute('data-mas')) cambiar(id, 1);
    if (b.hasAttribute('data-menos')) cambiar(id, -1);
  });
  lineas.addEventListener('click', function (e) {
    var b = e.target.closest('[data-quitar]');
    if (b) cambiar(b.dataset.quitar, -pedido[b.dataset.quitar]);
  });
  [inNombre, inNota, selHora].forEach(function (el) {
    el.addEventListener('input', function () { inNombre.classList.remove('error'); actualizarEnlace(); guardar(); });
    el.addEventListener('change', actualizarEnlace);
  });
  enviar.addEventListener('click', function (e) {
    if (unidades() === 0) { e.preventDefault(); aviso.textContent = 'Elige al menos un plato de la carta.'; return; }
    if (!inNombre.value.trim()) { e.preventDefault(); aviso.textContent = 'Pon tu nombre para la recogida.'; inNombre.classList.add('error'); inNombre.focus(); return; }
    actualizarEnlace();
  });

  // ---------- Hoja inferior en móvil ----------
  var comanda = $('[data-comanda]');
  function abrir() { comanda.classList.add('abierta'); document.body.style.overflow = 'hidden'; setTimeout(function () { $('.ticket', comanda).focus({ preventScroll: true }); }, 50); }
  function cerrar() { comanda.classList.remove('abierta'); document.body.style.overflow = ''; barraBtn.focus({ preventScroll: true }); }
  $('.ticket', comanda).setAttribute('tabindex', '-1');
  barraBtn.addEventListener('click', abrir);
  $('[data-cerrar]').addEventListener('click', cerrar);
  comanda.addEventListener('click', function (e) { if (e.target === comanda && movil.matches) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && comanda.classList.contains('abierta')) cerrar(); });
  movil.addEventListener('change', function () { if (!movil.matches) { comanda.classList.remove('abierta'); document.body.style.overflow = ''; } });

  // Recuperar el pedido si se cerró la página hace menos de 6 horas
  try {
    var g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && Date.now() - g.t < 6 * 3600 * 1000) {
      Object.keys(g.p || {}).forEach(function (id) { if (platos[id]) { pedido[id] = g.p[id]; var li = $('.plato[data-id="' + id + '"]'); if (li) { $('output', li).textContent = g.p[id]; $('[data-menos]', li).disabled = false; li.classList.add('en-pedido'); } } });
      if (g.n) inNombre.value = g.n;
    }
  } catch (e) {}
  pintarComanda();
})();
