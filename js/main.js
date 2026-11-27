'use strict';

function normalizar(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const sinaisNaoApto = [
  'bagunc', 'complicad', 'caotic', 'corrid',
  'sem tempo', 'nao tenho tempo',
  'nao consigo ficar', 'nao posso ficar', 'nao tenho como ficar',
  'viajo muito', 'nunca estou em casa', 'fico fora o dia todo'
];

const sinaisApto = [
  'tranquil', 'organizad', 'estavel', 'calma',
  'trabalho em casa', 'home office', 'homeoffice',
  'tenho tempo', 'sempre em casa', 'fico em casa',
  'quintal', 'passear', 'passeio', 'ja tive', 'tenho experiencia',
  'moro com a familia', 'familia toda'
];

const negacoes = ['nao e ', 'nao esta ', 'nada ', 'nunca foi ', 'longe de ser '];

function temNegacaoAntes(t, palavra) {
  const i = t.indexOf(palavra);
  if (i === -1) return false;
  const trecho = t.slice(Math.max(0, i - 15), i);
  return negacoes.some(n => trecho.includes(n));
}

function avaliarRotina(texto) {
  const t = normalizar(texto);
  const negativo = sinaisNaoApto.find(p => t.includes(p));
  const positivo = sinaisApto.find(p => t.includes(p));

  if (negativo && temNegacaoAntes(t, negativo)) return 'apto';
  if (positivo && temNegacaoAntes(t, positivo)) return 'nao_apto';

  if (negativo) return 'nao_apto';
  if (positivo) return 'apto';
  return 'neutro';
}

const respostasBot = {
  nao_apto: 'Obrigado por ser sincero(a)! 💛 Pelo que você contou, neste momento sua rotina não é a ideal para receber um companheiro, porque os cães precisam de tempo, atenção e uma rotina estável. Por isso não vamos seguir com a adoção agora. Isso não é um "não" para sempre: se sua rotina mudar, você pode tentar de novo. 🐾',
  apto: 'Que ótimo! 🐶 Pelo que você contou, sua rotina combina com a chegada de um companheiro. Quer agendar uma visita para conhecer o pet?',
  neutro: 'Obrigado por contar! Para eu entender melhor, me conte: quantas horas por dia a casa fica com alguém presente, e quem mora com você? 🐾',
  ja_nao_apto: 'Seu pedido está encerrado por enquanto. Quando sua rotina mudar, é só começar uma nova adoção. 💛'
};

function route() {
  const [name, arg] = (location.hash.replace('#', '') || 'inicio').split('/');
  const view = pages[name] ? name : 'inicio';
  document.body.classList.toggle('auth', view === 'login');
  app.innerHTML = pages[view](arg);
  const active = view === 'animal' ? 'animais' : view;
  $$('[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === active));
  $('#sidebar').classList.remove('open');
  $('#scrim').classList.remove('show');
  $('#userMenu').hidden = true;
  window.scrollTo({ top: 0 });
  $('#globalSearch').value = filters.q;
}
window.addEventListener('hashchange', route);

function refreshResults() {
  const box = $('#results');
  if (box) box.innerHTML = gridHTML(ANIMALS.filter(matches));
}

function refreshUser() {
  const n = (profile.name || 'Usuario').trim();
  $('#userName').textContent = n.split(' ')[0];
  $('#avatarLetter').textContent = n.charAt(0).toUpperCase();
}

document.addEventListener('error', e => {
  if (e.target.matches && e.target.matches('img[data-fallback]')) e.target.remove();
}, true);

document.addEventListener('click', e => {
  const t = e.target.closest('button, a');
  if (!t) return;
  const d = t.dataset;

  if (d.fav) {
    toggleFav(d.fav);
    if (['favoritos', 'animal', 'perfil', 'adocao'].includes(curRoute())) route(); else refreshResults();
  }
  else if (d.clear !== undefined) { filters = { q: '', size: '', group: '', sex: '' }; route(); }
  else if (d.adopt) { adoption = { ...NEW_ADOPTION(), pet: d.adopt }; saveAdoption(); location.hash = '#adocao'; }
  else if (d.pick) { adoption.pet = d.pick; saveAdoption(); route(); }
  else if (d.repick !== undefined) { adoption.pet = null; saveAdoption(); route(); }
  else if (d.next !== undefined) {
    if (adoption.status === 'nao_apto') toast('Por enquanto não é possível seguir com a adoção');
    else if (adoption.step < 4) { adoption.step++; saveAdoption(); route(); }
  }
  else if (d.prev !== undefined) { if (adoption.step > 1) { adoption.step--; saveAdoption(); route(); } }
  else if (d.visit !== undefined) {
    if (adoption.status === 'nao_apto') toast('Por enquanto não é possível agendar a visita');
    else { adoption.visit = !adoption.visit; saveAdoption(); toast(adoption.visit ? 'Visita agendada' : 'Visita cancelada'); route(); }
  }
  else if (d.restart !== undefined) { adoption = NEW_ADOPTION(); saveAdoption(); location.hash = '#inicio'; }
  else if (d.term !== undefined) {
    const pet = byId(adoption.pet);
    const txt = `TERMO DE RESPONSABILIDADE DE ADOÇÃO\n\nAdotante: ${adoption.form.name || profile.name}\nAnimal: ${pet ? pet.name : '-'}\n\nMe comprometo a cuidar do animal com carinho, alimentação e atendimento veterinário, e a nunca abandoná-lo.`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
    a.download = 'termo-de-adocao.txt'; a.click(); URL.revokeObjectURL(a.href);
  }
  else if (d.cfg) { app.innerHTML = pages.config(d.cfg); }
  else if (d.help) { app.innerHTML = pages.ajuda(d.help); }
  else if (d.pass !== undefined) toast('Enviamos um link para redefinir sua senha por e-mail');
  else if (d.contact !== undefined) toast('Mensagem enviada. Respondemos em até 1 dia útil');
  else if (d.google !== undefined) toast('Login com Google não está disponível nesta demonstração');
  else if (d.forgot !== undefined) toast('Enviaremos um link de recuperação para o seu e-mail');
  else if (d.business !== undefined) toast('Cadastro de ONGs em breve');
  else if (d.delete !== undefined) {
    if (confirm('Excluir sua conta? Esta ação não pode ser desfeita.')) {
      try { localStorage.clear(); } catch (err) {}
      toast('Conta excluída'); setTimeout(() => { location.hash = '#login'; location.reload(); }, 900);
    }
  }
  else if (d.langSave !== undefined) {
    const v = $('input[name=lang]:checked');
    if (v) { settings.lang = v.value; store.set('settings', settings); toast('Idioma salvo'); }
  }

  if (t.id === 'burger') { $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); }
  if (t.id === 'userBtn') { const m = $('#userMenu'); m.hidden = !m.hidden; t.setAttribute('aria-expanded', String(!m.hidden)); }
  else if (!e.target.closest('#userMenu')) $('#userMenu').hidden = true;
  if (t.id === 'bell') { t.classList.add('read'); toast('Você não tem novas notificações'); }
});

$('#scrim').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#userMenu').hidden = true; $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;

  if (f.id === 'filterForm') {
    const fd = new FormData(f);
    filters.size = fd.get('size'); filters.group = fd.get('group'); filters.sex = fd.get('sex');
    refreshResults();
  }
  else if (f.id === 'loginForm') {
    const user = f.elements.user.value.trim(); const pass = f.elements.pass.value;
    const err = $('#loginErr');
    if (!user || pass.length < 4) { err.textContent = !user ? 'Informe seu e-mail ou telefone.' : 'A senha precisa ter pelo menos 4 caracteres.'; return; }
    if (user.includes('@')) { profile.email = user; if (profile.name === 'Usuario') profile.name = user.split('@')[0]; store.set('profile', profile); }
    refreshUser(); toast('Bem-vindo de volta!'); location.hash = '#inicio';
  }
  else if (f.id === 'adoptForm') {
    if (!validate(f, [RULES.name, RULES.email, RULES.phone, RULES.why])) return;
    adoption.form = Object.fromEntries(new FormData(f)); adoption.step = 3; saveAdoption(); route();
  }
  else if (f.id === 'accountForm') {
    if (!validate(f, [RULES.name])) return;
    profile = { ...profile, ...Object.fromEntries(new FormData(f)) }; store.set('profile', profile);
    refreshUser(); toast('Alterações salvas');
  }
  else if (f.id === 'chatForm') {
    const text = f.elements.m.value.trim(); if (!text) return;
    if (!adoption.chat.length) adoption.chat.push({ me: false, t: 'Oi! Recebemos seu formulário. Como é a rotina da sua casa?' });
    adoption.chat.push({ me: true, t: text }); saveAdoption(); route();

    const atual = adoption;
    setTimeout(() => {
      if (atual !== adoption) return;

      let resposta;
      if (adoption.status === 'nao_apto') {
        resposta = respostasBot.ja_nao_apto;
      } else {
        const resultado = avaliarRotina(text);
        resposta = respostasBot[resultado];
        if (resultado !== 'neutro') adoption.status = resultado;
      }

      adoption.chat.push({ me: false, t: resposta });
      saveAdoption();
      if (curRoute() === 'adocao' && adoption.step === 3) route();
    }, 1200);
  }
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.set) { settings[el.dataset.set] = el.checked; store.set('settings', settings); toast('Preferência atualizada'); }
  if (el.dataset.todo) {
    adoption.todos = el.checked ? [...new Set([...adoption.todos, el.dataset.todo])] : adoption.todos.filter(x => x !== el.dataset.todo);
    saveAdoption();
  }
});

$('#globalSearch').addEventListener('input', e => {
  filters.q = e.target.value;
  if (['inicio', 'animais'].includes(curRoute())) refreshResults();
});
$('#globalSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !['inicio', 'animais'].includes(curRoute())) location.hash = '#animais';
});

refreshUser();
route();
