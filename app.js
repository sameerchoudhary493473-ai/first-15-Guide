(function () {
  const data = window.GUIDE_DATA;
  const placeById = Object.fromEntries(data.places.map(place => [place.id, place]));
  const taskById = Object.fromEntries(data.tasks.map(task => [task.id, task]));
  const storageKey = 'first15-guide-state';
  let state = {
    screen: 'home',
    currentDay: 1,
    selectedPlace: 'academic-block',
    selectedTask: null,
    previousScreen: 'home',
    query: '',
    completed: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (Number.isInteger(saved.currentDay) && saved.currentDay >= 1 && saved.currentDay <= 15) state.currentDay = saved.currentDay;
    if (Array.isArray(saved.completed)) state.completed = saved.completed.filter(id => Boolean(taskById[id]));
  } catch (error) {
    console.warn('Could not restore saved First 15 Guide progress.', error);
  }

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const taskDone = id => state.completed.includes(id);
  const save = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ currentDay: state.currentDay, completed: state.completed }));
    } catch (error) {
      console.warn('Could not save First 15 Guide progress.', error);
    }
  };
  const tasksForDay = day => data.tasks.filter(task => task.day === day);
  const completedCount = () => state.completed.length;
  const officeForTask = task => data.offices.find(office => office.name === task.office) || {
    name: task.office, description: 'The official university team for this task', phone: task.contact, hours: task.time
  };

  function showScreen(name) {
    state.screen = name;
    document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === `${name}-screen`));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.screen === name));
    if (name === 'home') renderHome();
    if (name === 'find') renderFind();
    if (name === 'plan') renderPlan();
    if (name === 'help') renderHelp();
    if (name === 'lost') renderLost();
    if (name === 'task') renderTaskDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function progressStrip() {
    return `<div class="progress-track" aria-label="${state.currentDay} of 15 days">
      ${Array.from({ length: 15 }, (_, index) => `<span class="progress-segment${index < state.currentDay ? ' done' : ''}"></span>`).join('')}
    </div>`;
  }

  function taskRows(tasks, compact) {
    if (!tasks.length) return '<div class="empty-state">No tasks planned for this day yet.</div>';
    return tasks.map(task => `<div class="task-row${taskDone(task.id) ? ' completed' : ''}" data-task="${task.id}" role="button" tabindex="0" aria-label="View task: ${escapeHtml(task.title)}">
      <button class="check-circle" type="button" data-toggle-task="${task.id}" aria-label="${taskDone(task.id) ? 'Mark incomplete' : 'Mark complete'}">${taskDone(task.id) ? '✓' : ''}</button>
      <div class="task-main"><p class="task-title">${escapeHtml(task.title)}</p><span class="task-meta">${compact ? escapeHtml(placeById[task.placeId].name) : escapeHtml(task.description)}</span></div>
      <span class="task-arrow" aria-hidden="true">›</span>
    </div>`).join('');
  }

  function renderHome() {
    const tasks = tasksForDay(state.currentDay);
    document.getElementById('home-screen').innerHTML = `
      <div class="screen-heading"><div><span class="eyebrow">Your first days, made easier</span><h1 id="home-title">Hey there, new LPUian <span aria-hidden="true">✦</span></h1><p class="subtle">A little guidance goes a long way. You’ve got this.</p></div></div>
      <div class="home-grid">
        <article class="hero-card">
          <span class="eyebrow">Your campus journey</span>
          <div class="hero-number">Day ${state.currentDay}<small>of 15</small></div>
          <p class="hero-copy">${state.currentDay === 1 ? 'First day energy! Let’s get you settled and ready to explore.' : 'One step at a time. Your campus is starting to feel like yours.'}</p>
          ${progressStrip()}
          <div class="progress-caption"><span>${completedCount()} steps checked off</span><span>${15 - state.currentDay} days to go</span></div>
          <a class="hero-link" href="#" data-screen="plan" aria-label="Open your 15 day plan">↗</a>
        </article>
        <article class="welcome-card">
          <div class="welcome-illustration" aria-hidden="true"><span class="sun"></span><span class="hill"></span></div>
          <div><span class="eyebrow">You belong here</span><h2>Make this place yours.</h2><p class="subtle">Find your way, meet your people, and feel at home.</p></div>
          <button class="button" type="button" data-screen="find">Explore campus <span aria-hidden="true">→</span></button>
        </article>
      </div>
      <button class="lost-cta" type="button" data-screen="lost"><span><strong>Not sure where to go?</strong><span>Tell us what you need. We’ll point the way.</span></span><b class="lost-arrow" aria-hidden="true">↗</b></button>
      <div class="content-grid">
        <section class="panel"><div class="panel-heading"><h2>Today’s little checklist</h2><span class="date-pill">DAY ${state.currentDay}</span></div><div class="task-list">${taskRows(tasks, true)}</div><button type="button" class="text-button" data-screen="plan" style="margin-top:15px">See all 15 days →</button></section>
        <section class="panel"><div class="panel-heading"><h2>People who can help</h2><button class="text-button" type="button" data-screen="help">All contacts</button></div><div class="quick-help">
          ${data.offices.slice(0, 3).map(office => `<div class="help-link"><span class="help-icon">${escapeHtml(office.symbol)}</span><span><strong>${escapeHtml(office.name)}</strong><small>${escapeHtml(office.description)}</small></span></div>`).join('')}
        </div></section>
      </div>`;
  }

  function renderFind() {
    const selected = placeById[state.selectedPlace] || data.places[1];
    const matches = state.query.trim()
      ? data.places.filter(place => `${place.name} ${place.category} ${place.landmark}`.toLowerCase().includes(state.query.trim().toLowerCase()))
      : [];
    document.getElementById('find-screen').innerHTML = `
      <div class="screen-heading"><div><span class="eyebrow">Your campus, made simple</span><h1 id="find-title">Where is it?</h1><p class="subtle">Find a place and get there without the guesswork.</p></div></div>
      <div class="search-wrap"><input class="search-input" type="search" value="${escapeHtml(state.query)}" placeholder="Search a place, building or service…" aria-label="Search campus places"></div>
      <div class="chips" aria-label="Popular places">${data.quickSearches.map(chip => `<button class="chip${data.shortcuts[chip] === state.selectedPlace && !state.query ? ' selected' : ''}" type="button" data-place="${data.shortcuts[chip]}">${escapeHtml(chip)}</button>`).join('')}</div>
      <div class="place-layout">
        <div class="map-card"><div class="map-topline"><span></span> LPU CAMPUS · SCHEMATIC</div><div id="map-holder"></div></div>
        <article class="place-detail">
          <div><span class="place-type"><span aria-hidden="true">⌖</span> ${escapeHtml(selected.category)}</span><h2>${escapeHtml(selected.name)}</h2>
            <div class="detail-block"><span class="detail-label">How to get there</span><p>${escapeHtml(selected.directions)}</p></div>
            <div class="detail-block"><span class="detail-label">Nearest landmark</span><p><span class="detail-icon" aria-hidden="true">◇</span>${escapeHtml(selected.landmark)}</p></div>
            <div class="detail-block"><span class="detail-label">Opening hours</span><p><span class="detail-icon" aria-hidden="true">◷</span>${escapeHtml(selected.hours)}</p></div>
          </div>
          <button class="button full" type="button" data-screen="lost">Still need a hand? <span aria-hidden="true">→</span></button>
        </article>
      </div>
      <div class="result-list">${matches.length ? matches.map(place => `<div class="place-result" role="button" tabindex="0" data-place="${place.id}"><span><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.category)} · ${escapeHtml(place.landmark)}</small></span><span aria-hidden="true">›</span></div>`).join('') : state.query.trim() ? '<div class="empty-state">No places found. Try “library”, “hostel” or “help”.</div>' : ''}</div>`;
    window.drawCampusMap(document.getElementById('map-holder'), state.selectedPlace);
  }

  function renderLost() {
    const places = ['academic-block', 'hostel', 'library', 'help-desk'];
    document.getElementById('lost-screen').innerHTML = `
      <div class="screen-heading"><button class="back-button" type="button" data-screen="home">← Back home</button></div>
      <div class="lost-layout">
        <section>
          <article class="lost-card"><span class="eyebrow">No stress. We’ve got you.</span><h1 id="lost-title">Feeling a little lost?</h1><p>It happens to everyone on a new campus. Choose where you’re trying to go and we’ll help you find it.</p><button class="button" type="button" data-screen="find">Open campus map <span aria-hidden="true">→</span></button></article>
          <article class="official-card"><h3>Need a real person?</h3><p>The Student Help Desk is your official first stop for directions and campus questions.</p><a class="button" href="tel:01624520000">Call Student Help Desk <span aria-hidden="true">↗</span></a></article>
        </section>
        <section class="panel"><div class="panel-heading"><h2>Where do you need to go?</h2></div><div class="lost-options">
          ${places.map(id => { const place = placeById[id]; return `<button class="lost-option" type="button" data-place="${id}"><span class="help-icon">${id === 'hostel' ? '⌂' : id === 'library' ? '▤' : id === 'help-desk' ? '?' : '⌖'}</span><span><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.category)}</small></span></button>`; }).join('')}
        </div></section>
      </div>`;
  }

  function renderPlan() {
    const tasks = tasksForDay(state.currentDay);
    const done = tasks.filter(task => taskDone(task.id)).length;
    document.getElementById('plan-screen').innerHTML = `
      <div class="screen-heading"><div><span class="eyebrow">Your gentle little roadmap</span><h1 id="plan-title">Your first 15 days</h1><p class="subtle">No rush. Pick a day, take it one step at a time.</p></div><span class="date-pill">${completedCount()} TASKS DONE</span></div>
      <div class="plan-layout">
        <section class="panel"><div class="panel-heading"><h2>Choose a day</h2></div><div class="day-picker">${Array.from({ length: 15 }, (_, index) => {
          const day = index + 1;
          const dayTasks = tasksForDay(day);
          const allDone = dayTasks.length > 0 && dayTasks.every(task => taskDone(task.id));
          return `<button class="day-button${day === state.currentDay ? ' current' : allDone ? ' past' : ''}" type="button" data-day="${day}"><strong>${day}</strong><small>${allDone ? 'DONE' : day === state.currentDay ? 'TODAY' : `DAY ${day}`}</small></button>`;
        }).join('')}</div></section>
        <section class="day-content"><div class="day-content-head"><div><span class="eyebrow">DAY ${state.currentDay} · YOUR CHECKLIST</span><h2>${state.currentDay === 1 ? 'Start with the essentials' : state.currentDay === 15 ? 'Look how far you’ve come' : 'A couple of helpful next steps'}</h2><p>Complete a task whenever you’re ready. Your progress saves on this device.</p></div><span class="day-progress">${done}/${tasks.length}</span></div>
          <div class="day-tasks">${tasks.length ? tasks.map(task => `<div class="day-task${taskDone(task.id) ? ' completed' : ''}">
            <button class="check-circle" type="button" data-toggle-task="${task.id}" aria-label="${taskDone(task.id) ? 'Mark incomplete' : 'Mark complete'}">${taskDone(task.id) ? '✓' : ''}</button>
            <div class="task-main"><p class="task-title">${escapeHtml(task.title)}</p><span class="task-meta">${escapeHtml(task.description)}</span><br><button class="task-help" type="button" data-task="${task.id}">How do I do this? · ${escapeHtml(task.office)} →</button></div>
          </div>`).join('') : '<div class="empty-state">You’re all caught up for this day. Choose another day when you’re ready.</div>'}</div>
        </section>
      </div>`;
  }

  function renderHelp() {
    document.getElementById('help-screen').innerHTML = `
      <div class="screen-heading"><div><span class="eyebrow">A real person is always okay to ask</span><h1 id="help-title">Who can I ask?</h1><p class="subtle">Start with the official team closest to your question. They’ll guide you to the right person.</p></div></div>
      <div class="content-grid" style="margin-top:0">
        <section class="panel"><div class="panel-heading"><h2>Official campus help</h2><span class="date-pill">LPU CONTACTS</span></div>
          ${data.offices.map(office => `<article class="office-card"><span class="office-badge">${escapeHtml(office.symbol)}</span><span class="office-copy"><strong>${escapeHtml(office.name)}</strong><small>${escapeHtml(office.description)}<br>${escapeHtml(office.hours)}</small></span><a class="call-link" href="tel:${escapeHtml(office.phone.replace(/[^0-9+]/g, ''))}">Call ↗</a></article>`).join('')}
        </section>
        <section><article class="panel"><div class="panel-heading"><h2>Help with a task?</h2></div><p class="subtle">Every step in your first-15 checklist comes with an official contact route.</p>
          <div class="task-list">${data.tasks.slice(0, 5).map(task => `<div class="task-row" data-task="${task.id}" role="button" tabindex="0"><span class="help-icon">→</span><span class="task-main"><span class="task-title">${escapeHtml(task.title)}</span><span class="task-meta">${escapeHtml(task.office)}</span></span><span class="task-arrow">›</span></div>`).join('')}</div>
          <button type="button" class="text-button" data-screen="plan" style="margin-top:15px">See all tasks →</button>
        </article>
        <article class="official-card"><h3>If it feels urgent</h3><p>For immediate safety concerns, contact Campus Security. For a medical emergency, call the Health Centre or local emergency services.</p><a class="button" href="tel:01624520999">Call campus security</a></article></section>
      </div>`;
  }

  function renderTaskDetail() {
    const task = taskById[state.selectedTask];
    if (!task) {
      showScreen(state.previousScreen || 'plan');
      return;
    }
    const place = placeById[task.placeId];
    const office = officeForTask(task);
    document.getElementById('task-screen').innerHTML = `
      <div class="task-screen-card"><button class="back-button" type="button" data-screen="${state.previousScreen}">← Back to ${state.previousScreen === 'plan' ? 'your 15 days' : state.previousScreen === 'help' ? 'help' : 'home'}</button>
      <article class="task-detail-card"><span class="eyebrow">DAY ${task.day} · YOUR FIRST 15</span><h1 id="task-title">${escapeHtml(task.title)}</h1><p>${escapeHtml(task.description)}</p>
        <div class="route-card"><span class="detail-label">Your official route</span><div class="route-step"><b>1</b><span>Go to <strong>${escapeHtml(office.name)}</strong> for this task.</span></div><div class="route-step"><b>2</b><span>Ask for help during <strong>${escapeHtml(task.time)}</strong>.</span></div><div class="route-step"><b>3</b><span>Find them at <strong>${escapeHtml(place.name)}</strong> — ${escapeHtml(place.directions)}</span></div></div>
        <div class="office-card"><span class="office-badge">${escapeHtml(office.symbol || 'i')}</span><span class="office-copy"><strong>${escapeHtml(office.name)}</strong><small>${escapeHtml(office.description)}<br>${escapeHtml(office.hours)}</small></span><a class="call-link" href="tel:${escapeHtml(task.contact.replace(/[^0-9+]/g, ''))}">Call ↗</a></div>
        <button class="button full" type="button" data-toggle-task="${task.id}" style="margin-top:17px">${taskDone(task.id) ? 'Mark as not done' : 'Mark this step complete'} <span aria-hidden="true">${taskDone(task.id) ? '↶' : '✓'}</span></button>
      </article></div>`;
  }

  function openPlace(id) {
    state.selectedPlace = id;
    state.query = '';
    showScreen('find');
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('button, a, [data-task], [data-place]');
    if (!target) return;
    if (target.matches('[data-screen]')) {
      event.preventDefault();
      showScreen(target.dataset.screen);
      return;
    }
    if (target.dataset.toggleTask) {
      event.stopPropagation();
      const id = target.dataset.toggleTask;
      state.completed = taskDone(id) ? state.completed.filter(item => item !== id) : [...state.completed, id];
      save();
      const current = state.screen;
      renderHome();
      renderPlan();
      if (current === 'task') renderTaskDetail();
      const toast = document.querySelector('.completion-toast');
      if (toast) {
        toast.textContent = taskDone(id) ? 'Lovely — that step is checked off.' : 'Step moved back to your list.';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 1800);
      }
      if (current === 'home') renderHome();
      return;
    }
    if (target.dataset.day) {
      state.currentDay = Number(target.dataset.day);
      save();
      renderPlan();
      renderHome();
      return;
    }
    if (target.dataset.place) {
      openPlace(target.dataset.place);
      return;
    }
    if (target.dataset.task) {
      if (!taskById[target.dataset.task]) return;
      state.previousScreen = state.screen;
      state.selectedTask = target.dataset.task;
      showScreen('task');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('[role="button"][data-task], [role="button"][data-place]')) event.target.click();
  });

  document.addEventListener('input', event => {
    if (!event.target.matches('.search-input')) return;
    state.query = event.target.value;
    renderFind();
    const input = document.querySelector('.search-input');
    input.focus();
    input.setSelectionRange(state.query.length, state.query.length);
  });

  document.body.insertAdjacentHTML('beforeend', '<div class="completion-toast" role="status" aria-live="polite"></div>');
  renderHome();
  renderFind();
  renderPlan();
  renderHelp();
  renderLost();
  showScreen('home');
})();
