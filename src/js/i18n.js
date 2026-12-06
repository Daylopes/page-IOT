/* i18n.js — troca de idioma PT-BR / EN-US
   Padrão: PT-BR. A escolha fica salva no navegador (localStorage).
   Uso no HTML:
     data-i18n="chave"                  -> troca o texto
     data-i18n-placeholder="chave"      -> troca o placeholder
     data-i18n-alt="chave"              -> troca o alt
     data-i18n-aria-label="chave"       -> troca o aria-label
*/
(function () {
  'use strict';

  var STORAGE_KEY = 'iot-lang';
  var DEFAULT_LANG = 'pt-BR';
  var SUPPORTED = ['pt-BR', 'en-US'];

  var dict = {
    'pt-BR': {
      'meta.title': 'Página - IOT',
      'lang.label': 'Idioma',
      'nav.home': 'Início',
      'nav.about': 'Sobre',
      'nav.contact': 'Contato',
      'map.close': 'Fechar',
      'about.title': 'Sua Visão, Nossa Missão',
      'about.subtitle': 'Somos um texto de exemplo de primeira linha, dedicado a concretizar a sua visão',
      'about.why': 'Por que escolher',
      'about.imgMain': 'Imagem principal',
      'about.imgOverlay': 'Imagem sobreposta',
      'common.more': 'Mais+',
      'contact.title': 'FALE CONOSCO',
      'contact.heading': 'Vamos começar',
      'contact.text': 'Entre em contato para começar o seu próximo projeto!',
      'contact.name': 'Nome',
      'contact.email': 'E-mail',
      'contact.message': 'Conte-nos sobre o seu projeto...',
      'contact.icon': 'Ícone',
      'contact.send': 'ENVIAR',
      'footer.imgAlt': 'Descrição da imagem',
      'footer.legal': '© 2024 Todos os direitos reservados | Castanhal-PA'
    },
    'en-US': {
      'meta.title': 'Page - IOT',
      'lang.label': 'Language',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'map.close': 'Close',
      'about.title': 'Your Vision, Our Mission',
      'about.subtitle': 'We are a top notch placeholder text dedicated to make your vision',
      'about.why': 'Why Choose',
      'about.imgMain': 'Main image',
      'about.imgOverlay': 'Overlay image',
      'common.more': 'More+',
      'contact.title': 'CONTACT US',
      'contact.heading': "Let's Get Started",
      'contact.text': 'Contact us to start your next project!',
      'contact.name': 'Name',
      'contact.email': 'E-mail',
      'contact.message': 'Tell us about your project...',
      'contact.icon': 'Icon',
      'contact.send': 'SEND',
      'footer.imgAlt': 'Image description',
      'footer.legal': '© 2024 All rights reserved | Castanhal-PA'
    }
  };

  var current = DEFAULT_LANG;

  function readStored() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* armazenamento indisponível: segue sem salvar */ }
  }

  function t(key) {
    var table = dict[current] || dict[DEFAULT_LANG];
    return table[key] !== undefined ? table[key] : key;
  }

  function translateAttr(attr, target) {
    var nodes = document.querySelectorAll('[' + attr + ']');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute(attr);
      var table = dict[current];
      if (table[key] !== undefined) nodes[i].setAttribute(target, table[key]);
    }
  }

  function apply(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    current = lang;
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[lang][key] !== undefined) nodes[i].textContent = dict[lang][key];
    }
    translateAttr('data-i18n-placeholder', 'placeholder');
    translateAttr('data-i18n-alt', 'alt');
    translateAttr('data-i18n-aria-label', 'aria-label');

    // estado visual do seletor
    var label = document.getElementById('langCurrent');
    if (label) label.textContent = lang.toUpperCase();
    var items = document.querySelectorAll('#langMenu [data-lang]');
    for (var j = 0; j < items.length; j++) {
      items[j].setAttribute('aria-checked', items[j].getAttribute('data-lang') === lang ? 'true' : 'false');
    }

    // permite que outros scripts (ex.: homett.js / gráfico) reajam à troca
    document.dispatchEvent(new CustomEvent('iot:languagechange', { detail: { lang: lang } }));
  }

  function setLanguage(lang) {
    apply(lang);
    store(current);
  }

  /* ---------- Dropdown ---------- */
  function initDropdown() {
    var wrapper = document.getElementById('langSwitcher');
    var toggle = document.getElementById('langToggle');
    var menu = document.getElementById('langMenu');
    if (!wrapper || !toggle || !menu) return;

    var options = Array.prototype.slice.call(menu.querySelectorAll('[data-lang]'));

    function isOpen() { return !menu.hidden; }

    function open(focusIndex) {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      var idx = typeof focusIndex === 'number' ? focusIndex : -1;
      if (idx >= 0 && options[idx]) options[idx].focus();
    }

    function close(returnFocus) {
      if (!isOpen()) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (isOpen()) close(false);
      else open();
    });

    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open(0);
      }
    });

    options.forEach(function (opt, i) {
      opt.addEventListener('click', function () {
        setLanguage(opt.getAttribute('data-lang'));
        close(true);
      });
      opt.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          options[(i + 1) % options.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          options[(i - 1 + options.length) % options.length].focus();
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(true);
    });

    // clique/toque fora fecha o menu
    document.addEventListener('click', function (e) {
      if (isOpen() && !wrapper.contains(e.target)) close(false);
    });

    // a navbar esconde ao rolar; o menu acompanha
    window.addEventListener('scroll', function () { close(false); }, { passive: true });
  }

  /* ---------- Início ---------- */
  function init() {
    initDropdown();
    apply(readStored() || DEFAULT_LANG);
  }

  window.IOT_I18N = {
    t: t,
    setLanguage: setLanguage,
    get lang() { return current; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
