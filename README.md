Teste automatizado de cadastro — Cypress

Objetivo: validar o fluxo de criação de conta na plataforma Lacrei Saúde, verificando o preenchimento dos campos obrigatórios, a aceitação dos termos, o envio do formulário e a apresentação da mensagem que orienta o usuário a confirmar o endereço de e-mail.

Escopo do teste:

Acessar a página de login.

Selecionar a opção “Criar conta”.

Preencher os dados do formulário.

Aceitar os termos e declarar a maioridade.

Enviar o cadastro.

Validar a apresentação da mensagem de confirmação de e-mail.

Fora do escopo: leitura da caixa de entrada, abertura do link de confirmação, autenticação após a confirmação e acesso à página de busca.

Critério de sucesso: o formulário é enviado e a aplicação apresenta a mensagem informando que foi enviado um link de verificação para o e-mail cadastrado.

Observação: este teste valida a solicitação de cadastro, não a conclusão integral da ativação da conta.

## 8. Uso de IA e Refatoração
**Ferramenta:** Claude (Anthropic).

**Onde foi usada:** nos cenários Gherkin, nos passos Cypress/Cucumber, no workflow, na estrutura deste README e das páginas do Notion. A execução manual, os resultados, as evidências e o registro dos bugs são meus.

**Falhas e limitações do que a IA gerou:**
- Rotas e seletores (`data-testid`) são suposições; sem ajuste, os testes não encontram os elementos.
- A IA não executou os testes contra a aplicação real; nenhum passo foi validado em execução.
- Risco de falso positivo: os cenários negativos só verificam que um elemento de erro apareceu, não o texto da mensagem.
- Cobertura incompleta: só o fluxo de cadastro é automatizado, sem Mobile; login, busca, contato e recuperação de senha ficaram manuais.
- O `cy.session()` e a validação da sessão partem do pressuposto de que o login redireciona para fora de `/login` e de que `/busca` exige autenticação.
- Os resultados esperados partiram de suposições sobre o comportamento do sistema.

**Privacidade:** conferi que nenhuma credencial ou dado pessoal real foi inserido nos prompts (somente e-mail temporário e senha fictícia).
