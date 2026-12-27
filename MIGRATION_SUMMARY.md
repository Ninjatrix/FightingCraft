# FightingCraft — migração Java 26.4.1

A pasta `Java/` contém o primeiro módulo Fabric, pronto para ser colocado na raiz do repositório `Ninjatrix/FightingCraft`. Mantenha a pasta `Bedrock/` intacta.

Esta primeira entrega inclui: núcleo de combate portado, testes automatizados, Fabric entrypoints, item placeholder `fightingcraft:warrior_style` e slot dedicado `hand/fighting_style` usando Trinkets Updated. A postura e as habilidades ainda não estão implementadas dentro do Minecraft.

A compilação Gradle não foi executada no ambiente de geração: há apenas JDK 21, enquanto Minecraft 26.4.1 requer Java 25. Os algoritmos do núcleo foram compilados e executados isoladamente com JDK 21. Consulte `VALIDATION.md`.
