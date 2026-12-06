(() => {
  const links = [...document.querySelectorAll('[data-founder-jump] a')];
  function updateCurrentSection() {
    for (const link of links) {
      if (link.hash === window.location.hash) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
  window.addEventListener('hashchange', updateCurrentSection);
  updateCurrentSection();

  const recognition = document.querySelector('[data-founder-recognition]');
  const controls = recognition.querySelector('[data-recognition-controls]');
  const buttons = [...controls.querySelectorAll('[data-recognition-filter]')];
  const items = [...recognition.querySelectorAll('[data-recognition-tags]')];
  const status = controls.querySelector('[data-recognition-count]');

  function showRecognition(category) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.recognitionFilter === category));
    }

    let visibleCount = 0;
    for (const item of items) {
      const matches = category === 'all' || item.dataset.recognitionTags.split(' ').includes(category);
      item.hidden = !matches;
      visibleCount += Number(matches);
    }
    status.textContent = `Showing ${visibleCount} of ${items.length}`;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => showRecognition(button.dataset.recognitionFilter));
  }
  showRecognition('all');
  controls.hidden = false;

  const assignments = [...document.querySelectorAll('.founder-assignment')];
  let closedBeforePrint = [];
  window.addEventListener('beforeprint', () => {
    closedBeforePrint = assignments.filter(assignment => !assignment.open);
    for (const assignment of closedBeforePrint) assignment.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const assignment of closedBeforePrint) assignment.open = false;
    closedBeforePrint = [];
  });
})();
