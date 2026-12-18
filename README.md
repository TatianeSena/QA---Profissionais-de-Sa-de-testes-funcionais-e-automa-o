QA — Testes Funcionais e Automação

Projeto de automação de testes funcionais End-to-End (E2E) utilizando Cypress e JavaScript, com execução automatizada pelo GitHub Actions.

1. Sobre o projeto

O objetivo deste projeto é praticar e demonstrar conhecimentos em Quality Assurance (QA), por meio da automação de testes do fluxo de cadastro de usuários na aplicação Lacrei Saúde, utilizando o ambiente de testes (staging).

Objetivos

Automatizar o fluxo de cadastro de usuários.

Validar elementos e comportamentos da interface.

Organizar os testes utilizando Page Objects.

Executar testes manualmente e em pipeline de integração contínua.

Aplicar boas práticas de segurança no gerenciamento de credenciais e dados de teste.

Tecnologias e ferramentas

JavaScript

Cypress 16.5.0

Node.js 22 ou versão compatível com a versão do Cypress utilizada

npm

Git e GitHub

GitHub Actions

2. Pré-requisitos

Antes de executar o projeto localmente, instale:

Node.js

npm, incluído na instalação do Node.js

Git

Um editor de código, como o Visual Studio Code

Para consultar as versões instaladas, execute:

node -v
npm -v
git --version

Utilize uma versão do Node.js compatível com a versão do Cypress definida no package.json.

3. Configuração do ambiente

3.1. Clonar o repositório

git clone https://github.com/TatianeSena/QA---Profissionais-de-Sa-de-testes-funcionais-e-automa-o.git

Entre na pasta do projeto:

cd QA---Profissionais-de-Sa-de-testes-funcionais-e-automa-o

3.2. Instalar as dependências

npm ci

O comando instala as dependências de acordo com o arquivo package-lock.json.

3.3. Configurar as variáveis de ambiente

O projeto utiliza o arquivo cypress.env.json para configurações locais que não devem ser versionadas.

Crie o arquivo cypress.env.example.json na raiz do projeto com o seguinte modelo:

{
  "USER_EMAIL": "usuario-ficticio@example.com",
  "USER_PASSWORD": "senha-ficticia-para-exemplo"
}

Esse arquivo é apenas um modelo, com valores ilustrativos. Não utilize credenciais reais nele.

Para configurar o ambiente local:

Copie cypress.env.example.json.

Renomeie a cópia para cypress.env.json.

Preencha os valores necessários para os testes locais, se o código utilizar essas variáveis.

Confirme que cypress.env.json está listado no .gitignore.

Exemplo de .gitignore:

node_modules/
cypress.env.json
cypress/screenshots/
cypress/videos/

Importante: o modelo de exemplo pode ser versionado, mas o arquivo com os valores locais deve permanecer fora do repositório.

As variáveis precisam estar efetivamente configuradas no cypress.config.js e ser utilizadas pelo código de teste para que essa configuração funcione.

3.4. Configurar o ambiente de testes

O ambiente de staging utilizado no projeto é:

https://paciente-staging.lacreisaude.com.br/

A URL-base deve estar configurada no cypress.config.js, por exemplo:

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://paciente-staging.lacreisaude.com.br",
    supportFile: "cypress/support/e2e.js",
    specPattern: "cypress/e2e/**/*.cy.js"
  }
});

Caso o arquivo de configuração já contenha outras opções, preserve-as e ajuste somente o que for necessário.

4. Estrutura do projeto

A estrutura esperada é:

QA---Profissionais-de-Sa-de-testes-funcionais-e-automa-o/
├── .github/
│   └── workflows/
│       └── cypress.yml
├── cypress/
│   ├── e2e/
│   │   └── cadastro.cy.js
│   ├── pages/
│   │   ├── cadastroPage.js
│   │   └── loginPage.js
│   └── support/
│       ├── e2e.js
│       ├── mapa.js
│       └── passos.js
├── .gitignore
├── cypress.config.js
├── cypress.env.example.json
├── package.json
├── package-lock.json
└── README.md

