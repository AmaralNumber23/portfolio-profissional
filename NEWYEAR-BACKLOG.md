# Ano Novo — backlog prioritário
Autorização permanente do Gustavo: executar melhorias sem nova aprovação, preservar funcionalidades e vídeo aprovado. Em cada ciclo da automação, ler este backlog e HEAD, resolver itens viáveis, testar, publicar e atualizar status com evidência. Não marcar concluído sem validação. Bloqueios temporários não encerram itens: retomar quando ferramentas disponíveis.
## Pendências
- [x] Verificar publicação e testes até o HEAD `7ac2a97` (CI e Pages concluídos; novas versões exigem nova verificação).
- [ ] Inspecionar visualmente modo claro e escuro, contagem e virada, com screenshots.
- [ ] Criar e incorporar imagens originais fotorealistas Full HD/4K, otimizar WebP; não usar referências externas como substituto.
- [ ] Taças realistas transparentes, contornos legíveis nos dois temas, brinde com contato e reflexos sincronizados.
- [ ] Cenários independentes claro (marfim/champanhe) e escuro (noite/dourado), preservar vídeo de fogos.
- [ ] Revisar contraste WCAG de textos, números, legendas e controles; evitar fundos desbotados.
- [ ] Redesenhar composição cinematográfica, hierarquia, tipografia, espaçamento, cartões e iluminação.
- [ ] Validar 320,375,390,768,1024,1440,1920,2560px; sem sobreposição ou overflow.
- [ ] Consolidar CSS sazonal conflitante; preservar demais feriados e conteúdo profissional.
- [ ] Testar datas Brasília 26–30/12, 31/12, 01/01 e retorno normal 02/01, prévia, modo recrutador, idiomas.
- [ ] Testar movimento reduzido, vídeo, desempenho, teclado e acessibilidade.
- [ ] Registrar screenshots, commits, resultados CI e publicação efetiva; não prometer 100% sem evidência.
## Bloqueios atuais
Integração binária de novas imagens e inspeção visual avançada indisponíveis nesta sessão. V89/V90 enviados; confirmação visual pendente. Priorizar tarefas viáveis e retomar bloqueadas posteriormente.

## V93–V102 — revisão incremental
- V93: JS validado sintaticamente; atualização de números apenas quando mudam, proteção canvas, estado de celebração.
- V94–V101: CSS agrupado em um commit: leitura, telas estreitas, contraste claro/escuro, ocultação do relógio na virada, cristal, enquadramento e acessibilidade.
- V102: este registro. Testes e inspeção visual ainda necessários; nenhuma pendência fotográfica encerrada.

## 25/12/2026 — V104/V105
- V104 (`c539c6d`): CI e Pages concluídos com sucesso: https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51835670015 e https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51835668676. Smoke test Chromium em oito larguras, duas prévias de Ano Novo no tema claro, movimento reduzido; não equivale a inspeção visual.
- V105 (`ef4c499`): adicionada captura e verificação de overflow no tema escuro em oito larguras. CI concluído com sucesso: https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51863488565. Deploy desse commit cancelado, substituído pelo HEAD documental `7ac2a97`, com CI e Pages bem-sucedidos: https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51863496793 e https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51863495377. Artes 4K, auditoria Lighthouse e inspeção humana/visual permanecem abertas.

## 26/12 — V106
- HEAD anterior `8c373da`: CI e Pages aprovados, incluindo testes adicionados para virada de Brasília, modo recrutador e foto/avatar.
- `356c680`: superfícies opacas para título, legenda e relógio claro; contraste calculado dos pares CSS: 10,93:1, 10,33:1 e 11,97:1. Não equivale a auditoria do navegador. Ano com cor sólida para evitar trechos dourados de baixo contraste. Vídeo preservado. CI, deploy e inspeção visual da V106 pendentes.

## V107
- CI e Pages do HEAD anterior `1ea145b` confirmados com sucesso. `356c680` passou CI; deploy substituído pelo HEAD seguinte.
- `8b90573`: restaura transparência gradual das taças vetoriais no tema claro, define bordas e base, evita recorte do brilho SVG. Não é arte fotorealista; inspeção visual e CI/Pages do novo HEAD ainda pendentes.

## V108
- HEAD `033dc90`: [CI aprovado](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51908548113) e [Pages publicado](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51908546248). V107 passou CI e foi incluída nesse deploy.
- `6a2ff38`: superfícies opacas de leitura para ano e kicker claro, título e relógio escuro, paletas independentes de iluminação das taças; vídeo preservado. CI/Pages e inspeção visual da alteração ainda pendentes. Sem encerramento de critérios visuais.

## V109
- HEAD anterior `8b7c347`: CI e Pages concluídos com sucesso; V108 incluída.
- `bfd2e66`: região de contagem nomeada para tecnologia assistiva, indicação bilíngue do fuso de Brasília e proteção contra disparo de finale em prévia. Sintaxe JS validada; cache atualizado. CI e Pages do novo HEAD ainda não confirmados. Pendências visuais permanecem abertas.

