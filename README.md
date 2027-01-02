# Portfólio profissional | Luis Gustavo Amaral Silva

[![Abrir portfólio](https://img.shields.io/badge/Demonstração%20online-0E7490?style=for-the-badge&logo=googlechrome&logoColor=white)](https://amaralnumber23.github.io/portfolio-profissional/)
[![Portfolio checks](https://github.com/AmaralNumber23/portfolio-profissional/actions/workflows/portfolio-checks.yml/badge.svg)](https://github.com/AmaralNumber23/portfolio-profissional/actions/workflows/portfolio-checks.yml)

Portfólio web responsivo que reúne apresentação profissional, formação, experiências, currículo e projetos de estudo. O objetivo é demonstrar desenvolvimento front-end, UX/UI, responsividade e práticas de qualidade em um site acessível via GitHub Pages.

## O que explorar

- **Modo recrutador:** apresentação direta, com foco nas informações profissionais.
- **Vitrine de projetos:** Bikcraft, Wildbeast e FlexBlog, com prévias e links para os repositórios.
- **Interface:** temas claro/escuro, navegação adaptável, preferências de movimento e elementos de calendário.
- **Temas sazonais:** experiências visuais que podem ser desativadas.
- **Currículo e contato:** informações e atalhos profissionais.

## Stack e arquitetura

| Área | Tecnologias |
| --- | --- |
| Front-end | HTML5, CSS3, JavaScript |
| Publicação | GitHub Pages (site estático) |
| Qualidade | GitHub Actions, Node.js, Python e Playwright/Chromium |
| Back-end experimental | Java 17, HTTP server local |

```text
index.html             Entrada do site
assets/css/            Estilos
assets/js/             Interações e lógica de calendário
assets/                Recursos visuais
backend/               Protótipo local em Java
.github/workflows/     Verificações automatizadas
curriculo.pdf          Currículo em PDF
```

## Executar localmente

```bash
git clone https://github.com/AmaralNumber23/portfolio-profissional.git
cd portfolio-profissional
python -m http.server 8765
```

Abra [http://localhost:8765](http://localhost:8765). É necessário ter Python 3 instalado para usar esse comando; o front-end não exige um servidor de aplicação nem instalação de dependências.

## Qualidade e testes

O fluxo [Portfolio checks](.github/workflows/portfolio-checks.yml) verifica sintaxe JavaScript, caminhos locais, regras de calendário, interface em Chromium, navegação, temas, previews isolados e diferentes larguras de tela. As verificações de navegador são executadas pelo próprio workflow, não por um arquivo `tests/smoke.py`.

[Consultar execuções e resultados reais no GitHub Actions](https://github.com/AmaralNumber23/portfolio-profissional/actions/workflows/portfolio-checks.yml). O selo acima reflete o estado informado pelo GitHub; resultados de CI não equivalem a uma auditoria completa de segurança ou acessibilidade.

## API Java (protótipo separado)

Com JDK 17:

```bash
java --add-modules jdk.httpserver backend/src/PortfolioApi.java
```

Endpoints de leitura: `GET /api/health` e `GET /api/projects`. Consulte [backend/README.md](backend/README.md). O GitHub Pages **não executa Java**; esse protótipo é local, e a integração com o site publicado depende de hospedagem apropriada.

## Informações do projeto

[Roadmap](ROADMAP.md) · [Histórico](CHANGELOG.md) · [Diretrizes](PROJECT_GUIDELINES.md)

**[Portfólio online](https://amaralnumber23.github.io/portfolio-profissional/)** · [GitHub](https://github.com/AmaralNumber23) · [LinkedIn](https://www.linkedin.com/in/luis-gustavo-amaral-36426a328/)
