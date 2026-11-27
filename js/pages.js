'use strict';

const photoHTML = a => `<img src="img/${a.id}.jpg" alt="Foto de ${esc(a.name)}" loading="lazy" data-fallback>`;
const phHTML = () => `<svg class="ph" aria-hidden="true"><use href="#i-paw"/></svg>`;
const favBtn = a => {
  const on = favs.includes(a.id);
  return `<button class="fav ${on ? 'on' : ''}" data-fav="${a.id}" aria-pressed="${on}" aria-label="${on ? 'Remover dos' : 'Adicionar aos'} favoritos">${icon(on ? 'heart-fill' : 'heart')}</button>`;
};

function cardFull(a) {
  return `<article class="card">
    <div class="photo">${phHTML()}${photoHTML(a)}${favBtn(a)}</div>
    <div class="name-row"><h3>${esc(a.name)}</h3><span class="tag">Para adoção</span></div>
    <div class="info">
      <span>${icon('clock')}${esc(a.age)}</span>
      <span>${icon('paw')}${esc(a.breed)}</span>
      <span>${icon('sex')}${esc(a.sex)}</span>
      <span>${icon('size')}${esc(a.size)}</span>
    </div>
    <hr>
    <a class="btn" href="#animal/${a.id}">Conhecer ${icon('arrow')}</a>
  </article>`;
}

function cardCompact(a) {
  return `<article class="card compact">
    <div class="photo">${phHTML()}${photoHTML(a)}</div>
    <div class="body">
      <h3>${esc(a.name)}</h3>
      <p class="meta">${esc(a.species)} • ${esc(a.age)}</p>
      <p class="status">Para adoção</p>
      <a class="btn" href="#animal/${a.id}">Conhecer ${icon('arrow')}</a>
    </div>
  </article>`;
}

const emptyHTML = (msg, cta = '') => `<div class="empty">${icon('paw')}<p>${msg}</p>${cta}</div>`;

function gridHTML(list) {
  return list.length
    ? `<div class="grid">${list.map(cardFull).join('')}</div>`
    : emptyHTML('Nenhum animal encontrado. Tente mudar a busca ou os filtros.', '<button class="btn ghost sm" data-clear>Limpar filtros</button>');
}

function filtersHTML() {
  const opt = (arr, v) => arr.map(([val, lab]) => `<option value="${val}" ${v === val ? 'selected' : ''}>${lab}</option>`).join('');
  return `<form class="filters" id="filterForm">
    <h2>${icon('filter')}Filtrar por</h2>
    <div class="fields">
      <label class="field">Porte<select name="size">${opt([['', 'Todos'], ['Pequeno', 'Pequeno'], ['Médio', 'Médio'], ['Grande', 'Grande']], filters.size)}</select></label>
      <label class="field">Idade<select name="group">${opt([['', 'Todas'], ['filhote', 'Filhote'], ['adulto', 'Adulto'], ['idoso', 'Idoso']], filters.group)}</select></label>
      <label class="field">Sexo<select name="sex">${opt([['', 'Todos'], ['Macho', 'Macho'], ['Fêmea', 'Fêmea']], filters.sex)}</select></label>
    </div>
    <button class="btn" type="submit">${icon('search')}Aplicar filtros</button>
  </form>`;
}

function detailBlock(a, extra = '') {
  const on = favs.includes(a.id);
  const porte = a.size.toLowerCase();
  return `<section class="detail">
    <div class="photo">${phHTML()}${photoHTML(a)}</div>
    <div class="detail-info">
      <h2 class="d-name">${esc(a.name)}</h2>
      <p class="d-line">${esc(a.species)} • ${esc(a.age)} • Porte ${esc(porte)}</p>
      <div class="chips">${a.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      <h3 class="d-about">Sobre ${a.sex === 'Fêmea' ? 'a' : 'o'} ${esc(a.name)}</h3>
      <p class="d-text">${esc(a.about)}</p>
      <div class="d-meta"><span>${esc(a.place)}</span><span>${esc(a.health)}</span></div>
      <div class="actions">
        ${extra}
        <button class="btn ghost" data-fav="${a.id}" aria-pressed="${on}">${icon(on ? 'heart-fill' : 'heart')}${on ? 'Nos favoritos' : 'Favoritar'}</button>
      </div>
    </div>
  </section>`;
}

