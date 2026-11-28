/* ================= Build Vault logic ================= */
var STORAGE_KEY = 'braide-build-vault';

var GRADIENTS = {
  g1: 'linear-gradient(135deg,#7c5cff,#22d3ee)',
  g2: 'linear-gradient(135deg,#a855f7,#7c5cff)',
  g3: 'linear-gradient(135deg,#0ea5e9,#22d3ee)',
  g4: 'linear-gradient(135deg,#334155,#0f172a)'
};

var STATUS = {
  live: { cls:'b-live', label:'Live' },
  dev:  { cls:'b-dev',  label:'In Development' },
  plan: { cls:'b-plan', label:'Planned' }
};

/* First-run starter builds — edit or delete these any time */
var STARTER_BUILDS = [
  { title:"Personal Portfolio & Build Vault", cat:"Personal Project", status:"live",
    stack:["HTML","CSS","JavaScript"], sum:"This very site — my corner of the internet where all my builds live.",
    notes:"", live:"", repo:"", cover:"", grad:"g1", pin:true },
  { title:"Client Business Website", cat:"Client Website", status:"dev",
    stack:["HTML","CSS","JavaScript"], sum:"Placeholder — swap in a real client project once it ships.",
    notes:"", live:"", repo:"", cover:"", grad:"g2", pin:false }
];

function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}

function loadBuilds(){
  try{
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  }catch(e){}
  return null;
}

function saveBuilds(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(builds)); }catch(e){}
}

var builds = loadBuilds();
if (!builds){ builds = STARTER_BUILDS.slice(); saveBuilds(); }

function renderBuilds(){
  var grid = document.getElementById('buildGrid');
  document.getElementById('buildCount').textContent = builds.length;
  grid.innerHTML = '';

  if (!builds.length){
    grid.innerHTML = '<p class="empty">Your vault is empty — tap “＋ Add New Build” to add your first project.</p>';
    return;
  }

  /* featured builds float to the front */
  var order = builds.map(function(b,i){ return {b:b, i:i}; })
                    .sort(function(x,y){ return (y.b.pin?1:0) - (x.b.pin?1:0); });

  order.forEach(function(item){
    var b = item.b, i = item.i;
    var st = STATUS[b.status] || STATUS.dev;
    var coverStyle = b.cover
      ? 'background-image:url("' + esc(b.cover) + '");background-size:cover;background-position:center;'
      : 'background:' + (GRADIENTS[b.grad] || GRADIENTS.g1) + ';';

    var chips = (b.stack || []).map(function(t){ return '<span class="chip">' + esc(t) + '</span>'; }).join('');

    var links = '';
    if (b.live) links += '<a href="' + esc(b.live) + '" target="_blank" rel="noopener">Live →</a>';
    if (b.repo) links += '<a href="' + esc(b.repo) + '" target="_blank" rel="noopener">Code →</a>';

    var card = document.createElement('article');
    card.className = 'card';
    card.innerHTML =
      '<div class="cover" style="' + coverStyle + '">' +
        (b.cover ? '' : '<span class="initial">' + esc((b.title || '?').trim().charAt(0).toUpperCase()) + '</span>') +
        '<span class="badge ' + st.cls + '">' + st.label + '</span>' +
        (b.pin ? '<span class="star" title="Featured build">★</span>' : '') +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-cat">' + esc(b.cat) + '</p>' +
        '<h3 class="card-title">' + esc(b.title) + '</h3>' +
        '<p class="card-sum">' + esc(b.sum || b.notes || '') + '</p>' +
        (chips ? '<div class="chips">' + chips + '</div>' : '') +
        '<div class="card-links">' + links +
          '<button class="del" data-del="' + i + '" title="Remove from vault">Remove</button>' +
        '</div>' +
      '</div>';
    grid.appendChild(card);
  });
}

/* remove a build */
document.getElementById('buildGrid').addEventListener('click', function(e){
  var btn = e.target.closest('[data-del]');
  if (!btn) return;
  var i = parseInt(btn.getAttribute('data-del'), 10);
  if (confirm('Remove "' + builds[i].title + '" from the vault?')){
    builds.splice(i, 1);
    saveBuilds();
    renderBuilds();
  }
});

/* modal open / close */
function openModal(){ document.body.classList.add('modal-open'); }
function closeModal(){
  document.body.classList.remove('modal-open');
  document.getElementById('buildForm').reset();
}
document.getElementById('openModal').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelModal').addEventListener('click', closeModal);
document.getElementById('overlay').addEventListener('click', function(e){
  if (e.target === this) closeModal();
});

/* save a new build */
document.getElementById('buildForm').addEventListener('submit', function(e){
  e.preventDefault();
  var stack = document.getElementById('f-stack').value
    .split(',').map(function(s){ return s.trim(); }).filter(Boolean);

  builds.push({
    title:  document.getElementById('f-title').value.trim(),
    cat:    document.getElementById('f-cat').value,
    status: document.getElementById('f-status').value,
    stack:  stack,
    sum:    document.getElementById('f-sum').value.trim(),
    notes:  document.getElementById('f-notes').value.trim(),
    live:   document.getElementById('f-live').value.trim(),
    repo:   document.getElementById('f-repo').value.trim(),
    cover:  document.getElementById('f-cover').value.trim(),
    grad:   document.getElementById('f-grad').value,
    pin:    document.getElementById('f-pin').checked
  });

  saveBuilds();
  renderBuilds();
  closeModal();
});

/* ================= Mobile menu ================= */
var navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', function(){
  document.body.classList.toggle('nav-open');
  navToggle.textContent = document.body.classList.contains('nav-open') ? '✕' : '☰';
});
document.querySelectorAll('#siteNav a').forEach(function(a){
  a.addEventListener('click', function(){
    document.body.classList.remove('nav-open');
    navToggle.textContent = '☰';
  });
});

/* first paint */
renderBuilds();
