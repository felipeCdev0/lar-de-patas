'use strict';

const store = {
  get(k, d) { try { const v = localStorage.getItem('ldp_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ldp_' + k, JSON.stringify(v)); } catch (e) {} }
};

const NEW_ADOPTION = () => ({ step: 1, pet: 'thor', form: {}, todos: [], chat: [], visit: false });

let favs = store.get('favs', ['thor', 'mingau', 'luna', 'pretinha']);
let profile = store.get('profile', { name: 'Usuario', email: '', phone: '', city: '' });
let settings = store.get('settings', { notifNew: true, notifStatus: true, notifEmail: false, notifVisit: true, twoFA: false, loginAlert: true, visible: true, lang: 'pt-BR' });
let adoption = store.get('adoption', NEW_ADOPTION());
let filters = { q: '', size: '', group: '', sex: '' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (id, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const byId = id => ANIMALS.find(a => a.id === id);
const curRoute = () => (location.hash.replace('#', '') || 'inicio').split('/')[0];

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}

function saveAdoption() { store.set('adoption', adoption); }

function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  store.set('favs', favs);
  toast(favs.includes(id) ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
}

function matches(a) {
  const q = filters.q.trim().toLowerCase();
  if (q && !(`${a.name} ${a.species} ${a.breed} ${a.about} ${a.tags.join(' ')} ${a.sex} ${a.size}`.toLowerCase().includes(q))) return false;
  if (filters.size && a.size !== filters.size) return false;
  if (filters.group && a.group !== filters.group) return false;
  if (filters.sex && a.sex !== filters.sex) return false;
  return true;
}

function validate(form, rules) {
  let ok = true;
  $$('.field', form).forEach(f => f.classList.remove('invalid'));
  $$('.err', form).forEach(e => { e.textContent = ''; });
  for (const [name, test, msg] of rules) {
    const el = form.elements[name]; const val = el.value.trim();
    if (!test(val)) { ok = false; const f = el.closest('.field'); f.classList.add('invalid'); $('.err', f).textContent = msg; }
  }
  return ok;
}
const RULES = {
  name: ['name', v => v.length >= 3, 'Informe seu nome completo.'],
  email: ['email', v => /^\S+@\S+\.\S+$/.test(v), 'Informe um e-mail válido.'],
  phone: ['phone', v => v.replace(/\D/g, '').length >= 10, 'Informe um telefone com DDD.'],
  why: ['why', v => v.length >= 10, 'Conte um pouco mais (mínimo 10 caracteres).']
};