## V110 — correção de ativação automática (26/12)
- Calendário principal anuncia contagem de 26 a 30/12; relógio continua visível mesmo com enfeites desligados, enquanto vídeos/partículas/animações são interrompidos. Modo recrutador continua suprimindo a celebração. Cache de scripts atualizado. Testes de regressão adicionados para 26/12 às 07:02 no horário de Brasília, 25/12, 30/12 e preferência persistida. Validar CI e Pages do novo commit antes de encerrar a correção.

## V111 — composição adaptativa e revisão baseada em screenshots
- V110: [Portfolio checks concluído](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51932425987) e [Pages publicado](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51932425544). Baixado e inspecionado o artefato real 17905913407 (16 capturas, ambos os temas em oito larguras). Diagnóstico: a hierarquia vertical ocupa grande parte da primeira tela; o ano dourado degradê no escuro não tem fundo opaco verificável. Taças SVG visíveis, ainda não fotorealistas.
- V111: layout desktop em duas colunas, relógio de quatro unidades em uma linha em telas estreitas, maior legibilidade e superfícies de leitura opacas, tratamentos de iluminação próprios para claro/escuro. Preservados vídeo, lógica de datas e animação de brinde. CI agora verifica contraste computado de 4,5:1, contenção, unidades e gera capturas do painel. Chromium local indisponível (binário ausente); validação real depende do Actions. Não fechar critérios até confirmar CI, publicação e inspeção das novas capturas. Artes 4K e auditoria completa continuam pendentes.

## V112 — retentativa e sincronização do brinde (27/12)
- V111 `fcce690`: [CI main aprovado](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51942547540), [Pages publicado](https://github.com/AmaralNumber23/portfolio-profissional/actions/runs/51942546398). Capturas reais do painel em 16 combinações inspecionadas na execução anterior; contraste calculado pelo navegador mínimo 6,80:1 claro e 13,43:1 escuro. Layout verificado com movimento reduzido; animação ativa ainda não estava validada.
- V112: corrige faíscas estáticas acumuladas sobre o painel, restringe origem e dispersão à região das taças e sincroniza o efeito com o contato em ciclo de 4 s; desliga completamente faíscas quando enfeites ou movimento estão desativados. Preserva vídeo e calendário. Adicionados testes de alternância de movimento, enfeites e rotas de vídeo, com screenshots do brinde em temas claro/escuro, em 390 e 1440px. Validar CI e Pages deste SHA; screenshots e artes originais 4K ainda pendentes.
- A conexão direta respondeu com acesso de leitura e push habilitado; não há evidência de permissão faltante no repositório. A tarefa automática foi ajustada para redescobrir ferramentas e repetir falhas transitórias.

- Validação inicial em ramificação de teste (run 52181043065): layout/contraste nas oito larguras aprovados; verificação síncrona de pausa do vídeo falhou imediatamente após a mudança de mídia. Ajustado teste para aguardar a aplicação do estado estático e a pausa efetiva por até 5 s (sem relaxar o requisito). Não publicado o candidato reprovado.

- Segunda validação em ramificação (run 52181246891): a pausa efetiva passou, mas o script de preparação do teste tentava acessar localStorage dentro dos iframes isolados dos previews. Restrita a preparação ao documento principal; mantida a asserção de ausência de erros, sem suprimir erros da aplicação. O candidato reprovado não foi publicado.


## V113 — brinde segurado por mãos (29/12/2026)
- Ilustração editorial original: duas mãos seguram as hastes, movimentos espelhados, contato calculado entre os aros e brilho sincronizado, mantendo o vídeo já aprovado.
- Sem bibliotecas ou arquivos externos adicionais; modo recrutador e movimento reduzido preservados. Sintaxe JavaScript aprovada e pose de contato inspecionada por renderização vetorial local. Testes Playwright completos e publicação dependem do CI.

- Primeiro CI 52625248061: oito larguras e ambos os temas aprovados; o primeiro teste de brinde confirmou alinhamento e sincronização. Falha detectada na supressão imediata do brilho ao reduzir movimento. Correção: ocultação e cancelamento explícitos da animação/transition; nova validação necessária.

## 2027-01-01 — correção mobile dos projetos
- V121: miniaturas desktop proporcionais, chamada de demonstração fora do iframe, ações compactas e menu mobile recolhível com teclado. Mantido sandbox allow-scripts sem allow-same-origin e filtros, currículo e temas existentes.
- Testes de regressão adicionados para oito larguras e dois temas, navegação e geometria dos cards; captura adicional dos demos reais quando disponíveis. Resultados do CI e publicação devem ser verificados pelo SHA correspondente; inspeção visual não concluída neste registro.
