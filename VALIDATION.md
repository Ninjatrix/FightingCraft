# Validação deste pacote

## Verificações executadas

- OpenJDK disponível no ambiente: 21.0.12.
- Todos os arquivos do núcleo independente (`core/**`) foram compilados com `javac`.
- Um smoke test executado com `java -ea` passou: máquina de estados Startup/Active/Recovery, prefixo de três entradas, rejeição de janela de sete ticks, cálculo provisório de guarda, correção horizontal do Avanço Cortante e ordenação geométrica do sweep.
- Todos os arquivos JSON em `src/main/resources` foram analisados e aceitos pelo parser JSON.
- O arquivo ZIP foi criado e passou na verificação de integridade.

## Verificações ainda pendentes

- O ambiente não possui JDK 25 nem Gradle instalado. Portanto, não foi possível executar `gradle test`, `gradle build` ou `runClient` com a toolchain exata do Minecraft 26.4.1.
- A dependência Trinkets Updated 4.3.2+26.4.1 foi verificada nas informações públicas do projeto e incluída no Gradle; ainda falta confirmar a resolução Maven durante o primeiro build local.
- A exibição do slot `hand/fighting_style`, a aceitação do item no slot e o modelo visual precisam ser testados dentro do Minecraft 26.4.1.
- Ainda não há comportamento associado à ativação do item. O item e o slot são um teste inicial de integração, não a postura funcional completa.
