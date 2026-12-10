# Arquitetura

Eu separei o produto em `index.html`, `assets/style.css`, `assets/core.js` e `assets/app.js`, sem dependências e sem build. O núcleo é puro e roda no navegador e no Node, o que permite testar a mesma lógica entregue.

## Decisões

- Dinheiro usa centavos inteiros. Eu evito ponto flutuante nas somas e aceito no máximo duas casas decimais na entrada.
- Datas usam o formato ISO e aritmética UTC ao meio da data civil representada. Cada semana começa sete dias depois da anterior e termina seis dias depois do próprio início. Assim, virada de mês, ano bissexto e horário de verão não deslocam a trilha.
- Semana atual é a que contém a data local de hoje. Atrasada é semana já encerrada e sem marcação. Semana marcada nunca entra como atrasada.
- Progresso em dinheiro usa valor real sobre total previsto, com teto visual de 100 por cento. O total real continua mostrando eventual excesso.
- A leitura do armazenamento passa por validação estrutural. Configuração inválida descarta o estado. Entradas fora de 1 a 52, valores não inteiros ou acima do limite são ignorados.
- A interface cria nós e usa `textContent` para dados variáveis. A CSP bloqueia rede, objetos e recursos externos.
- CSV usa BOM UTF-8, ponto e vírgula, decimal com vírgula, aspas escapadas e CRLF.

## Estado

A chave é `luduran.desafio52.v1`. O objeto guarda versão, configuração e entradas marcadas. Eu não guardo dados derivados, pois resumo e situações são recalculados a cada abertura e acompanham a data atual.

## Limites conhecidos

Não há sincronização, lembrete, integração bancária, juros, importação de CSV ou vários desafios simultâneos nesta edição plena. Eu prefiro declarar esses limites a simular funções.
