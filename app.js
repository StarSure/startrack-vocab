'use strict';

const memberKey = 'startrack-vocab.member';
const solvedPrefix = 'startrack-vocab.solved.';
const byId = (id) => document.getElementById(id);
const dialog = byId('story-dialog');
const solved = new Set();
let storageAvailable = true;
let memberIndex = 0;
let queue = [];
let position = 0;
let feedback = null;

function read(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    storageAvailable = false;
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    storageAvailable = false;
  }
}

function updateSaveLabel() {
  byId('storage-status').textContent = storageAvailable
    ? '进度保存在当前浏览器'
    : '浏览器存储不可用，刷新会丢失本次进度';
}

function restoreProgress() {
  const selected = read(memberKey);
  const restoredIndex = members.findIndex((member) => member.name === selected);
  if (restoredIndex !== -1) memberIndex = restoredIndex;

  for (const [word] of words) {
    if (read(solvedPrefix + word) === '1') solved.add(word);
  }
  updateSaveLabel();
}

function selectMember(index) {
  memberIndex = index;
  write(memberKey, members[index].name);
  renderMembers();
  updateSaveLabel();
}

function renderMembers() {
  const selected = members[memberIndex];
  document.documentElement.style.setProperty('--accent', selected.accent);
  document.documentElement.style.setProperty('--wash', selected.wash);
  byId('current-member').textContent = selected.name;

  for (const [index, button] of [...byId('members').children].entries()) {
    button.setAttribute('aria-pressed', String(index === memberIndex));
  }
}

function mountMembers() {
  for (const [index, member] of members.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'member';
    button.style.setProperty('--member-accent', member.accent);
    button.style.setProperty('--member-wash', member.wash);
    button.innerHTML = `<span class="member-mark" aria-hidden="true">${member.mark}</span><span>${member.name}</span>`;
    button.addEventListener('click', () => selectMember(index));
    byId('members').append(button);
  }
}

function startRound(review = false) {
  queue = review ? words : words.filter(([word]) => !solved.has(word));
  position = 0;
  feedback = null;
  renderQuestion();
}

function optionsFor(word) {
  const index = words.indexOf(word);
  const samePartOfSpeech = words.filter((item) => item !== word && item[1] === word[1]);
  const options = samePartOfSpeech.filter((_, offset) => (offset + index) % 2 === 0);
  const ordered = [...options, ...samePartOfSpeech.filter((item) => !options.includes(item))];
  const distractors = Array.from({ length: 3 }, (_, offset) => ordered[(index + offset) % ordered.length][2]);
  distractors.splice((index * 7 + 2) % 4, 0, word[2]);
  return distractors;
}

function renderQuestion() {
  const root = byId('question');
  const current = queue[position];
  if (!current) {
    const complete = solved.size === words.length;
    root.innerHTML = `<div class="completion">
      <h3>${complete ? '词表已完成' : '本轮练习结束'}</h3>
      <p>${complete ? '所有单词都答对过。再练一遍，已解锁的剧情会保留。' : `还有 ${words.length - solved.size} 个词可以继续练习。`}</p>
      <button type="button" class="primary" id="new-round">${complete ? '复习词表' : '练习剩余单词'}</button>
    </div>`;
    byId('new-round').addEventListener('click', () => {
      startRound(complete);
      focusQuestion();
    });
    return;
  }

  const [word, part, meaning, example, translation] = current;
  const options = optionsFor(current);
  root.innerHTML = `<div class="word-main">
      <h3 class="english" lang="en" tabindex="-1">${word}</h3>
      <span class="part" aria-label="词性">${part}</span>
    </div>
    <p class="question-label">选出正确的中文释义</p>
    <div class="choices" role="group" aria-label="答案选项">
      ${options.map((option, index) => {
        const result = feedback && (option === meaning ? ' right' : index === feedback.index ? ' wrong' : '');
        const mark = result === ' right' ? '✓' : result === ' wrong' ? '×' : String.fromCharCode(65 + index);
        return `<button type="button" class="choice${result || ''}" data-choice="${index}" ${feedback ? 'disabled' : ''}>
          <span class="choice-key">${mark}</span><span>${option}</span>
        </button>`;
      }).join('')}
    </div>
    ${feedback ? `<div class="explanation">
      <p><strong>${feedback.correct ? (feedback.credited ? '答对了' : '答对了，已计入进度') : `正确释义为「${meaning}」`}</strong></p>
      <p lang="en">${example}</p><p>${translation}</p>
    </div>` : ''}
    <div class="practice-bottom">
      <span class="muted">第 ${position + 1} / ${queue.length} 题</span>
      <button type="button" id="next-word" class="primary" ${feedback ? '' : 'disabled'}>${position + 1 === queue.length ? '完成本轮' : '下一词'} <span aria-hidden="true">→</span></button>
    </div>`;

  for (const button of root.querySelectorAll('[data-choice]')) {
    const index = Number(button.dataset.choice);
    button.addEventListener('click', () => submitAnswer(index, options[index] === meaning));
  }
  byId('next-word').addEventListener('click', () => {
    if (!feedback) return;
    position += 1;
    feedback = null;
    byId('answer-status').textContent = '';
    renderQuestion();
    focusQuestion();
  });
}

function focusQuestion() {
  const target = byId('question').querySelector('h3[tabindex], button');
  target?.focus({ preventScroll: true });
}

function submitAnswer(index, correct) {
  if (feedback) return;
  const [word, , meaning] = queue[position];
  const credited = correct && !solved.has(word) && read(solvedPrefix + word) !== '1';
  feedback = { index, correct, credited };
  if (correct) {
    solved.add(word);
    if (credited) write(solvedPrefix + word, '1');
  }

  byId('answer-status').textContent = correct ? '答对了' : `正确释义为「${meaning}」`;
  updateSaveLabel();
  renderProgress();
  renderQuestion();
  byId('next-word').focus({ preventScroll: true });
}

function renderProgress() {
  const count = solved.size;
  byId('header-count').textContent = count;
  byId('word-count').textContent = `${count} / ${words.length} 已答对`;
  const next = chapters.find(({ need }) => need > count);
  byId('story-progress').textContent = next ? `距解锁下一章还有 ${next.need - count} 个新词` : '全篇已解锁';
  byId('chapters').replaceChildren(...chapters.map((chapter, index) => {
    const unlocked = count >= chapter.need;
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chapter';
    button.disabled = !unlocked;
    button.innerHTML = `<span class="chapter-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="chapter-name">${chapter.title}</span>
      <span class="chapter-state">${unlocked ? '阅读 →' : `${chapter.need} 词解锁`}</span>`;
    if (unlocked) button.addEventListener('click', () => openChapter(chapter, index));
    item.append(button);
    return item;
  }));
}

function openChapter(chapter, index) {
  if (solved.size < chapter.need) return;
  byId('chapter-number').textContent = `夜班车来信 · 第 ${index + 1} 章`;
  byId('chapter-title').textContent = chapter.title;
  byId('chapter-text').replaceChildren(...chapter.body.map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
}

byId('close-story').addEventListener('click', () => dialog.close());

window.addEventListener('storage', (event) => {
  if (event.key === memberKey) {
    const index = members.findIndex((member) => member.name === event.newValue);
    if (index !== -1) memberIndex = index;
    renderMembers();
  } else if (event.key === null || event.key.startsWith(solvedPrefix)) {
    solved.clear();
    restoreProgress();
    renderProgress();
  }
});

restoreProgress();
mountMembers();
renderMembers();
renderProgress();
startRound();
