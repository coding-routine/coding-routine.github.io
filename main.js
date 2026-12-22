{
const $ = id => document.getElementById(id), S = window.SITE || {};
const arts = [...document.querySelectorAll('article')], links = [...document.querySelectorAll('.who a')];

// 대상 선택: 주소 뒤에 #admission 처럼 붙이면 그 과정이 바로 열립니다.
function pick(id) {
  if (!arts.some(a => a.id === id)) return false;
  arts.forEach(a => a.classList.toggle('on', a.id === id));
  links.forEach(l => l.setAttribute('aria-current', l.hash === '#' + id));
  $('who').value = id; compose();
  return true;
}
links.forEach(l => l.onclick = e => {
  e.preventDefault(); pick(l.hash.slice(1)); history.replaceState(null, '', l.hash);
  if (innerWidth <= 900) document.querySelector('article.on').scrollIntoView();
});
document.querySelectorAll('.ask').forEach(b => b.addEventListener('click', () => pick(b.dataset.for)));

// 문의 내용 정리
function compose() {
  const row = (k, v) => v.trim() ? `\n${k}: ${v.trim()}` : '';
  $('out').value = '안녕하세요, 코딩루틴 수업 상담을 받고 싶습니다.\n' + row('과정', $('who').selectedOptions[0].text) + row('코딩 경험', $('level').value) + row('학년·직무', $('age').value) + row('희망 시간', $('time').value) + row('목표', $('goal').value);
  if (S.email) $('mail').href = `mailto:${S.email}?subject=${encodeURIComponent('코딩루틴 수업 상담 문의')}&body=${encodeURIComponent($('out').value)}`;
}
$('f').addEventListener('input', compose);
async function copy() {
  try { await navigator.clipboard.writeText($('out').value); }
  catch { $('out').select(); if (!document.execCommand('copy')) { $('msg').textContent = '자동 복사가 안 됩니다. 위 내용을 길게 눌러 복사해 주세요.'; return; } }
  $('msg').textContent = '복사했습니다. ' + (S.kakao ? '카카오톡 대화창에 붙여넣어 주세요.' : '메시지에 붙여넣어 보내주세요.');
}
$('f').addEventListener('submit', e => { e.preventDefault(); copy(); });
$('kakao').addEventListener('click', copy);

// site.js에 적은 정보만 표시
if (S.kakao) { $('kakao').href = S.kakao; $('kakao').hidden = false; }
if (S.email) $('mail').hidden = false;
if (S.teacher?.length) { $('teacher').hidden = false; $('tname').textContent = S.teacherName || ''; for (const t of S.teacher) { const li = document.createElement('li'); li.textContent = t; $('tlist').append(li); } }
const info = [S.phone, S.email, S.blog].filter(Boolean).join('  |  ');
if (info) { $('info').textContent = info; $('info').hidden = false; }
if (S.business) { $('biz').textContent = S.business; $('biz').hidden = false; }

const open = () => pick(location.hash.slice(1));
if (!open()) pick('school');
addEventListener('hashchange', open);
}
