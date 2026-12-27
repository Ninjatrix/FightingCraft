# FightingCraft — migração Java (Minecraft 26.4.1)

Esta pasta é o primeiro módulo Java do FightingCraft, preparado para ser copiado para a raiz do repositório existente como `Java/`.

## Estado desta entrega

- Projeto Fabric direcionado a Minecraft Java Edition **26.4.1**.
- Toolchain alinhada ao template oficial Fabric `26.4.1`.
- Núcleo independente da API do Minecraft portado dos utilitários JavaScript do Bedrock: máquina de estados temporizados, reconhecimento de prefixos de entrada, geometria dos sweeps e cálculos de combate.
- Testes unitários do núcleo incluídos.
- Entrypoints principal e cliente mínimos para confirmar o carregamento do mod.

**Isto ainda não é uma versão jogável do FightingCraft.** Não foram implementados itens, slot de estilo, captura final dos comandos, animações, Lock-on, câmera ou golpes conectados ao combate vanilla. A primeira meta é estabilizar o projeto e validar os algoritmos portados antes de conectar os sistemas ao jogo.

## Requisitos

- JDK **25** (Minecraft 26.4.1 exige Java 25 no template Fabric oficial).
- Gradle **9.9.4**.
- Conexão à internet na primeira sincronização para baixar Minecraft, Fabric Loom, Fabric Loader, Fabric API e dependências dos testes.

O pacote contém `gradle/wrapper/gradle-wrapper.properties`, mas não inclui o `gradle-wrapper.jar` nem os scripts `gradlew`, pois eles precisam ser gerados pelo Gradle instalado no computador. Na pasta `Java/`, execute:

```powershell
gradle wrapper --gradle-version 9.9.4
.\gradlew.bat test
.\gradlew.bat build
.\gradlew.bat runClient
```

No Windows, confirme que `java -version` e `gradle --version` apontam para JDK 25 e Gradle 9.9.4. Se usar IntelliJ IDEA, abra esta pasta como projeto Gradle depois de instalar o JDK 25.

O `.jar` de saída será gerado em `build/libs/`.

## Estrutura

```text
Java/
├── src/main/java/net/ninjatrix/fightingcraft/
│   ├── FightingCraftMod.java
│   └── client/FightingCraftClient.java
├── src/main/java/net/ninjatrix/fightingcraft/core/
│   ├── combat/       # Startup / Active / Recovery
│   ├── input/        # prefixos de sequência e janela temporal
│   ├── geometry/     # projeção e filtragem dos sweeps
│   └── math/         # dano, direção e correção de velocidade
├── src/main/resources/fabric.mod.json
├── src/test/java/    # testes do núcleo
├── build.gradle
├── gradle.properties
└── settings.gradle
```

## Decisões técnicas desta base

1. Fabric foi escolhido por continuidade com a arquitetura Java histórica do projeto.
2. Minecraft 26.4.1 usa Mojang mappings; não adicionar Yarn nem manter imports Yarn do protótipo 1.21.1.
3. O núcleo de combate não importa classes do Minecraft. Isso permite testar regras sem iniciar o jogo e reduz o custo de futura adaptação Bedrock/Java.
4. O slot de equipamento é uma decisão pendente. Esta base não depende de Trinkets, Accessories, Curios ou outra biblioteca de acessórios.
5. Os 50% da guarda continuam marcados como parâmetro provisório herdado da PoC Bedrock 0.3.6, não como balanceamento final Java.

## Testes

```powershell
.\gradlew.bat test
```

Os testes cobrem as regras matemáticas e temporais portadas. Eles não provam que as mecânicas já funcionam dentro do Minecraft; a integração será validada em jogo em uma etapa posterior.
