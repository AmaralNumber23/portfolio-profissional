# API Java — protótipo

Requer JDK 17 ou superior. Na raiz do repositório:

```sh
java --add-modules jdk.httpserver backend/src/PortfolioApi.java
```

Teste: `curl http://localhost:8080/api/health`.

O GitHub Pages hospeda apenas o frontend estático. Esta API ainda não está hospedada nem integrada ao frontend. O endpoint serve como base para monitoramento de disponibilidade de um futuro serviço. Não recebe dados pessoais.
