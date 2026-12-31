(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const posts = window.journal || [];
  const topics = ['全部', ...new Set(posts.map(post => post.topic))];
  const archive = $('#archive');
  const coverPaths = {}; // Filled only in the portable preview
  const element = (tag, label, className) => {
    const el = document.createElement(tag);
    if (label) el.textContent = label;
    if (className) el.className = className;
    return el;
  };
  const url = post => '#b/' + encodeURIComponent(post.slug);
  const label = post => [post.topic, post.example ? '虚构示例' : post.date].filter(Boolean).join('·');
  const artwork = post => {
    const image = new Image(300, 300);
    image.alt = '';
    image.src = coverPaths[post.art] || './vinyl/' + post.art + '.svg';
    return image;
  };

  function entry(post) {
    const a = element('a', '', 'entry');
    a.href = url(post);
    const sleeve = element('span', '', 'cover');
    sleeve.append(artwork(post));
    a.append(sleeve, element('span', label(post), 'meta'), element('span', post.title, 'title'));
    return a;
  }

  function filter(topic) {
    const selected = posts.filter(post => topic === '全部' || post.topic === topic);
    archive.replaceChildren(...selected.map(entry));
    if (!posts.length) archive.textContent = '还没有随笔。';
    all('.filters button').forEach(btn => btn.setAttribute('aria-pressed', btn.textContent === topic));
  }

  topics.forEach(topic => {
    const button = element('button', topic);
    button.type = 'button';
    button.addEventListener('click', () => filter(topic));
    $('.filters').append(button);
  });
  filter('全部');
  for (const link of all('a[href="#b"]')) {
    link.addEventListener('click', () => filter('全部'));
  }
  all('.views button').forEach(btn => btn.addEventListener('click', () => {
    archive.className = btn.dataset.view;
    all('.views button').forEach(option => option.setAttribute('aria-pressed', option === btn));
  }));
  $('#picks .shelf').replaceChildren(...posts.slice(0,4).map(entry));
  $('#picks').hidden = !posts.length;

  function read(index) {
    const post = posts[index];
    $('#reader h1').textContent = post.title;
    $('#reader .meta').textContent = label(post);
    $('#reader .cover').replaceChildren(artwork(post));
    $('.prose').replaceChildren(...post.body.map(text => element('p', text)));
    for (const [id, offset, name] of [['#prev', -1, '上一篇'], ['#next', 1, '下一篇']]) {
      const link = $(id);
      const adjacent = posts[index + offset];
      link.hidden = !adjacent;
      if (!adjacent) continue;
      link.href = url(adjacent);
      link.replaceChildren(element('small', name), adjacent.title);
    }
  }

  function showPage() {
    const hash = location.hash || '#home';
    const index = posts.findIndex(post => url(post) === hash);
    const isB = hash === '#b' || hash.startsWith('#b/');
    const anchor = ['#research','#background'].includes(hash) ? hash : '#home';
    $('#front').hidden = isB;
    $('#journal').hidden = !isB || index >= 0;
    $('#reader').hidden = index < 0;
    document.body.classList.toggle('dark',isB);
    document.documentElement.lang = isB ? 'zh-CN' : 'en';
    $('meta[name="theme-color"]').content = isB ? '#131e2b' : '#faf9f4';
    const title = index >= 0 ? posts[index].title : isB ? 'Side B · 随笔' : '';
    document.title = (title ? title + ' | ' : '') + 'Xinyi Yang · 杨欣怡';
    if (index >= 0) read(index);
    for (const link of all('nav a')) {
      if (link.hash === (isB ? '#b' : anchor)) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    $('#flip').href = isB ? '#home' : '#b';
    $('#flip').textContent = isB ? 'Side A · 首页' : 'Side B · 随笔';
    const target = isB ? (index >= 0 ? $('#reader') : $('#journal')) : $(anchor);
    target.tabIndex = -1;
    if (location.hash) target.focus({preventScroll:true});
    if (isB || anchor === '#home') window.scrollTo(0,0);
    else target.scrollIntoView();
  }
  window.addEventListener('hashchange',showPage);
  showPage();
})();
