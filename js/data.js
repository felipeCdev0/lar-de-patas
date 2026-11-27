'use strict';

const ANIMALS = [
  {
    id: 'thor', name: 'Thor', species: 'Cachorro', age: '2 anos', group: 'adulto',
    breed: 'SRD (vira-lata)', sex: 'Macho', size: 'Médio',
    tags: ['Dócil', 'Brincalhão', 'Carinhoso'],
    about: 'Thor é dócil, carinhoso e adora brincar. Procura uma família para chamar de sua.',
    place: 'São Paulo — SP', health: 'Vacinado e castrado'
  },
  {
    id: 'mingau', name: 'Mingau', species: 'Caachorro', age: '1 ano', group: 'filhote',
    breed: ' (Pit Bull)', sex: 'Macho', size: 'Pequeno',
    tags: ['Curioso', 'Carinhoso'],
    about: 'Mingau é curioso, adora colo e se dá bem em apartamento. Procura uma família para chamar de sua.',
    place: 'São Paulo — SP', health: 'Vacinado e castrado'
  },
  {
    id: 'luna', name: 'Luna', species: 'Cachorro', age: '3 anos', group: 'adulto',
    breed: ' (Chow Chow)', sex: 'Fêmea', size: 'Pequeno',
    tags: ['Calma', 'Dócil', 'Carinhosa'],
    about: 'Luna é calma, dócil e adora companhia. Procura uma família para chamar de sua.',
    place: 'São Paulo — SP', health: 'Vacinada e castrada'
  },
  {
    id: 'pretinha', name: 'Pretinha', species: 'Cachorro', age: '2 anos', group: 'adulto',
    breed: ' (Chihuahua)', sex: 'Fêmea', size: 'Médio',
    tags: ['Independente', 'Carinhosa'],
    about: 'Pretinha é independente, mas adora um carinho no fim do dia. Procura uma família para chamar de sua.',
    place: 'São Paulo — SP', health: 'Vacinada e castrada'
  }
];

const HELP ={
  privacidade: ['Privacidade de dados', [
    ['Quais dados coletamos', 'Coletamos nome, e-mail, telefone, cidade e as preferências que você informa para facilitar a adoção.'],
    ['Como usamos seus dados', 'Seus dados são usados apenas para conectar você às ONGs e acompanhar o processo de adoção.'],
    ['Como protegemos', 'Usamos acesso restrito e boas práticas de segurança. Nunca vendemos suas informações.'],
    ['Seus direitos', 'Você pode pedir acesso, correção ou exclusão dos seus dados quando quiser.']]],
  suporte: ['Ajuda e suporte', [
    ['Como funciona a adoção?', 'Você escolhe um pet, preenche o formulário, conversa com a equipe e retira o animal após a aprovação.'],
    ['Quanto tempo leva?', 'Retornamos em até 3 dias úteis após o envio do formulário.'],
    ['Posso desistir?', 'Sim. Você pode cancelar o processo antes da retirada, sem custos.'],
    ['O site é gratuito?', 'Sim. Usar o Lar de Patas não tem custo.']]],
  conta: ['Conta', [
    ['Como criar uma conta', 'Na tela de login, escolha cadastrar e informe seus dados.'],
    ['Recuperar minha senha', 'Na tela de login, toque em "Esqueci minha senha".'],
    ['Alterar meus dados', 'Vá em Configuração > Dados da conta e salve as mudanças.'],
    ['Excluir minha conta', 'Em Configuração > Dados da conta, use "Excluir conta". A ação é permanente.']]],
  sobre: ['Sobre o site', [
    ['Adoção responsável', 'Adotar é um compromisso para toda a vida do animal. Pense em tempo, espaço e custos.'],
    ['Transparência', 'Mostramos as informações reais de cada animal, vindas das ONGs parceiras.'],
    ['Cuidado', 'Acompanhamos os primeiros dias do pet no novo lar com dicas e suporte.']]],
  politica: ['Política e serviços', [
    ['Termos de uso', 'Ao usar o site você concorda em fornecer informações verdadeiras e tratar os animais com respeito.'],
    ['Política de privacidade', 'Descreve como tratamos seus dados pessoais.'],
    ['Política de adoção responsável', 'Proíbe revenda, maus-tratos e abandono.'],
    ['Política de cookies', 'Usamos apenas armazenamento local para lembrar suas preferências.']]]
};
