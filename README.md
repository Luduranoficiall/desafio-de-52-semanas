# Desafio de 52 Semanas

Eu criei este produto digital da Luduranoficiall para transformar um plano de depósitos semanais em uma trilha simples de acompanhar no celular ou no computador.

Preço oficial após pesquisa de mercado em 10/12/2026, registrado na Fonte Única da empresa: a partir de R$ 29,90, from US$ 6, desde € 5.

## O que eu entrego

- Trilha completa de 52 semanas a partir da data escolhida.
- Modo fixo ou crescente, com valor base e incremento semanal.
- Marcação de semana guardada e valor real editável, inclusive quando ele difere do previsto.
- Total previsto, total real guardado, valor que falta, progresso em semanas e em dinheiro.
- Semana atual, semanas vencidas sem marcação e data final.
- CSV brasileiro com ponto e vírgula e impressão ou PDF pelo navegador.
- Reinício somente depois de confirmação.
- Layout responsivo, foco visível, rótulos, avisos acessíveis e botão de WhatsApp.

## Verdade sobre dinheiro e dados

Eu somo depósitos definidos por você. Eu não calculo nem prometo juros, rendimento, lucro, aprovação de crédito ou alcance da meta. Se uma semana não foi guardada, ela continua visível como atrasada.

Eu salvo os dados somente no `localStorage` deste navegador, sem conta, servidor ou chamada de rede. Isso não é criptografia. Quem tem acesso ao aparelho desbloqueado pode ver a trilha. Limpar dados do navegador pode apagar tudo, então o CSV serve como cópia comum, também sem senha.

## Como rodar e testar

Abra `index.html` ou sirva a pasta com `python3 -m http.server 8000`.

Testes: `node tests/test.js`

Detalhes em [docs/arquitetura.md](docs/arquitetura.md) e [docs/uso-e-suporte.md](docs/uso-e-suporte.md).

## Sobre

Eu sou Lucas Duran, fundador da Luduranoficiall. A empresa é de São José dos Campos, SP, trabalha 100% home office e atende o Brasil inteiro, com contrato, sigilo e Nota Fiscal.

CNPJ MEI 65.222.435/0001-26

WhatsApp: https://wa.me/5512996262600
