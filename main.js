{
const $ = id => document.getElementById(id), S = window.SITE || {};
const arts = [...document.querySelectorAll('article')], links = [...document.querySelectorAll('.who a')];

// 대상 선택: 주소 뒤에 #admission 처럼 붙이면 그 과정이 바로 열립니다.
function pick(id) {
  if (!arts.some(a => a.id === id)) return false;
  arts.forEach(a => a.classList.toggle('on', a.id === id));
  links.forEach(l => l.setAttribute('aria-current', l.hash === '#' + id));
  return true;
}
links.forEach(l => l.onclick = e => {
  e.preventDefault(); pick(l.hash.slice(1)); history.replaceState(null, '', l.hash);
  if (innerWidth <= 900) document.querySelector('article.on').scrollIntoView();
});

// site.js에 적은 정보만 표시
if (S.kakao) document.querySelectorAll('.kakao').forEach(a => { a.href = S.kakao; a.target = '_blank'; a.rel = 'noopener'; });
if (S.teacher?.length) { $('teacher').hidden = false; $('tname').textContent = S.teacherName || ''; for (const t of S.teacher) { const li = document.createElement('li'); li.textContent = t; $('tlist').append(li); } }
const info = [S.phone, S.email, S.blog].filter(Boolean).join('  |  ');
if (info) { $('info').textContent = info; $('info').hidden = false; }
if (S.business) { $('biz').textContent = S.business; $('biz').hidden = false; }

const open = () => pick(location.hash.slice(1));
if (!open()) pick('school');
addEventListener('hashchange', open);
}
