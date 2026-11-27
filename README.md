# 🐾 Lar de Patas

Site de adoção de animais feito com HTML, CSS e JavaScript puro (sem frameworks).
Projeto acadêmico — Fatec Praia Grande.

## Integrantes

- Felipe Calabrez
- Guilherme Ribeiro Xavier
- Gabriel Henrique
  
## Telas

- **Início** – destaque dos animais e filtros por porte, idade e sexo
- **Animais** – lista completa com busca e filtros
- **Detalhes do animal** – informações, tags e botão "Quero adotar"
- **Favoritos** e **Perfil**
- **Adoção** – 4 etapas: escolha do pet, formulário, conversa com a equipe e conclusão
- **Configuração** e **Central de Ajuda**
- **Sobre**
- **Login**

## Estrutura do projeto

```
lar-de-patas/
├── index.html        # página principal
├── css/
│   └── style.css     # estilos
├── js/
│   ├── data.js       # dados dos animais e textos da ajuda
│   ├── state.js      # estado (favoritos, perfil, adoção) e funções auxiliares
│   ├── pages.js      # montagem das telas
│   └── main.js       # rotas, eventos e chat da adoção
└── img/              # logo e fotos dos animais
```

## Como abrir

**Online (GitHub Pages):** no repositório, vá em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)` e clique em *Save*.

**No computador:** abra o `index.html` no navegador.

## Observações

- Os dados do usuário (favoritos, perfil, adoção) ficam salvos no navegador (`localStorage`).
- O login é apenas demonstrativo: aceita qualquer e-mail/telefone válido e senha com 6 ou mais caracteres.
- Para adicionar ou trocar animais, edite a lista `ANIMALS` em `js/data.js` e coloque a foto em `img/` com o mesmo `id` (ex.: `thor.jpg`).
