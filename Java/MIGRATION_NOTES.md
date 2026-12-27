# Registro de migração — FightingCraft Java 26.4.1

## Objetivo

Manter a implementação Bedrock atual e criar uma implementação separada para Minecraft Java Edition 26.4.1. As regras de design podem ser compartilhadas; código que dependa de APIs de uma plataforma deve ser reimplementado na camada correspondente.

## Base consultada

- Repositório original: https://github.com/Ninjatrix/FightingCraft
- GDD atual: `Bedrock/docs/FightingCraft_GDD_Documentacao_Tecnica_v55.md`
- Plano após PoC: `Bedrock/docs/FightingCraft_Plano_Continuidade_Apos_PoC_0.3.6.md`
- Template oficial Fabric 26.4.1: https://github.com/FabricMC/fabric-example-mod/tree/26.4.1
- Orientação Fabric para 26.4: https://www.fabricmc.net/2026/12/08/264.html
- Mapeamentos 26.1+: https://docs.fabricmc.net/develop/porting/mappings/

## Toolchain escolhida

| Componente | Versão / configuração |
|---|---|
| Minecraft | 26.4.1 |
| Java | 25 |
| Loader | Fabric Loader 0.20.1 |
| Fabric API | 0.170.1+26.4.1 |
| Trinkets Updated | 4.3.2+26.4.1 (MIT) |
| Fabric Loom | 1.20-SNAPSHOT (valor do template oficial 26.4.1 consultado em 27/12/2026) |
| Gradle Wrapper | 9.9.4 (valor do template oficial 26.4.1) |
| Mappings | Mojang mappings / nomes oficiais |
| Mod ID | `fightingcraft` |
| Grupo Java | `net.ninjatrix.fightingcraft` |

**Observação sobre o Loom:** o anúncio inicial do Fabric para 26.4 recomendava Loom 1.19 e Gradle 9.8.0. O template oficial Fabric na branch `26.4.1`, consultado em 27/12/2026, já usa Loom `1.20-SNAPSHOT` e Gradle `9.9.4`; esta base segue o template específico da versão escolhida.

## Mapeamento dos componentes

| Origem Bedrock | Destino Java | Estado |
|---|---|---|
| `combat_state.js` | `core/combat/CombatState.java`, `CombatMove.java`, `CombatPhase.java` | Portado para Java puro |
| `input_buffer.js` | `core/input/InputBuffer.java` e records auxiliares | Portado para Java puro |
| `sweep_geometry.js` | `core/geometry/SweepGeometry.java` | Portado para Java puro |
| `combat_test_logic.js` | `core/math/CombatMath.java` | Portado para Java puro |
| `main.js` | Entrypoints Fabric + futuros controladores por evento/tick | Apenas esqueleto Fabric |
| `combat_test.js` | Adaptadores Java usando entidades, projéteis e eventos Fabric/vanilla | Pendente |
| Itens JSON BP/RP | Registros de itens, componentes e assets Java | Item `warrior_style` registrado como placeholder; demais assets pendentes |

## Regras portadas sem alteração intencional

### Fases temporais

- Disparo de Flecha: Startup 2, Active 1, Recovery 7 ticks.
- Corte Ascendente: Startup 5, Active 2, Recovery 8 ticks.
- Avanço Cortante: Startup 3, Active 4, Recovery 9 ticks.
- Uma ação ocupada não pode ser substituída nem enfileirada por outra ação.
- Os limites de transição são contados a partir do limite anterior, preservando durações exatas quando a atualização ocorre a cada tick.
- Corte Rápido não está nesta máquina: no design histórico ele usa a cadência nativa do ataque de espada, não Startup/Active/Recovery especial.

### Prefixos de entrada

Os prefixos diagnósticos portados são `D>D`, `D>J`, `D>D>J`, `J>D`, `J>J` e `D>J>D`, com no máximo seis ticks entre eventos sequenciais e exigência de ticks distintos. Eles **não** definem por si só o mapeamento final dos golpes; essa etapa continua pendente de aprovação/especificação.

### Geometria e matemática

