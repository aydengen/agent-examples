import { questions, dimensions, getResult, parseAnswers } from './quiz.js';

const $ = id => document.getElementById(id);
let answers = [];
let current = 0;
let view = 'home';
let toastTimer;

function show(name) {
  view = name;
  for (const id of ['home', 'quiz', 'result']) $(id).hidden = id !== name;
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function clearHash() { history.replaceState(null, '', location.pathname + location.search); }
function start() {
  answers = [];
  current = 0;
  clearHash();
  show('quiz');
  renderQuestion();
}
function renderQuestion() {
  const q = questions[current];
  $('chapter').textContent = $('question-number').textContent = String(current + 1).padStart(2, '0');
  $('question-category').textContent = q.category;
  $('progress-label').textContent = `第 ${current + 1} 题，共 ${questions.length} 题`;
  $('progress').setAttribute('aria-valuenow', String(current));
  $('progress-fill').style.width = `${current / questions.length * 100}%`;
  $('question-title').textContent = q.title;
  $('options').replaceChildren(...q.options.map((option, index) => {
    const button = document.createElement('button');
    button.className = `option${answers[current] === index ? ' selected' : ''}`;
    button.setAttribute('aria-pressed', String(answers[current] === index));
    const letter = document.createElement('span');
    letter.className = 'option-letter'; letter.textContent = 'ABCD'[index];
    const text = document.createElement('span'); text.textContent = option;
    const arrow = document.createElement('span'); arrow.className = 'option-arrow'; arrow.textContent = '↗'; arrow.setAttribute('aria-hidden', 'true');
    button.append(letter, text, arrow);
    button.addEventListener('click', () => choose(index));
    return button;
  }));
  $('back').disabled = current === 0;
  $('question-title').focus({ preventScroll: true });
}
function choose(index) {
  if (view !== 'quiz') return;
  answers[current] = index;
  if (current === questions.length - 1) {
    history.replaceState(null, '', `#answers=${answers.join('')}`);
    renderResult();
  } else {
    current += 1;
    renderQuestion();
  }
}
function renderResult() {
  const { writer, profile } = getResult(answers);
  $('result-title').textContent = $('cover-author').textContent = writer.name;
  $('cover-english').textContent = writer.english;
  $('result-role').textContent = writer.role;
  $('result-description').textContent = writer.description;
  $('result-book').textContent = writer.book;
  $('result-reason').textContent = writer.reason;
  $('result-art').style.setProperty('--result-color', writer.color);
  $('result-tags').replaceChildren(...writer.tags.map(tag => {
    const span = document.createElement('span'); span.textContent = tag; return span;
  }));
  $('dimensions').replaceChildren(...dimensions.map(([left, right], i) => {
    const row = document.createElement('div');
    row.setAttribute('aria-label', `${left}到${right}：${Math.round(profile[i] / 3 * 100)}%`);
    const labels = document.createElement('div'); labels.className = 'dimension-labels';
    const l = document.createElement('span'); l.textContent = left;
    const r = document.createElement('span'); r.textContent = right; labels.append(l, r);
    const track = document.createElement('div'); track.className = 'dimension-track';
    const dot = document.createElement('div'); dot.className = 'dimension-dot'; dot.style.left = `${profile[i] / 3 * 100}%`;
    track.append(dot); row.append(labels, track); return row;
  }));
  show('result');
  $('result-title').focus({ preventScroll: true });
}
function toast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message; $('toast').hidden = false;
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2800);
}
function openShareDialog() {
  $('share-url').value = location.href;
  $('share-dialog').showModal();
  $('share-url').focus(); $('share-url').select();
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href);
    toast('结果链接已复制，把这一页分享给朋友吧');
    return true;
  } catch { return false; }
}
$('start').addEventListener('click', start);
$('restart').addEventListener('click', start);
$('back').addEventListener('click', () => { if (current > 0) { current--; renderQuestion(); } });
$('exit').addEventListener('click', () => { clearHash(); show('home'); $('start').focus({ preventScroll: true }); });
$('share').addEventListener('click', async () => {
  if (navigator.share) {
    try { await navigator.share({ title: `我的作家气质是${getResult(answers).writer.name} · 字里行间`, url: location.href }); return; }
    catch (error) { if (error.name === 'AbortError') return; }
  }
  if (!await copyLink()) openShareDialog();
});
$('copy-url').addEventListener('click', async () => {
  if (await copyLink()) $('share-dialog').close();
  else { $('share-url').focus(); $('share-url').select(); toast('请长按或使用浏览器复制已选中的链接'); }
});
function restoreFromHash() {
  const restored = parseAnswers(location.hash);
  if (restored) { answers = restored; renderResult(); }
  else if (view === 'result') show('home');
}
window.addEventListener('hashchange', restoreFromHash);
restoreFromHash();