const pageHead = (t, s) => `<div><h1 class="page-title">${t}</h1>${s ? `<p class="page-sub">${s}</p>` : ''}</div>`;

const pages = {
  inicio() {
    const list = ANIMALS.filter(matches);
    return `<section class="hero">
      <div class="hero-text">
        <div class="hero-title">${icon('paw')}<h1>Encontre seu novo<br>melhor amigo</h1></div>
        <p>Aqui você encontra animais que precisam de um lar, cuidados e muito amor.</p>
      </div>
      <div class="deco" aria-hidden="true">${icon('paw', 'p')}<b>Juntos<br>por eles</b>${icon('heart', 'h')}</div>
      ${filtersHTML()}
    </section>
    <div class="sec-head"><h2>${icon('paw')}Animais em destaque</h2><a class="link" href="#animais">Ver todos ${icon('arrow')}</a></div>
    <div id="results">${gridHTML(list)}</div>`;
  },

  animais() {
    return `${pageHead('Animais', 'Todos os animais que esperam por um lar.')}
    <div class="hero">${filtersHTML()}</div>
    <div id="results">${gridHTML(ANIMALS.filter(matches))}</div>`;
  },

  animal(id) {
    const a = byId(id);
    if (!a) return emptyHTML('Animal não encontrado.', '<a class="btn sm" href="#animais">Ver animais</a>');
    return `${pageHead('Detalhes', 'Conheça melhor seu novo melhor amigo')}
    ${detailBlock(a, `<button class="btn" data-adopt="${a.id}">Quero adotar</button>`)}`;
  },

  favoritos() {
    const list = favs.map(byId).filter(Boolean);
    return `${pageHead('Favoritos', 'Os animais que conquistaram seu coração.')}
    ${list.length ? `<div class="grid">${list.map(cardCompact).join('')}</div>` : emptyHTML('Você ainda não favoritou nenhum animal.', '<a class="btn sm" href="#animais">Encontrar animais</a>')}`;
  },

  perfil() {
    const list = favs.map(byId).filter(Boolean);
    const checks = ['Espécies: cães', 'Porte: pequeno e médio', 'Idade: filhotes e adultos', 'Localização: sua região'];
    return `${pageHead('Perfil', 'Gerencie seus dados e preferências de adoção')}
    <section class="panel profile-top">
      <span class="avatar big">${esc((profile.name || 'U').charAt(0).toUpperCase())}</span>
      <div class="info-col">
        <h2>${esc(profile.name || 'usuario')}</h2>
        <p>${esc(profile.email || 'Seu e-mail')}</p>
        <p>${esc(profile.phone || 'Seu telefone')}</p>
      </div>
      <a class="btn outline sm" href="#config/dados">Editar perfil</a>
    </section>
    <div class="profile-grid">
      <section class="panel"><h2 class="big">Preferências de adoção</h2>
        <ul class="checks">${checks.map(c => `<li>${icon('check')}${c}</li>`).join('')}</ul></section>
      <section class="panel"><h2 class="big">Meus favoritos</h2>
        ${list.length ? `<div class="mini-grid">${list.map(cardCompact).join('')}</div>` : '<p class="page-sub">Você ainda não favoritou ninguém.</p>'}</section>
    </div>`;
  },

  config(sub = 'notificacoes') {
    const items = [['notificacoes', 'Gerenciar notificações'], ['seguranca', 'Segurança e privacidade'], ['dados', 'Dados da conta'], ['idioma', 'Idioma'], ['ajuda', 'Central de Ajuda']];
    const sw = (k, t, d = '') => `<div class="row"><div><strong>${t}</strong>${d ? `<small>${d}</small>` : ''}</div><label class="switch"><input type="checkbox" data-set="${k}" ${settings[k] ? 'checked' : ''} aria-label="${t}"><i></i></label></div>`;
    let body;
    if (sub === 'seguranca') {
      body = `<h2>Segurança e privacidade</h2>
        ${sw('twoFA', 'Verificação em duas etapas')}${sw('loginAlert', 'Alertas de novo login')}${sw('visible', 'Perfil visível para as ONGs')}
        <div class="row"><div><strong>Alterar senha</strong></div><button class="btn ghost sm" data-pass>Alterar</button></div>`;
    } else if (sub === 'dados') {
      body = `<h2>Dados da conta</h2>
        <form class="form" id="accountForm" novalidate>
          <label class="field">Nome completo<input name="name" value="${esc(profile.name)}" placeholder="Digite seu nome completo"><span class="err"></span></label>
          <label class="field">E-mail<input name="email" type="email" value="${esc(profile.email)}" placeholder="Digite seu e-mail"><span class="err"></span></label>
          <label class="field">Telefone<input name="phone" type="tel" value="${esc(profile.phone)}" placeholder="Digite seu telefone"><span class="err"></span></label>
          <label class="field">Cidade<input name="city" value="${esc(profile.city)}" placeholder="Sua cidade"><span class="err"></span></label>
          <div class="actions"><button class="btn" type="submit">Salvar alterações</button><button class="btn ghost" type="button" data-delete>Excluir conta</button></div>
        </form>`;
    } else if (sub === 'idioma') {
      body = `<h2>Idioma</h2>${[['pt-BR', 'Português (Brasil)'], ['en', 'English'], ['es', 'Español']].map(([v, l]) => `<label class="radio"><input type="radio" name="lang" value="${v}" ${settings.lang === v ? 'checked' : ''}>${l}</label>`).join('')}
        <div class="actions" style="margin-top:16px"><button class="btn" data-lang-save>Salvar</button></div>`;
    } else if (sub === 'ajuda') {
      body = `<h2>Central de Ajuda</h2><p class="page-sub">Encontre respostas e fale com a equipe.</p><div class="actions" style="margin-top:14px"><a class="btn" href="#ajuda">Abrir Central de Ajuda</a></div>`;
    } else {
      body = `<h2>Gerenciar notificações</h2>
        ${sw('notifNew', 'Novos animais disponíveis')}${sw('notifStatus', 'Status do meu pedido de adoção')}${sw('notifEmail', 'Novidades por e-mail')}${sw('notifVisit', 'Lembretes de visita')}`;
    }
    return `${pageHead('Configuração')}
    <div class="two"><nav class="side-menu" aria-label="Configuração">${items.map(([k, l]) => `<button data-cfg="${k}" class="${(k === sub || (sub === 'notificacoes' && k === 'notificacoes')) ? 'active' : ''}">${l}</button>`).join('')}</nav>
    <section class="panel">${body}</section></div>`;
  },

  ajuda(sub = 'privacidade') {
    const keys = Object.keys(HELP);
    const [title, qs] = HELP[sub] || HELP.privacidade;
    return `${pageHead('Central de Ajuda')}
    <div class="two"><nav class="side-menu" aria-label="Tópicos de ajuda">${keys.map(k => `<button data-help="${k}" class="${k === sub ? 'active' : ''}">${HELP[k][0]}</button>`).join('')}</nav>
    <section class="panel"><h2>${title}</h2>
      <div class="acc">${qs.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
      <div class="contact"><div><strong>Ainda com dúvida?</strong><small>Nossa equipe responde em até 1 dia útil.</small></div><button class="btn sm" data-contact>Falar com a equipe</button></div>
    </section></div>`;
  },

  sobre() {
    return `${pageHead('Sobre o Lar de Patas', 'Encontre amor em cada patinha.')}
    <section class="panel"><p>O Lar de Patas conecta pessoas a animais que precisam de um lar. Trabalhamos com ONGs parceiras para que cada adoção seja segura, transparente e feita com cuidado.</p></section>
    <div class="grid">${[['Adoção responsável', 'Adotar é um compromisso para toda a vida do animal.'], ['Transparência', 'Informações reais de cada pet, direto das ONGs.'], ['Cuidado', 'Acompanhamos os primeiros dias no novo lar.']].map(([t, d]) => `<div class="panel"><h3>${t}</h3><p class="page-sub">${d}</p></div>`).join('')}</div>
    <div><a class="btn" href="#animais">Conhecer os animais</a></div>`;
  },

  login() {
    return `<div class="login">

      <h1>Login</h1>
      <form id="loginForm" novalidate>
        <label class="login-field">${icon('mail')}<input name="user" placeholder="E-mail ou telefone" autocomplete="username" aria-label="E-mail ou telefone"></label>
        <label class="login-field">${icon('lock')}<input name="pass" type="password" placeholder="Senha" autocomplete="current-password" aria-label="Senha"></label>
        <p class="err login-err" id="loginErr" role="alert"></p>
        <button class="btn login-btn" type="submit">Entrar</button>
      </form>
      <button class="login-link" data-forgot>Esqueci minha senha</button>
      <div class="or"><span>OU</span></div>
      <button class="btn google" data-google><b>G</b>Continuar com Google</button>
      <button class="login-link" data-business>Tem uma ONG? Comece aqui</button>
    </div>`;
  },

  adocao() {
    const s = adoption.step;
    const labels = ['1. Escolha o pet', '2. Formulário', '3. Conversa e análise', '4. Adoção concluída'];
    const stepper = `<div class="steps" aria-label="Etapas da adoção">${labels.map((l, i) => `<div class="step ${i + 1 === s ? 'now' : ''} ${i + 1 < s ? 'done' : ''}" ${i + 1 === s ? 'aria-current="step"' : ''}>${l}</div>`).join('')}</div>`;
    const pet = byId(adoption.pet);
    const nome = pet ? pet.name : 'o pet';
    const art = pet && pet.sex === 'Fêmea' ? 'a' : 'o';
    const miniPet = pet ? `<div class="panel mini"><span class="thumb">${phHTML()}${photoHTML(pet)}</span><div><strong>${esc(pet.name)}</strong><small>${esc(pet.breed.includes('lata') ? 'Vira-lata' : 'Vira-gato')}, ${esc(pet.age)}</small></div></div>` : '';
    let body = '';

    if (s === 1) {
      if (!pet) {
        body = `<section class="panel"><h2>Escolha o pet</h2><p class="page-sub">Quem vai ganhar um lar?</p>
          <div class="pet-pick">${ANIMALS.map(a => `<button data-pick="${a.id}"><div class="photo">${phHTML()}${photoHTML(a)}</div><strong>${esc(a.name)}</strong><small>${esc(a.species)} • ${esc(a.age)}</small></button>`).join('')}</div></section>`;
      } else {
        body = `<div class="sec-title"><h2>Detalhes</h2><p class="page-sub">Conheça melhor seu novo melhor amigo</p></div>
          ${detailBlock(pet, '<button class="btn outline" data-repick>Escolher outro pet</button>')}
          <div class="actions end"><button class="btn" data-next>Próxima etapa</button></div>`;
      }
    } else if (s === 2) {
      const f = adoption.form || {};
      body = `<section class="panel form-panel"><h2 class="big">Formulário de adoção</h2>
        <p class="lead-sm">Conte um pouco sobre você e por que deseja adotar${pet ? ' ' + art + ' ' + esc(nome) : ''}.</p>
        <form class="form" id="adoptForm" novalidate>
          <label class="field">Nome completo<input name="name" value="${esc(f.name || '')}" placeholder="Digite seu nome completo"><span class="err"></span></label>
          <label class="field">E-mail<input name="email" type="email" value="${esc(f.email || '')}" placeholder="Digite seu e-mail"><span class="err"></span></label>
          <label class="field">Telefone<input name="phone" type="tel" value="${esc(f.phone || '')}" placeholder="Digite seu telefone"><span class="err"></span></label>
          <label class="field">Por que deseja adotar?<textarea name="why" placeholder="Conte um pouco sobre seu lar e rotina">${esc(f.why || '')}</textarea><span class="err"></span></label>
          <div class="actions end"><button class="btn ghost sm" type="button" data-prev>Voltar</button><button class="btn sm" type="submit">Próxima etapa</button></div>
        </form></section>`;
    } else if (s === 3) {
      const chat = adoption.chat.length ? adoption.chat : [{ me: false, t: 'Oi! Recebemos seu formulário. Como é a rotina da sua casa?' }];
      const pend = [['doc', 'Comprovante de residência'], ['termo', 'Termo de responsabilidade']];
      body = `<div class="adopt-grid"><div class="stack">${miniPet}
        <section class="panel"><span class="tag">Em análise</span><p class="small">Retornamos em até 3 dias úteis. Você será avisado por notificação e e-mail.</p></section>
        <section class="panel"><h3>Pendências</h3><div class="todo">
          <label><input type="checkbox" checked disabled>Formulário enviado</label>
          ${pend.map(([k, l]) => `<label><input type="checkbox" data-todo="${k}" ${adoption.todos.includes(k) ? 'checked' : ''}>${l}</label>`).join('')}
        </div></section></div>
        <div class="stack"><section class="panel"><h3>Conversa com a equipe</h3>
          <div class="chat" id="chat" aria-live="polite">${chat.map(m => `<div class="msg ${m.me ? 'me' : 'them'}">${esc(m.t)}</div>`).join('')}</div>
          <form class="chat-form" id="chatForm"><input name="m" placeholder="Escreva uma mensagem" autocomplete="off" aria-label="Mensagem"><button class="send" type="submit" aria-label="Enviar">${icon('arrow')}</button></form></section>
          <section class="panel row-panel"><span>${adoption.visit ? 'Visita agendada: sábado, 14h' : 'Visita sugerida: sábado, 14h'}</span><button class="btn outline sm" data-visit>${adoption.visit ? 'Cancelar visita' : 'Agendar visita'}</button></section></div></div>
        <div class="actions end"><button class="btn ghost sm" data-prev>Voltar</button><button class="btn" data-next>Próxima etapa</button></div>`;
    } else {
      body = `<div class="adopt-grid"><section class="panel done-pet">
          <div class="big-photo">${phHTML()}${pet ? photoHTML(pet) : ''}</div>
          <strong>${esc(nome)}</strong><small>${pet ? esc(pet.breed.includes('lata') ? 'Vira-lata' : 'Vira-gato') + ', ' + esc(pet.age) : ''}</small>
          <span class="tag">Adoção aprovada</span></section>
        <div class="stack">
          <section class="panel"><h2 class="big">Parabéns! ${art === 'a' ? 'A' : 'O'} ${esc(nome)} agora faz parte da sua família</h2>
            <p class="small">Sua adoção foi aprovada e o termo de responsabilidade foi assinado. Veja abaixo como será a retirada.</p></section>
          <section class="panel"><h3>Retirada ${art === 'a' ? 'da' : 'do'} ${esc(nome)}</h3>
            <dl class="dl"><dt>Data e hora</dt><dd>Sábado, 14h</dd><dt>Local</dt><dd>Endereço da ONG Lar de Patas</dd><dt>Levar</dt><dd>Documento com foto e caixa de transporte</dd></dl></section>
          <section class="panel"><h3>Nos primeiros dias</h3><ul class="dots"><li>Leve ${art} ${esc(nome)} ao veterinário na primeira semana</li><li>Mantenha a carteirinha de vacinação em dia</li><li>Envie fotos para a equipe nos primeiros 30 dias</li></ul></section>
          <div class="actions end"><button class="btn outline sm" data-term>Baixar termo de adoção</button><button class="btn sm" data-restart>Voltar ao início</button></div>
        </div></div>`;
    }
    return `${pageHead('Adoção', 'Acompanhe as etapas para receber seu novo melhor amigo.')}${stepper}${body}`;
  }
};