A estrutura representa a organização esperada. Os arquivos opcionais devem ser mantidos somente se fizerem parte da implementação atual.

Organização dos diretórios

cypress/e2e/: contém os cenários de testes automatizados.

cypress/pages/: concentra seletores e ações da interface por meio do padrão Page Object.

cypress/support/: contém configurações e comandos de suporte aos testes.

.github/workflows/: contém a configuração de integração contínua do GitHub Actions.

cypress.config.js: define as configurações do Cypress.

cypress.env.example.json: documenta o formato esperado das variáveis locais, sem credenciais reais.

5. Como executar os testes

5.1. Execução manual com interface gráfica

No terminal, execute:

npx cypress open

Em seguida:

Selecione E2E Testing.

Escolha um navegador disponível.

Localize o arquivo cadastro.cy.js.

Clique no teste para executá-lo.

Observe as ações realizadas e as asserções apresentadas pelo Cypress.

Essa modalidade permite acompanhar visualmente a execução e facilitar a análise de falhas.

5.2. Execução automatizada pelo terminal

Para executar todos os testes E2E configurados:

npx cypress run

Para executar especificamente o cenário de cadastro no Chrome:

npx cypress run --browser chrome --spec "cypress/e2e/cadastro.cy.js"

O navegador precisa estar disponível no ambiente em que o comando for executado.

5.3. Execução pelo GitHub Actions

O workflow configurado em .github/workflows/cypress.yml permite executar os testes automaticamente conforme os eventos definidos no arquivo, como atualizações no repositório ou pull requests.

Para consultar os resultados:

Acesse o repositório no GitHub.

Clique na aba Actions.

Selecione a execução desejada.

Abra o job do Cypress.

Consulte os logs para identificar testes aprovados ou falhas.

A execução bem-sucedida do workflow foi utilizada para verificar a configuração inicial da automação. A cobertura efetiva depende das asserções implementadas nos cenários.

6. Documentação pública no Notion

Documentação do projeto: [INSIRA AQUI O LINK PÚBLICO DA DOCUMENTAÇÃO NO NOTION]

A documentação no Notion deve complementar este repositório e apresentar o projeto de forma organizada.

Sugestão de organização:

Visão geral: objetivo, escopo e aplicação testada.

Plano de testes: funcionalidades, cenários e critérios de aceitação.

Casos de teste: pré-condições, passos, dados utilizados e resultados esperados.

Automação: estrutura do código, seletores e padrão Page Object.

Execuções e evidências: resultados dos testes, logs e capturas de tela sem informações sensíveis.

Defeitos e melhorias: problemas identificados, comportamento observado e oportunidades de melhoria.

Segurança e manutenção: gestão de dados de teste, credenciais e procedimentos de rollback.

O GitHub mantém o código-fonte e o workflow de execução; o Notion reúne a documentação funcional, os casos de teste e as evidências pertinentes.

Antes de publicar a documentação, habilite o compartilhamento público no Notion e verifique se o link abre sem exigir acesso privado.

7. Checklist de segurança e privacidade

Este checklist deve ser confirmado com base nos arquivos e nas configurações efetivamente utilizados no projeto.

cypress.env.json está incluído no .gitignore.

cypress.env.json não está presente nos arquivos versionados do repositório.

cypress.env.example.json contém apenas valores fictícios e pode ser compartilhado.

Credenciais utilizadas no GitHub Actions são armazenadas em Settings → Secrets and variables → Actions → Secrets.

O workflow utiliza Secrets por meio de variáveis de ambiente, sem escrever credenciais diretamente no código.

Nenhuma senha, token ou credencial real está presente nos logs, screenshots ou vídeos publicados.

Os testes utilizam massa de dados fictícia, sem informações pessoais de pacientes ou usuários reais.

