const CALC_URLS = {
  graphing:     'https://www.desmos.com/calculator',
  scientific:   'https://www.desmos.com/scientific',
  fourfunction: 'https://www.desmos.com/fourfunction',
};

const frame = document.getElementById('desmos-frame');
const container = document.getElementById('calc-container');

function showLoader() {
  let loader = document.getElementById('loader');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = '<div class="spinner"></div><p>Loading Desmos…</p>';
    container.appendChild(loader);
  }
  loader.classList.remove('hidden');
}

function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
}

function loadCalc(type) {
  showLoader();
  frame.src = CALC_URLS[type];
}

frame.addEventListener('load', () => {
  if (frame.src && frame.src !== 'about:blank') {
    hideLoader();
  }
});

document.querySelectorAll('.calc-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('active')) return;
    document.querySelectorAll('.calc-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    loadCalc(btn.dataset.type);
  });
});

// Start with graphing calculator
loadCalc('graphing');
