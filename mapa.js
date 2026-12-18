export const rotas = {
  cadastro: '/saude/paciente/cadastrar', // confira na barra de endereço
  busca: '/saude/paciente/...',          // idem: caminho completo depois do domínio
  login: '/saude/paciente/...',
  esqueciSenha: '/saude/paciente/...'
}

const cadastro = {
  nome: '#firstName',
  sobrenome: '#lastName',
  email: '#email',
  confirmarEmail: '#email2',
  senha: '#password1',
  confirmarSenha: '#password2',
  termos: '#acceptedPrivacyDocument',
  maiorIdade: '#is18YearsOldOrMore',
  botaoCadastrar: 'button[type="submit"]'
}

// TODO: preencher depois de inspecionar cada tela
const pendentes = {
  mensagemErro: '[data-testid="TODO-mensagemErro"]',
  posCadastro: '[data-testid="TODO-posCadastro"]',
  irParaBusca: '[data-testid="TODO-irParaBusca"]',
  campoBusca: '[data-testid="TODO-campoBusca"]',
  loginEmail: '[data-testid="TODO-loginEmail"]',
  loginSenha: '[data-testid="TODO-loginSenha"]',
  botaoEntrar: '[data-testid="TODO-botaoEntrar"]'
}

export const el = { ...cadastro, ...pendentes }