Os endereços de e-mail usados nos testes são fictícios ou pertencem a um ambiente de teste controlado. Quando houver necessidade de confirmação de cadastro, pode ser utilizado um serviço de e-mail temporário apropriado, sem dados pessoais reais.

Os dados de teste são limitados ao necessário e não identificam pessoas reais, em conformidade com os princípios da LGPD.

O acesso ao ambiente de staging e às contas utilizadas nos testes está autorizado.

Atenção: o uso de Secrets no CI não substitui a verificação do histórico do Git. Se credenciais reais já foram publicadas em um repositório público, elas devem ser consideradas expostas e substituídas.

8. Processo de rollback dos testes automatizados

O rollback permite restaurar uma versão anterior estável quando uma alteração nos testes ou no workflow causa uma falha crítica no pipeline.

Cenário A — Reverter uma alteração de código

Se a última alteração introduziu o problema e existe um commit identificado:

Identifique o commit que causou a falha.

Confira o histórico para confirmar que se trata da alteração correta.

Em um repositório local sincronizado com o GitHub, execute:

git log --oneline

Reverta o commit problemático:

git revert HASH_DO_COMMIT

Substitua HASH_DO_COMMIT pelo identificador real do commit.

Execute os testes localmente.

Envie a reversão para o GitHub:

git push

O git revert cria um novo commit que desfaz as alterações selecionadas, preservando o histórico existente. Ele é geralmente preferível a reescrever o histórico compartilhado.

Cenário B — Restaurar uma versão anterior de um arquivo

Se somente o workflow ou um arquivo de teste precisa ser restaurado:

Abra o arquivo no GitHub.

Consulte seu histórico de alterações.

Identifique a última versão conhecida como estável.

Restaure o conteúdo anterior em um novo commit.

Execute novamente o pipeline para validar a restauração.

Se a alteração foi feita diretamente pelo site do GitHub, o histórico de commits também pode ser utilizado para identificar a versão anterior.

Cenário C — Interromper temporariamente o workflow

Se o pipeline estiver causando impacto recorrente:

Acesse Actions no GitHub.

Abra o workflow de Cypress.

Utilize a opção para desabilitar o workflow, se disponível.

Registre o motivo da interrupção e informe os responsáveis pelo projeto.

Corrija ou reverta a alteração que causou a falha.

Reative o workflow e execute os testes novamente.

Outra opção é remover ou renomear temporariamente o arquivo de workflow em um commit controlado. Isso interrompe sua descoberta automática pelo GitHub Actions enquanto o arquivo não estiver no caminho esperado.

Critérios para finalizar o rollback

O código voltou à última versão estável conhecida.

O workflow foi corrigido ou reativado.

Os testes relevantes foram executados novamente.

Os logs não apresentam a falha crítica original.

A causa da falha e a correção foram registradas na documentação.

Importante: o rollback deve ser realizado com controle de versão, evitando excluir arquivos indiscriminadamente ou apagar o histórico do repositório.

9. Melhorias futuras

Ampliar a cobertura com cenários positivos e negativos.

Validar campos obrigatórios, formatos de e-mail e divergência entre senhas.

Melhorar o tratamento de mensagens de erro.

Gerar evidências de execução sem expor dados sensíveis.

Implementar relatórios de execução.

Revisar seletores para aumentar a estabilidade dos testes.

Documentar defeitos encontrados e os respectivos resultados esperados.

10. Links úteis

Repositório: https://github.com/TatianeSena/QA---Profissionais-de-Sa-de-testes-funcionais-e-automa-o

Documentação no Notion: (https://app.notion.com/p/QA-Profissionais-de-Sa-de-documenta-o-de-testes-43870916b10281e1b867d61c5cb54021?source=copy_link)

Cypress: https://docs.cypress.io/

GitHub Actions: https://docs.github.com/actions

Node.js: https://nodejs.org/

LGPD — Lei nº 13.709/2018: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm

Autora: Tatiane Senna

Área de estudo: Quality Assurance (QA) e automação de testes.

Status do projeto: primeira execução do workflow validada com sucesso no GitHub Actions.