- Alcance e largura horizontal são parâmetros de região de sweep; a coordenada vertical é medida relativamente à origem do atacante.
- O Avanço Cortante usa referência de 2 blocos em quatro ticks Active (0,5 bloco/tick), ainda sujeita à validação de física/colisão no Minecraft Java.
- O Corte Ascendente usa região de referência até +2 blocos na PoC Bedrock 0.3.6. A geometria Java deve ser validada com as dimensões das hitboxes das entidades Java.
- A correção de velocidade não deve ser confundida com teleporte; a integração Java deverá aplicar os vetores pela física/velocidade da entidade.
- Redução de guarda de 50% é provisória e foi portada apenas para manter o comportamento de referência da PoC 0.3.6. A especificação Java histórica da guarda virtual tinha regras diferentes e precisa ser reconciliada antes de implementar a defesa real.

## Trinkets Updated e slot dedicado

O Trinkets original (Emi) não é a dependência escolhida para 26.4.1. A base utiliza **Trinkets Updated**, fork mantido por Patbox, baseado no projeto original e com build `4.3.2+26.4.1` publicada para Fabric/NeoForge em 26/12/2026. A licença declarada é MIT.

- Projeto: https://github.com/Patbox/trinkets
- Versão: https://modrinth.com/mod/trinkets-updated/version/4.3.2+26.4.1
- Dependência Gradle: `eu.pb4:trinkets:4.3.2+26.4.1`
- Repositório Maven: `https://maven.nucleoid.xyz/releases`
- Mod ID: `trinkets_updated`
- Slot adicionado: `hand/fighting_style`
- Entidade que recebe o slot: `player`
- Item aceito pelo slot: `fightingcraft:warrior_style`

A configuração foi feita com os arquivos de dados descritos pelo README e pelos exemplos do próprio projeto; nenhum código-fonte do Trinkets Updated foi copiado para o FightingCraft. A compatibilidade do build e a exibição do slot ainda precisam ser confirmadas executando o jogo.

## Decisões ainda abertas

1. **Loader:** esta base assume Fabric. Não adicionar NeoForge como alvo paralelo sem decisão nova.
2. **Equipamento virtual:** espada, escudo e arco devem continuar sendo representações visuais do estilo, não itens funcionais que dependam do inventário real do jogador, salvo nova decisão.
3. **Guarda:** conciliar a PoC Bedrock (redução ampla de dano) com o design Java histórico (escudo virtual direcional, regras de bloqueio e Startup/Recovery específicos).
4. **Input:** definir como a leitura de `D`, `J`, `A1`, `A2` e direções será dividida entre input local e validação do servidor, com suporte a teclado/mouse e gamepad onde possível.
5. **Lock-on/câmera:** adaptar as regras de design para as APIs e possibilidades reais do Java 26.4.1.
6. **Integração vanilla:** ataques, armadura, encantamentos, invulnerabilidade temporária, knockback, escudos e PvP precisam ser testados com o sistema real do Java, não inferidos da PoC Bedrock.

## Regras para a migração

- Preservar `Bedrock/` sem alterações.
- Manter lógica pura separada de chamadas do Minecraft.
- Pesquisar código e APIs compatíveis com exatamente 26.4.1 antes de implementar cada integração.
- Verificar licença de qualquer código de terceiros antes de reutilizar.
- Não copiar fontes decompiladas do Minecraft para o repositório. Inspeção local pode orientar a implementação, mas somente código próprio deve ser commitado.
- Diferenciar explicitamente requisito aprovado, hipótese técnica, parâmetro provisório e comportamento validado no jogo.

## Estado desta entrega

- [x] Estrutura inicial do projeto Fabric.
- [x] Entrypoints mínimo de servidor/cliente.
- [x] Port da máquina de estados.
- [x] Port dos prefixos de entrada.
- [x] Port da geometria de sweep.
- [x] Port dos cálculos matemáticos.
- [x] Testes automatizados escritos para o núcleo.
- [ ] Compilação Gradle com JDK 25 (ambiente de geração disponível só com JDK 21).
- [ ] Execução dentro do Minecraft 26.4.1.
- [x] Registro inicial do item `fightingcraft:warrior_style` e slot de dados `hand/fighting_style` (validação visual em jogo pendente).
- [ ] Ativação/saída da postura e leitura dos inputs.
- [ ] Integração dos golpes ao combate vanilla.
