# Portfólio de Luis Gustavo Amaral

Site em HTML, CSS e JavaScript, com temas por data comemorativa.

Online: https://amaralnumber23.github.io/portfolio-profissional/

## Desenvolvimento
Abra index.html ou execute `python -m http.server 8765` na raiz. Para testes, instale Playwright (`pip install playwright` e `python -m playwright install chromium`) e execute `python tests/smoke.py` com o servidor ativo. O workflow de qualidade não publica automaticamente.

## API Java
Protótipo local JDK 17: `java --add-modules jdk.httpserver backend/src/PortfolioApi.java`. Endpoints GET `/api/health` e `/api/projects`. O GitHub Pages não executa Java; hospedagem e integração ainda pendentes.
