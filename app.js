'use strict';

const view = document.querySelector('#view');
const toggle = document.querySelector('#sound-toggle');
const storageNote = document.querySelector('#storage-note');
const storageKey = 'tainan-heritage-field-trip-v1';
const state = { visits: {}, gift: null, zhuyin: true };

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const station of stations) {
    const visit = saved?.visits?.[station.id];
    state.visits[station.id] = { observed: visit?.observed === true, answered: visit?.answered === true };
  }
  state.gift = gifts.some(gift => gift.id === saved?.gift) ? saved.gift : null;
  state.zhuyin = saved?.zhuyin !== false;
} catch {
  for (const station of stations) state.visits[station.id] = { observed: false, answered: false };
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageNote.hidden = false;
  }
}

// The markup comes exclusively from the curated text in this project.
function ruby(text) {
  return text.replace(/\{([^|{}]+)\|([^{}]+)\}/g, (_, word, sounds) => {
    return '<ruby>' + [...word].map((character, index) =>
      `${character}<rt>${sounds.split(' ')[index]}</rt>`).join('') + '</ruby>';
  });
}

function complete(id) {
  const visit = state.visits[id];
  return visit.observed && visit.answered;
}

function completedCount() {
  return stations.filter(station => complete(station.id)).length;
}

function paintToggle() {
  document.body.classList.toggle('hide-zhuyin', !state.zhuyin);
  toggle.setAttribute('aria-pressed', String(state.zhuyin));
  toggle.textContent = state.zhuyin ? '注音：開' : '注音：關';
}

function photoCredit(station) {
  const note = station.id === 'hall' ? '縮小版' : '原圖';
  return `<a href="${station.photoSource}">${station.author}</a> · <a href="https://creativecommons.org/licenses/by-sa/${station.license}/">CC BY-SA ${station.license}</a> · ${note}`;
}

function home() {
  const count = completedCount();
  return `
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <h1 id="page-title" tabindex="-1">${ruby('臺南{古蹟|ㄍㄨˇ ㄐㄧ}')}<br>${ruby('{探險隊|ㄊㄢˋ ㄒㄧㄢˇ ㄉㄨㄟˋ}')}<span class="spark" aria-hidden="true">✦</span></h1>
        <p>${ruby('帶著好奇心出發！讀故事、找線索，集滿三個{印章|ㄧㄣˋ ㄓㄤ}就能選一份禮物。')}</p>
        <a class="button primary" href="#stations">開始探險 <span aria-hidden="true">↘</span></a>
      </div>
      <div class="passport">
        <p class="passport-label">我的探險護照</p>
        <p class="count"><strong>${count}</strong> / ${stations.length} 站</p>
        <ul class="stamps" aria-label="各站完成進度">
          ${stations.map((station, index) => `<li class="${station.color} ${complete(station.id) ? 'stamped' : ''}"><span aria-hidden="true">${complete(station.id) ? station.icon : index + 1}</span><span class="sr-only">第 ${index + 1} 站${complete(station.id) ? '已完成' : '待完成'}</span></li>`).join('')}
        </ul>
        <a class="passport-link" href="#gifts">${state.gift ? '查看我的禮物' : '前往禮物站'} <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <section aria-labelledby="stations" class="station-list">
      <h2 id="stations" tabindex="-1">選一站出發</h2>
      <div class="grid">${stations.map((station, index) => `
        <article class="card ${station.color}">
          <div class="card-photo"><img src="assets/${station.id}.jpg" alt="${station.photoAlt}"><span class="tag">第 ${index + 1} 站</span></div>
          <div class="card-body">
            <h3>${ruby(station.name)}</h3>
            <p>${ruby(station.hook)}</p>
            <a class="button station-link" href="#${station.id}" aria-label="${complete(station.id) ? '重看' : '前往'}第 ${index + 1} 站">${complete(station.id) ? '✓ 已集章，重看故事' : '出發 <span aria-hidden="true">→</span>'}</a>
          </div>
        </article>`).join('')}</div>
    </section>`;
}

function stationPage(station) {
  const visit = state.visits[station.id];
  const index = stations.indexOf(station);
  return `
    <a class="back" href="#stations">← 回到古蹟列表</a>
    <section class="station-banner ${station.color}">
      <div><p class="eyebrow">第 ${index + 1} 站</p><h1 id="page-title" tabindex="-1">${ruby(station.name)}</h1><p>${station.place}</p></div>
      <span class="station-icon" aria-hidden="true">${station.icon}</span>
    </section>
    <div class="station-layout">
      <div>
        <figure class="photo"><img src="assets/${station.id}.jpg" alt="${station.photoAlt}"><figcaption>${photoCredit(station)}</figcaption></figure>
        <section class="panel story"><h2>${ruby('{聽故事|ㄊㄧㄥ ㄍㄨˋ ㄕˋ}')}</h2><p>${ruby(station.story)}</p></section>
      </div>
      <div>
        <section class="panel task ${station.color}">
          <h2>${ruby('現場{找線索|ㄓㄠˇ ㄒㄧㄢˋ ㄙㄨㄛˇ}')}</h2>
          <p>${ruby(station.task)}</p>
          <label class="check"><input type="checkbox" id="observation" ${visit.observed ? 'checked' : ''}><span>${ruby(station.check)}</span></label>
        </section>
        <section class="panel quiz">
          <h2>${ruby('{動腦|ㄉㄨㄥˋ ㄋㄠˇ}小測驗')}</h2>
          <fieldset><legend>${ruby(station.question)}</legend>
          ${station.options.map((option, optionIndex) => `<button type="button" class="option" data-answer="${optionIndex}" ${visit.answered ? 'disabled' : ''} ${visit.answered && optionIndex === station.answer ? 'data-correct="true"' : ''}>${ruby(option)}</button>`).join('')}
          </fieldset>
          <p id="feedback" class="feedback" role="status">${visit.answered ? ruby(station.feedback) : ''}</p>
        </section>
        <div class="station-result" id="station-result" aria-live="polite">${stationResult(station)}</div>
      </div>
    </div>`;
}

function stationResult(station) {
  if (!complete(station.id)) return '<p>完成觀察並答對小測驗，就能集章。</p>';
  const next = stations.find(item => !complete(item.id));
  return `<p>✓ ${ruby('這一站{集章|ㄐㄧˊ ㄓㄤ}成功！')}</p>
    <a class="button primary" href="#${next ? next.id : 'gifts'}">${next ? '前往下一個未完成的古蹟' : '選我的禮物'} <span aria-hidden="true">→</span></a>`;
}

function giftPage() {
  const count = completedCount();
  const unlocked = count === stations.length;
  const chosen = unlocked ? gifts.find(gift => gift.id === state.gift) : null;
  return `
    <a class="back" href="#home">← 回探險護照</a>
    <section class="station-banner gold"><div><p class="eyebrow">集章進度 ${count} / ${stations.length}</p><h1 id="page-title" tabindex="-1">${ruby('平安{禮物|ㄌㄧˇ ㄨˋ}站')}</h1>
    <p>${unlocked ? '三站完成！挑一份你最喜歡的小禮物。' : '集滿三個印章，就能在這裡選一份禮物。'}</p></div><span class="station-icon" aria-hidden="true">🎁</span></section>
    <div class="grid gifts">${gifts.map(gift => `
      <article class="card gift ${gift.color}">
        <div class="gift-icon" aria-hidden="true">${gift.icon}</div>
        <h2>${ruby(gift.name)}</h2><p>${gift.description}</p>
        <p class="slogan">${ruby(gift.slogan)}</p>
        <button type="button" class="button station-link" data-gift="${gift.id}" aria-pressed="${chosen?.id === gift.id}" ${unlocked ? '' : 'disabled'}>${chosen?.id === gift.id ? '✓ 已選擇' : unlocked ? '我要選這份' : '集滿後可選擇'}</button>
      </article>`).join('')}</div>
    <p id="gift-status" class="notice" role="status">${unlocked && chosen ? `已記下你選的${ruby(chosen.name)}！請把這個畫面給老師看。` : unlocked ? '選好後，請把畫面給老師看。' : '還有古蹟等著你去探險！'}</p>`;
}

function sourcesPage() {
  return `<a class="back" href="#home">← 回探險護照</a><section class="panel story">
    <h1 id="page-title" tabindex="-1">故事與照片來源</h1>
    ${stations.map(station => `<h2>${ruby(station.name)}</h2><p>史料來源　<a href="${station.storySource}">${station.storySourceLabel}</a></p><p>照片　${station.photoTitle} · ${photoCredit(station)}</p>`).join('')}
  </section>`;
}

function render(moveFocus = false) {
  const route = location.hash.slice(1);
  const station = stations.find(item => item.id === route);
  if (station) view.innerHTML = stationPage(station);
  else if (route === 'gifts') view.innerHTML = giftPage();
  else if (route === 'sources') view.innerHTML = sourcesPage();
  else view.innerHTML = home();

  if (route === 'stations') {
    const heading = document.querySelector('#stations');
    heading.scrollIntoView();
    heading.focus({ preventScroll: true });
  } else if (moveFocus) {
    window.scrollTo(0, 0);
    document.querySelector('#page-title').focus({ preventScroll: true });
  }
}

toggle.addEventListener('click', () => {
  state.zhuyin = !state.zhuyin;
  paintToggle();
  save();
});

view.addEventListener('change', event => {
  if (event.target.id !== 'observation') return;
  const station = stations.find(item => `#${item.id}` === location.hash);
  if (!station) return;
  state.visits[station.id].observed = event.target.checked;
  save();
  document.querySelector('#station-result').innerHTML = stationResult(station);
});

view.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;

  if (button.dataset.gift && completedCount() === stations.length) {
    const gift = gifts.find(item => item.id === button.dataset.gift);
    if (!gift) return;
    state.gift = gift.id;
    save();
    for (const choice of view.querySelectorAll('[data-gift]')) {
      const selected = choice === button;
      choice.setAttribute('aria-pressed', String(selected));
      choice.textContent = selected ? '✓ 已選擇' : '我要選這份';
    }
    document.querySelector('#gift-status').innerHTML = `已記下你選的${ruby(gift.name)}！請把這個畫面給老師看。`;
  }

  if (button.dataset.answer === undefined) return;
  const station = stations.find(item => `#${item.id}` === location.hash);
  if (!station || state.visits[station.id].answered) return;
  const feedback = document.querySelector('#feedback');
  if (Number(button.dataset.answer) !== station.answer) {
    feedback.textContent = '再試一次！可以回頭讀讀故事。';
    button.dataset.tried = 'true';
    return;
  }
  state.visits[station.id].answered = true;
  button.dataset.correct = 'true';
  feedback.innerHTML = ruby(station.feedback);
  for (const option of view.querySelectorAll('[data-answer]')) {
    option.setAttribute('aria-disabled', 'true');
    if (option !== button) option.disabled = true;
  }
  save();
  document.querySelector('#station-result').innerHTML = stationResult(station);
});

window.addEventListener('hashchange', () => render(true));
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
paintToggle();
render();
