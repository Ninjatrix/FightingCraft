# **GDD & Documentação Técnica — FightingCraft (Título Provisório)**

**Versão do documento: v55 — 20/12/2026**

> **Plataforma ativa:** Minecraft Bedrock Edition (Add-On). A documentação Java/Fabric abaixo do histórico foi substituída pela arquitetura Bedrock. O histórico anterior foi mantido apenas para continuidade.

# **1. Protocolo de Continuidade para IA (AI Handoff & Regras de Governança)**
Esta seção garante que qualquer assistente de IA que assuma o projeto mantenha total alinhamento com as decisões já tomadas e com o fluxo de trabalho definido pelo criador.

## **1.1. Papel da IA e Perfil do Criador**
  - **Papel da IA:** atuar como programador experiente e criador de Add-Ons para Minecraft Bedrock, com domínio prático de Behavior Packs, Resource Packs, JSON e Script API.
  - **Nível técnico do criador:** possui base em lógica de programação e experiência com **Python** e **C/C++**, mas tem pouca experiência prática desenvolvendo projetos grandes e está começando no desenvolvimento de Add-Ons Bedrock e JavaScript.
  - **Abordagem didática:** explicar cada etapa, arquivo e trecho de código de forma clara, progressiva e acessível, relacionando conceitos novos aos fundamentos de lógica e às linguagens que o criador já conhece. Quando entregar código, explicar a função dos arquivos e as partes importantes sem transformar a resposta em uma sequência excessiva de microetapas.
  - **Fluxo de desenvolvimento:** a IA deve pesquisar, propor a arquitetura e gerar os arquivos completos com comentários úteis. O criador analisa, valida e modifica quando desejar. Alterações devem ser agrupadas em conjuntos coerentes; sempre que um arquivo for alterado, fornecer seu conteúdo completo ou um pacote atualizado, evitando instruções ambíguas de edição manual. Quando houver uma estrutura BP/RP pronta, o assistente deve gerar e validar diretamente o pacote-fonte `.zip`; o criador confirmou que está utilizando os ZIPs fornecidos nesta conversa, sem precisar solicitar ao Gemini que refaça o empacotamento. O Gemini permanece opcional para essa finalidade.
  - **Plataformas de trabalho e teste:** o desenvolvimento deve poder avançar usando apenas o celular Android. Sempre que possível, entregar pacotes `.mcaddon` ou arquivos prontos para importação no Bedrock Android. O computador Windows poderá ser usado posteriormente para edição em lote, organização do repositório e testes adicionais, mas não será requisito para continuar o planejamento ou preparar arquivos.
  - **Idioma e nomenclatura:** comunicação em português; nomes técnicos, IDs, variáveis e arquivos em inglês, usando `snake_case` para identificadores quando aplicável.

## **1.2. Regras Inegociáveis de Trabalho**
  - **Regra 1 — Palavra final do criador:** decisões importantes de design, arquitetura, nomenclatura, dependências e criação de arquivos precisam da aprovação do criador. Não transformar uma sugestão da IA em decisão aprovada sem confirmação.
  - **Regra 2 — Documentação viva:** toda decisão aprovada, mudança de escopo, resultado de teste e alteração técnica relevante deve ser registrada neste documento.
  - **Regra 3 — Implementação e testes incrementais:** aprovar a base necessária das mecânicas principais, implementar em conjuntos coerentes e testar assim que cada conjunto estiver funcional. Não exigir planejamento antecipado de todas as exceções, conflitos ou políticas multiplayer. Tratar problemas adicionais quando testes reais demonstrarem sua necessidade.
  - **Regra 4 — Pesquisa obrigatória de código reaproveitável:** antes de implementar qualquer sistema, procurar ativamente por fontes que contenham **código funcional ou exemplos concretos que possam ser aproveitados/adaptados**. Não limitar a pesquisa a explicações conceituais ou tutoriais sem código.
      - Priorizar documentação oficial da Microsoft/Mojang, repositórios oficiais de exemplos, amostras de Behavior Packs/Resource Packs e exemplos da Script API.
      - Complementar com projetos públicos de Add-Ons, bibliotecas e repositórios open-source que implementem mecânicas semelhantes.
      - Procurar exemplos específicos da versão do Minecraft Bedrock e da versão do módulo `@minecraft/server` que serão utilizadas.
      - Inspecionar o código real, os arquivos JSON e o fluxo de eventos; não presumir que um snippet funciona apenas porque aparece em um tutorial.
      - Registrar no GDD ou no registro técnico: URL, projeto/arquivo, versão/API, parte reaproveitável, adaptação necessária e licença/termos de uso.
      - Verificar a licença antes de copiar ou incorporar código. Preferir código com licença explícita e compatível; respeitar atribuição, avisos de copyright e condições de redistribuição. Se a licença não estiver clara, usar a fonte como referência de estudo e escrever uma implementação própria.
      - Reutilizar padrões e trechos compatíveis sempre que isso reduzir risco e trabalho, mas revisar, testar e adaptar o código ao FightingCraft. Não copiar código indiscriminadamente nem introduzir dependências desnecessárias.
      - Não incluir código proprietário do Minecraft, conteúdo extraído de arquivos do jogo ou material sem autorização no repositório/distribuição do Add-On.
  - **Regra 5 — Fontes e precisão técnica:** distinguir no documento o que é decisão aprovada, o que é evidência de documentação oficial, o que é exemplo comunitário, o que é hipótese técnica e o que já foi testado no jogo. Sempre citar links e versões. APIs em pré-lançamento/experimental não devem ser tratadas como dependências estáveis sem aprovação explícita.
  - **Regra 6 — Não inventar compatibilidade:** confirmar a versão do Bedrock, a versão estável da Script API e os requisitos do dispositivo antes de fixar manifests e módulos. Se uma API não suportar uma mecânica, explicar a limitação e apresentar alternativas antes de alterar o design.
  - **Regra 7 — Preservar o progresso do jogador:** código de sessão não deve apagar, substituir ou consumir itens normais do jogador sem regra aprovada. Itens temporários devem ser identificáveis pelo ID/tag do FightingCraft e sua remoção deve atingir somente os itens criados pelo próprio Add-On.
  - **Regra 8 — Escopo enxuto:** implementar primeiro a base aprovada. Não ampliar o projeto com menus, sistemas de proteção, exceções ou recursos adicionais sem necessidade demonstrada ou aprovação do criador.

## **1.3. Checkpoint Atual do Projeto**
| Atributo | Estado / Detalhes |
| :- | :- |
| **Título Provisório** | **FightingCraft** |
| **Plataforma ativa** | **Minecraft Bedrock Edition — Add-On**. A frente Java/Fabric foi abandonada como alvo ativo em 15/12/2026. |
| **Estado Atual** | As Fases 1 e 2 estão concluídas. A referência funcional da Fase 2 permanece na revisão **0.2.5**. As PoCs 0.3.1 e 0.3.3 validaram em jogo a guarda `D + A2` com redução ampla de dano e o controlador temporal, respectivamente; o criador também testou a 0.3.4 e relatou funcionamento perfeito. A decisão vigente mantém a redução para qualquer tipo de dano, sem cancelamento e sem exceção para machados; 50% segue provisório. A 0.3.5 reduziu o alcance dos sweeps e elevou a referência vertical do Corte Ascendente. A **0.3.6** ajusta explicitamente o deslocamento físico do Avanço Cortante para uma meta de 2 blocos em quatro ticks Active, com parada horizontal ao entrar em Recovery, e normaliza a velocidade vertical inicial da criatura atingida pelo Corte Ascendente para a referência de aproximadamente 2 blocos de elevação. A 0.3.6 passou por validação offline e aguarda teste no Minecraft. Animações de escudo/arco e integração final ao Input Buffer continuam pendentes. |
| **Dispositivos suportados** | **Teclado + Mouse, Gamepad e Touch.** Touch voltou ao escopo. Os comandos não precisam ser simplificados nem redesenhados para facilitar seu uso no touch; o objetivo é suportar o mesmo sistema de comandos, respeitando limitações reais da API. |
| **Namespace oficial** | `fg:` com identificadores em inglês (`snake_case`, ex.: `fg:warrior_style`). |
| **Stack ativa** | JavaScript usando `@minecraft/server` **2.12.0**, Behavior Pack (BP) e Resource Pack (RP). A 0.3.6 utiliza `Entity.getVelocity()` e `Entity.applyImpulse()` para ajustar a velocidade horizontal do jogador e a velocidade vertical inicial do alvo sem teleporte, mantendo as colisões sob controle da física do Minecraft. Os manifests declaram `min_engine_version` `[1, 27, 0]`. |
| **Postura de Combate** | O jogador usa `fg:warrior_style` para ativar. O item é substituído por `fg:exit_stance` no mesmo slot; `fg:switch_target` e `fg:warrior_weapon` ocupam dois espaços vazios adicionais. Ao sair, os utilitários da sessão são removidos e `fg:warrior_style` é restaurado no slot do item de saída. |
| **Próximo passo imediato** | Importar e testar `FightingCraft_WarriorStyle_SkillTests_0.3.6.mcaddon`. Medir se o Avanço Cortante percorre aproximadamente 2 blocos em terreno plano, conferir o valor informado ao entrar em Recovery e testar colisões contra paredes. No Corte Ascendente, medir a elevação real das criaturas e conferir a faixa vertical de até +2 blocos. Reconfirmar guarda ampla, ausência de cancelamento por machado, tempos e regra de um acerto por entidade. |
| **Frente Java** | **Fora do escopo ativo.** Decisões e histórico Java anteriores são preservados apenas como histórico; não devem orientar a implementação Bedrock quando houver conflito. |
| **Protótipo arquivado** | O arquivo `FightingCraft_Phase2_Prototype.zip` identificado na biblioteca contém uma estrutura Java/Fabric com Trinkets, não um Add-On Bedrock. Não reutilizar essa estrutura como base do BP/RP. Código ou decisões Java só podem ser reaproveitados como referência conceitual, após pesquisa e adaptação. |

# **2. Visão Geral do Projeto (Game Design Document)**
  - **Título Provisório:** **FightingCraft**
  - **Conceito:** Projeto experimental para **Minecraft Bedrock Edition**, distribuído como Add-On (Behavior Pack + Resource Pack), que adapta conceitos de jogos de luta (*motion inputs*, *input buffer*, dash/corrida, *lock-on*, câmera em terceira pessoa e futuros *supers*) como uma mecânica alternativa de combate dentro da experiência normal do Minecraft, sem transformar o jogo em um jogo de luta tradicional.
  - **Objetivo:** Permitir que o jogador utilize estilos de luta equipáveis como opção tática de combate contra outros jogadores (PvP), criaturas comuns (PvE) e chefes (como Ender Dragon e Wither), mantendo toda a especificação documentada para estudo, evolução e continuidade por IA. O escopo ativo é exclusivamente Bedrock; a implementação Java/Fabric foi descontinuada.
  - **Pilares de Design:**
      - **Responsividade Rítmica:** Leitura de comandos adaptada ao ritmo fixo de 20 ticks por segundo (50 ms por ciclo) do Minecraft.
      - **Controles multiplataforma:** o mesmo sistema lógico deve funcionar em teclado/mouse, gamepad e touch. Não há exigência de facilitar ou simplificar a notação para touch; a compatibilidade técnica será validada no jogo.
      - **Perspectiva de Combate 3D (Câmera Dinâmica):** Ao ativar a Postura de Combate, a câmera muda automaticamente para **terceira pessoa dinâmica**, inspirada em jogos de luta 3D como Tekken e Soulcalibur. Durante a postura, o jogador não controla manualmente a câmera; o sistema ajusta enquadramento, posição e acompanhamento para manter a leitura do combate. As regras exatas de enquadramento e foco serão detalhadas junto ao Lock-on.
      - **Flexibilidade Tática:** Transição fluida entre movimentação livre exploratória e combate concentrado via Lock-on, complementada por mobilidade rápida (Dash e Corrida).
      - **Identidade por Equipamento:** Cada item do projeto atua como um canalizador exclusivo, habilitando uma lista de golpes (*moveset*) própria.
      - **Estética e Recursos Vanilla-First:** Priorizar ao máximo o reaproveitamento de texturas, modelos, partículas, sons e projéteis originais do Minecraft, reduzindo o tempo de produção artística e mantendo o projeto visualmente integrado ao jogo base. Todos os estilos de luta devem ser inspirados em elementos, mecânicas ou criaturas do próprio universo Minecraft.
      - **Mecânica Alternativa Integrada ao Minecraft:** Os estilos funcionam como uma opção alternativa de combate dentro do fluxo normal do jogo (sobrevivência, exploração, PvP e lutas contra bosses como Ender Dragon e Wither), coexistindo com os equipamentos e regras do Minecraft vanilla.
      - **Variedade Tática (Ofensiva, Defesa e Utilidade):** Os movesets dos estilos não se limitam apenas a ataques diretos; incorporam mecânicas defensivas (bloqueio, aparar, posturas), mobilidade e utilidades alinhadas à identidade de cada estilo.

---

# **3. Mecânicas e Regras Confirmadas**

## **3.1. Postura de Combate, Câmera e Itens Temporários na Hotbar — Bedrock**
  - **Escopo ativo:** esta seção descreve a implementação para Minecraft Bedrock Edition por meio de Behavior Pack, Resource Pack e Script API. Não existe slot Trinkets nem slot de equipamento personalizado no escopo ativo.
  - **Item de estilo:** cada estilo de luta é representado por um item próprio. No MVP, `fg:warrior_style` ativa a Postura do Warrior Style. Apenas possuir o item no inventário não ativa a Postura; é necessário usá-lo na hotbar.
  - **Postura como estado separado:** o estado da Postura é mantido pelo FightingCraft por jogador. Ao ativar, o sistema registra `fg:warrior_style` como estilo ativo e passa a aceitar os comandos do Warrior Style. O modelo de dados deve permitir estilos futuros sem reescrever o núcleo.
  - **Três itens utilitários temporários:** durante a Postura, os três itens de sessão são `fg:exit_stance`, `fg:switch_target` e `fg:warrior_weapon`. O primeiro substitui temporariamente o item de estilo no mesmo slot; os outros dois são inseridos em espaços vazios.
  - **`fg:exit_stance` — Sair da Postura:** encerra a Postura, solicita a limpeza dos estados de combate e restaura `fg:warrior_style` no slot atualmente ocupado pelo item de saída.
  - **`fg:switch_target` — Trocar Alvo:** quando o Lock-on for implementado, adquire um alvo se não houver trava ativa ou avança para o próximo alvo elegível. A ordem de seleção continua sendo a aprovada na Etapa 5.
  - **`fg:warrior_weapon` — Item Principal de Combate:** serve como canal de entrada do moveset ativo. O uso/ataque desse item deverá fornecer os eventos necessários para reconhecer `A1`, `A2` e combinações. Não é uma espada vanilla funcional, não fornece dano, velocidade, encantamentos ou durabilidade de arma.
  - **Ativação:** ao usar `fg:warrior_style`, o script confirma que o item está no slot selecionado, substitui esse stack por `fg:exit_stance` no mesmo slot e insere `fg:switch_target` e `fg:warrior_weapon` em dois espaços vazios adicionais da hotbar. A postura só é marcada como ativa depois de confirmar a inserção dos três itens de sessão.
  - **Espaço disponível:** a implementação atual requer dois espaços vazios adicionais na hotbar, além do slot ocupado por `fg:warrior_style`. Não move nem sobrescreve itens existentes. Se não houver espaço suficiente, a ativação é recusada sem iniciar a sessão.
  - **Saída e restauração:** o script procura `fg:exit_stance` associado à sessão atual no inventário e restaura `fg:warrior_style` no slot em que encontrar o item de saída. `fg:switch_target` e `fg:warrior_weapon` são removidos somente quando seus IDs e a propriedade dinâmica da sessão corresponderem à sessão ativa. Não usar `clearAll()`.
  - **Estado de teste:** ativação, substituição do item no mesmo slot, disponibilização dos dois utilitários adicionais, saída, restauração do item de estilo e exibição dos quatro sprites vanilla foram confirmadas pelo criador no Minecraft Bedrock Beta 1.27.0.22 em Android. A movimentação manual dos utilitários para outros slots e cenários de interrupção ainda precisam de testes específicos.
  - **Preservação de dados futuros:** a implementação atual recria um `ItemStack` simples `fg:warrior_style` ao sair. Como o item ainda não carrega dados de tier/progressão nesta fase, o teste atual é válido. Antes de implementar tiers, a restauração deverá preservar os dados persistentes do item (por exemplo, tier, propriedades dinâmicas e demais metadados relevantes), em vez de reconstruir apenas um item básico.
  - **Câmera:** ao ativar a Postura, o Add-On deverá solicitar a câmera de combate em terceira pessoa. Ao sair, deverá limpar a câmera personalizada e retornar à perspectiva normal. O comportamento dinâmico completo continua sujeito às capacidades e limitações da Camera API Bedrock.
  - **Implementos visuais:** espada, escudo e arco continuam sendo representações visuais das habilidades. Não são armas vanilla funcionais nem fontes de atributos, durabilidade ou encantamentos. `fg:warrior_weapon` é o item utilitário real que serve de interface de controle; sua aparência não o transforma em espada funcional.
  - **Itens de teste especiais:** `fg:test_arrow_shot`, `fg:test_rising_slash` e `fg:test_dash_slash` podem ser fornecidos via Criativo/comando para testar habilidades isoladamente. Não são itens utilitários de sessão e não devem ser removidos ao sair da Postura.
  - **Inventário e comandos gerais:** a intenção de design aprovada é restringir ações gerais incompatíveis com a Postura, mantendo movimento, agachamento, pulo, ataques e os três itens de controle. A Script API não deve ser presumida capaz de bloquear todo tipo de interação/atalho nativo; a lista real será mapeada e testada. Não alterar silenciosamente a experiência vanilla fora do que a API permitir.

## **3.2. Mapeamento de Controles e Notação (Teclado/Mouse, Gamepad e Touch)**
  - **Diretriz de Dispositivos:** o Add-On deve suportar **Gamepad, Teclado + Mouse e Touch**. O criador autorizou reintroduzir touch, mas não exige simplificação dos comandos nem uma notação alternativa para esse dispositivo. O objetivo é preservar as mesmas regras lógicas e adaptar apenas a captura técnica às entradas que a API realmente disponibilizar.
  - **Notação Oficial de Comandos (Padrão Compacto — FGC):**
      - **Siglas de Entrada:**
          - **`N`** : Neutro de postura (nenhum comando de postura — `D` ou `J` — pressionado). As direções de movimentação (`F`, `B`, `L`, `R`) não anulam o neutro; portanto, ataques neutros podem ser executados enquanto o jogador se movimenta.
          - **`D`** : *Down* / Agachar (`Shift` / Botão de agachar no gamepad).
          - **`J`** : *Jump* / Pulo (`Espaço` / Botão de pulo no gamepad).
          - **`F` / `B` / `L` / `R`** : Direções de movimento (*Forward* / Frente, *Back* / Trás, *Left* / Esquerda, *Right* / Direita).
          - **`A1`** : Ataque 1 (Botão Esquerdo do mouse / Botão principal no gamepad / toque de ataque). **Diretriz v43:** golpes que utilizam `A1` ficam **restritos a curta distância (contato direto com a criatura/alvo)** para evitar falhas de captura de ataque no ar em controles touch (na PoC `0.2.6`, `playerSwingStart:Attack` não disparou ao atacar o ar no touch, enquanto `entityHitEntity` confirma contato).
          - **`A2`** : Ataque 2 (Botão Direito do mouse / Botão secundário no gamepad / uso do item). **Diretriz v43:** permanece **livre de restrições de alcance**, servindo para comandos à distância e comandos carregados (*charge*: segurar e soltar). **Bloqueio v44:** com `D` mantido, pressionar e manter `A2` ativa a guarda; a proteção permanece enquanto os dois estados estiverem ativos.
          - **`A3`** : **Substituído como diretriz ativa (v43).** Originalmente definido como `A1 + A2` simultâneos dentro da janela de tolerância curta em ticks; devido às limitações de detecção simultânea da API Bedrock, será substituído por comandos *charge* (*hold & release*) via `A2` (padrão `[A2] > ... > ]A2[`). Mantido apenas como referência histórica até a aprovação do remapeamento final.
      - **Operadores de Notação:**
          - **`>`** : **Sequência (*Link*)** — Comando executado logo após o anterior dentro da janela do *Input Buffer*.
          - **`+`** : **Simultâneo** — Comandos executados ao mesmo tempo dentro da janela de tolerância simultânea.
          - **`[ ]`** : **Segurar (*Hold*)** — Manter o botão ou direção pressionado (ex.: `F > [F]` ou `[A2]`).
          - **`] [`** : **Soltura (*Release*)** *(novo — v43)* — Soltar um botão ou direção previamente mantido pressionado (ex.: `]A2[` indica soltar `A2`). Usado em comandos carregados (*charge*) no padrão `[A2] > ... > ]A2[` (ex.: `[A2] > D > D > ]A2[`).
          - **`~`** : **Transição Rápida (*Plink*)** — Pressionar o segundo comando quase imediatamente após o primeiro.
          - **`xx`** : **Cancelamento (*Cancel*)** — Reservado exclusivamente para combos e **Supers** futuros, indicando interromper um golpe direto em outro (ex.: `Corte Rápido xx Corte Ascendente`).
  - **Movimentação Padrão e Mobilidade Rápida (`F` / `B` / `L` / `R`):**
      - **Andar / Órbita:** Movimento contínuo normal no espaço 3D (ou orbital ao redor do alvo durante o Lock-on), sem interferir nas sequências de ataque.
      - **Dash (`Dir > Dir`, ex.: `F > F`):** Executar dois toques separados na mesma direção (`F`, `B`, `L` ou `R`) dentro de uma janela curta de ticks. Cada toque exige pressionar e soltar; se o jogador já estiver segurando a direção para se movimentar, deverá soltá-la primeiro para rearmar o reconhecimento e então realizar o novo padrão pressionar–soltar–pressionar. O segundo toque válido inicia um impulso próprio do FightingCraft, sujeito a *cooldown*.
      - **Corrida (`Dir > [Dir]`, ex.: `F > [F]`):** manter a segunda entrada após o toque duplo sinaliza a transição para a Corrida e solicita automaticamente o sprint nativo do Minecraft, sem exigir que o jogador pressione também Ctrl ou clique o analógico esquerdo. O FightingCraft não aplicará multiplicador de velocidade próprio; a velocidade, as condições e os efeitos serão os do sprint vanilla. A forma técnica de solicitar o estado nativo será investigada por plataforma. O Dash permanece disponível nas quatro direções; a Corrida só existirá nas direções/condições aceitas pelo sprint nativo, sem sprint personalizado para trás ou para os lados.
      - **Nota sobre Direcionais em Comandos:** Direcionais não são usados nos *motion inputs* de ataque; ficam reservados apenas para movimentação e futuras mecânicas de mobilidade (como esquivas, a detalhar posteriormente).
  - **Estruturas Base *(6 Padrões originais — em revisão v43)*:**
      > **Revisão v43:** as seis estruturas abaixo foram originalmente aprovadas com `A3` (`A1+A2`). Com a substituição de `A3` por comandos *charge* (*hold & release*) via `A2` (`[A2] > ... > ]A2[`, ex.: `[A2] > D > D > ]A2[`) e a restrição de `A1` a curta distância (contato), os seis padrões passam por revisão para integrar a nova mecânica de carga. **Comandos simples como `[D] > A2` foram rejeitados** para evitar ativações acidentais. O remapeamento definitivo e os tempos mínimos de carga ainda aguardam validação técnica e aprovação do criador.
      1. `D > D+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*
      2. `D > J+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*
      3. `D > D > J+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*
      4. `J > D+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*
      5. `J > J+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*
      6. `D > J > D+A[1/2/3]` *(histórico; `A3` em substituição por carga em `A2`)*

  - **Mapeamento técnico preliminar no Bedrock:** `D` e `J` devem ser associados aos eventos de agachar e pular. A documentação estável expõe `Player.inputInfo`, `InputInfo.getButtonState()`, `getMovementVector()` e `WorldAfterEvents.playerButtonInput`. A enumeração `InputButton` documentada atualmente inclui `Jump` e `Sneak`; a documentação observa que, em interfaces touch, `Sneak` pode ser emitido por no máximo 1 tick mesmo que o dedo permaneça pressionado. Isso não invalida o uso de `D` como borda de entrada, mas precisa ser considerado em qualquer regra de hold.
  - **Ataques no Bedrock:** a API documenta `WorldAfterEvents.playerSwingStart` para detectar o início de um balanço do braço e componentes personalizados de item com eventos como `onUse`/`onHitEntity`. Esses eventos são candidatos para mapear `A1` e `A2` quando `fg:warrior_weapon` estiver ativo. Eles não equivalem automaticamente a acesso bruto e contínuo ao estado físico de todos os botões; a associação entre teclado, gamepad e touch precisa ser validada em protótipo.
  - **Substituição de `A3` e comandos *charge* (*hold & release*) — v43:** como a API Bedrock documentada expõe apenas eventos pontuais para ataque/uso e não permite confirmar sobreposição física de `A1+A2`, a diretriz atual substitui `A3` por comandos de carga em `A2` no formato `[A2] > ... > ]A2[` (ex.: `[A2] > D > D > ]A2[`). A viabilidade técnica da captura de soltura (`]A2[`) permanece pendente de validação, pois `world.beforeEvents.itemUse` é pontual e `onReleaseUse` consta como *pre-release* na documentação consultada. Nenhuma alternativa final de captura ou tempo mínimo de carga está aprovada ainda.
  - **Touch sem simplificação:** não criar comandos exclusivos, atalhos mais fáceis ou uma notação alternativa para touch por iniciativa própria. A mesma notação é o objetivo; qualquer diferença inevitável de captura deve ser documentada como limitação técnica, não como mudança de design.
### **Regras Iniciais do Input Buffer (especificação anterior — remapeamento v43/v44 pendente)**
> **Nota de precedência v45:** esta subseção preserva o modelo anterior do Input Buffer para rastreabilidade. As referências a `A3` e sua latência estão históricas; `N+A2` não é mais o comando de Bloqueio. O Bloqueio ativo é ativado com `D` mantido + `A2` pressionado, permanece enquanto ambos estiverem pressionados e termina ao soltar qualquer um. Outros comandos exigem `D` solto. A PoC 0.2.8 implementa somente um primeiro reconhecedor diagnóstico de `D>D`, com janela inclusiva de 6 ticks por fonte independente; isso **não equivale ao Input Buffer completo**. A expansão para outras sequências depende da validação em jogo e da escolha dos sinais confiáveis de `D`, `J`, `A1` e `A2`.
  - **Unidade de tempo:** a leitura utiliza ticks do Minecraft; cada tick corresponde a aproximadamente **50 ms**.
  - **Janela máxima entre entradas sequenciais:** até **6 ticks (300 ms)** entre os comandos que compõem uma sequência.
  - **Tolerância de simultaneidade:** até **1 tick (50 ms)** para reconhecer entradas descritas com `+`, incluindo `A3` (`A1+A2`) e combinações como `J+A1`.
  - **Bordas de entrada:** `D` e `J` são registrados no buffer no momento em que passam de soltos para pressionados (*borda de subida*), e não a cada tick em que permanecem pressionados.
  - **Repetição de uma mesma entrada:** para registrar novamente o mesmo botão de postura, o jogador precisa soltá-lo e pressioná-lo outra vez.
  - **Regra específica histórica de `D > J+A1`:** o jogador deve **soltar `D` antes de pressionar `J`**. Depois disso, `A1` deve ser pressionado simultaneamente a `J` ou dentro da tolerância anterior de 1 tick. Esta estrutura ainda precisa ser revista para compatibilidade com a regra v44 de Bloqueio e o remapeamento de `A1`; não implementar até nova aprovação.
  - **Interpretação de `N`:** representa a ausência de `D` e `J` pressionados; a movimentação direcional (`F`, `B`, `L`, `R`) pode continuar ativa sem invalidar comandos neutros, como `N+A1` e `N+A2`.
  - **Isolamento por jogador:** cada jogador possui seu próprio buffer temporal, sem compartilhar entradas com outros jogadores.
  - **Prioridade de reconhecimento (regra aprovada):** quando uma mesma sequência de entradas puder corresponder a mais de uma estrutura completa, deve prevalecer a estrutura mais longa/específica. Por exemplo, `D > J > D+A1` (estrutura 6) tem prioridade sobre `J > D+A1` (estrutura 4), caso ambas possam ser reconhecidas a partir do mesmo conjunto de entradas. Uma sequência incompleta nunca deve disparar um golpe.
  - **Limpeza do buffer:** limpar os registros após o reconhecimento de um golpe, quando as entradas expirarem da janela temporal ou quando a Postura de Combate for encerrada.
  - **Estado da especificação:** base histórica aprovada anteriormente, mas em revisão v43/v44. A PoC 0.2.7 foi testada; a análise do código revelou que seu diagnóstico D>D usava 12 ticks e mostrava 6 ticks somente como referência. A PoC 0.2.8 implementa o primeiro reconhecedor temporal limitado a D>D com janela inclusiva de 6 ticks; o resultado em jogo ainda precisa ser confirmado. A substituição de A3, o Bloqueio v44 e o remapeamento das seis estruturas continuam sujeitos à consolidação e aprovação. A janela de 6 ticks é um parâmetro temporal provisório, não um parâmetro de balanceamento.

### **Especificação Detalhada do Input Buffer — base histórica em revisão v43/v44**
*Esta subseção registra a especificação anterior. A aprovação original não significa que o modelo de entradas continue integralmente ativo: A3 foi substituído como diretriz por Charge em A2, o Bloqueio foi remapeado em v44 e as seis estruturas precisam de revisão. A PoC 0.2.8 contém apenas o primeiro reconhecedor diagnóstico D>D; o motor geral continua não implementado. Os parâmetros temporais continuam sujeitos a validação prática.*

#### **1. Registro das entradas**
  - O sistema observa as entradas relevantes a cada tick e registra `D`, `J`, `A1` e `A2` somente quando passam do estado solto para pressionado (*borda de subida*).
  - Uma entrada mantida pressionada não gera novos registros nem repete ataques automaticamente. Para registrar novamente o mesmo botão, é necessário soltá-lo e pressioná-lo outra vez.
  - `A3` é uma entrada composta, derivada da ativação de `A1` e `A2` dentro da tolerância simultânea; não é um botão independente.
  - As direções `F`, `B`, `L` e `R` continuam fora do buffer de comandos de ataque. Movimentar-se ou orbitar o alvo não invalida uma sequência.

#### **2. Janelas temporais e simultaneidade**
  - A janela sequencial provisória de **6 ticks (300 ms)** é medida entre o início de uma etapa e o início da etapa seguinte. Para uma etapa simultânea, considera-se o primeiro componente pressionado como seu início.
  - O limite de 6 ticks é inclusivo: diferença de até 6 ticks é válida; 7 ticks ou mais expira a tentativa anterior.
  - A tolerância provisória para combinações com `+` é de **1 tick (50 ms)**. As bordas de subida dos componentes podem ocorrer em qualquer ordem, desde que a diferença entre a primeira e a última seja de no máximo 1 tick.
  - Uma combinação só é reconhecida quando os componentes também permanecem pressionados simultaneamente durante pelo menos uma amostra de leitura. Portanto, proximidade temporal sem sobreposição real dos estados pressionados não é suficiente.
  - Para `A3`, `A1` e `A2` formam uma única entrada composta: ambos devem ser pressionados dentro da tolerância e permanecer simultaneamente pressionados durante pelo menos uma amostra.
  - Em `J+A3`, os três componentes (`J`, `A1` e `A2`) devem formar um único grupo simultâneo, com diferença máxima de 1 tick entre a primeira e a última borda de subida e sobreposição real dos estados pressionados.

#### **3. Ordem e repetição das estruturas**
  - O operador `>` exige que a etapa seguinte comece depois da etapa anterior. Uma combinação simultânea é uma única etapa e não pode substituir duas etapas sequenciais.
  - Estruturas com repetição do mesmo botão exigem uma nova borda de subida: `D > D` exige soltar `D` antes do segundo `D`; `J > J` exige soltar `J` antes do segundo `J`.
  - **Corte Ascendente (`D > J+A1`):** o jogador deve soltar `D` antes da borda de subida de `J`. `A1` pode ser pressionado junto de `J` ou dentro da tolerância de 1 tick, respeitando também a sobreposição real dos estados pressionados.
  - **Estrutura 6 (`D > J > D+A[1/2/3]`):** o primeiro `D` precisa ser solto antes da segunda borda de subida de `D`, mas não é obrigatório soltá-lo antes de pressionar `J`. A exigência especial de soltar `D` antes de `J` permanece restrita ao comando `D > J+A1` do Corte Ascendente.

#### **4. Reconhecimento de `A1`, `A2` e `A3`**
  - `A1` e `A2` são entradas individuais; `A3` é a combinação simultânea de ambas.
  - Para evitar executar um golpe individual antes de perceber que o jogador pretendia executar `A3`, o reconhecedor aguarda o fim da tolerância de 1 tick antes de confirmar `A1` ou `A2` como entrada individual.
  - Essa espera pode acrescentar até **1 tick (50 ms)** de latência aos ataques individuais `A1`/`A2`. Ela também permite reconhecer combinações como `J+A1` quando o ataque é pressionado um tick antes de `J`.
  - `N+A1` e `N+A2` só são reconhecidos quando `D` e `J` não estão pressionados no momento em que a combinação é concluída. A movimentação direcional não interfere nessa condição.
  - Como o moveset inicial não associa uma ação a `N+A3`, pressionar `A1+A2` em neutro não executa dois golpes básicos ao mesmo tempo; a combinação é considerada sem ação atribuída.

#### **5. Entradas inválidas e reinício da tentativa**
  - Uma sequência incompleta nunca executa um golpe.
  - Se uma nova entrada `D` ou `J` não corresponder à próxima etapa esperada, a tentativa incompleta atual é descartada; em seguida, a nova entrada é avaliada como possível começo de outra estrutura.
  - Se um ataque for pressionado durante uma sequência incompleta e não completar uma combinação válida, a tentativa especial é cancelada. O ataque só pode executar uma ação neutra se, independentemente da tentativa anterior, satisfizer `N+A1` ou `N+A2`.
  - `D` e `J` pressionados no mesmo tick não formam uma sequência `D > J` ou `J > D`. Como não existe uma estrutura base com `D+J`, esse par simultâneo é rejeitado e a tentativa incompleta é cancelada.
  - Uma entrada direcional (`F`, `B`, `L` ou `R`) não é considerada inválida para o reconhecedor e não cancela uma sequência de ataque.
  - Entradas que não correspondem a uma estrutura completa não geram efeitos parciais, dano ou consumo de cooldown.

#### **6. Prioridade, expiração e limpeza**
  - Quando várias estruturas completas corresponderem ao mesmo conjunto de entradas, prevalece a estrutura completa com maior número de etapas e maior especificidade. Assim, `D > J > D+A[1/2/3]` (estrutura 6) tem prioridade sobre `J > D+A[1/2/3]` (estrutura 4) quando ambas correspondem ao mesmo histórico.
  - O reconhecedor deve avaliar as estruturas completas antes de disparar uma estrutura menor correspondente ao mesmo histórico. Não deve executar primeiro a estrutura menor e depois tentar substituí-la.
  - Cada entrada temporal expira individualmente quando ultrapassa a janela aplicável. Registros ainda válidos podem permanecer no buffer para iniciar ou completar outra estrutura; não é necessário apagar todo o histórico apenas porque o registro mais antigo expirou.
  - O buffer é completamente limpo após a execução de qualquer golpe reconhecido (`N+A1`, `N+A2` ou especial), ao encerrar a Postura de Combate ou quando não restar nenhuma entrada/candidata válida.
  - Uma entrada nova que chega depois do prazo de 6 ticks invalida a tentativa anterior, mas pode ser aproveitada como primeiro passo de uma nova tentativa se iniciar uma estrutura válida.
  - O buffer é individual por jogador; entradas de jogadores diferentes nunca são combinadas.

#### **7. Cenários planejados para a campanha integrada de testes**
  - **Limites temporais:** sequência com diferença de 6 ticks deve ser aceita; com 7 ticks, rejeitada. Combinação com diferença de 1 tick deve ser aceita se houver sobreposição; com 2 ticks, rejeitada.
  - **Bordas e repetição:** manter `D`, `J`, `A1` ou `A2` pressionado não pode gerar uma segunda entrada nem repetir ataques automaticamente; soltar e pressionar novamente deve gerar uma nova borda.
  - **Combinações:** testar `A1+A2` nas duas ordens, `J+A1` nas duas ordens e `J+A3` com todos os componentes dentro da tolerância e com sobreposição real.
  - **Corte Ascendente:** `D` pressionado, solto e só então `J+A1` deve ser aceito; pressionar `J` antes de soltar `D` deve ser rejeitado para esse golpe.
  - **Estrutura 6:** o primeiro `D` pode continuar pressionado durante o início de `J`, mas precisa ser solto e pressionado novamente antes da etapa final `D+A[1/2/3]`.
  - **Estruturas sobrepostas:** `D > J > D+A1` deve executar a estrutura 6; `J > D+A1`, sem o `D` inicial válido, deve executar a estrutura 4.
  - **Entradas inválidas:** sequência incompleta não deve executar golpe; uma entrada inesperada deve cancelar a tentativa anterior e poder iniciar outra; `D+J` no mesmo tick não deve ser tratado como sequência.
  - **Neutro e movimentação:** `N+A1` e `N+A2` devem funcionar com o jogador parado ou se movimentando, desde que `D` e `J` estejam soltos.
  - **Latência:** medir a espera de até 1 tick para confirmar `A1`/`A2` individuais e verificar se a resposta continua satisfatória no teclado/mouse e no gamepad.
  - **Limpeza:** após golpe, expiração ou saída da postura, nenhum registro antigo pode participar de uma sequência posterior.

#### **8. Estado da etapa de planejamento**
  - **Planejamento concluído e aprovado pelo criador:** os seis grupos de regras descritos acima, incluindo bordas de subida para `A1`/`A2`, simultaneidade com sobreposição real, espera de até 1 tick para distinguir `A1`/`A2` de `A3`, regras específicas de soltura de `D`, rejeição de `D+J` no mesmo tick, reinício após entrada incompatível, prioridade da estrutura mais longa/específica e expiração/limpeza do buffer.
  - **Parâmetros provisórios para validação posterior:** janela sequencial de 6 ticks, tolerância simultânea de 1 tick e latência de até 1 tick para distinguir `A1`/`A2` individuais de `A3`.
  - Os cenários desta subseção ficam registrados para a campanha integrada de testes. Não serão executados isoladamente nesta etapa; serão agrupados com testes de controles, Postura de Combate, Dash/Corrida, Lock-on e combate quando o planejamento completo estiver aprovado e os componentes estiverem implementados.

## **3.3. Catálogo de Estilos de Luta e Golpes**

### **Diretriz de Escopo e Nomenclatura**
  - Todos os identificadores internos de estilos, itens e eventos seguem o padrão `fg:` em inglês (`snake_case`, ex.: `fg:warrior_style`).
  - O desenvolvimento começará exclusivamente pelo **Estilo 1 (`fg:warrior_style`)** como base equilibrada (arquétipo Ryu) para validar o motor antes de implementar os demais estilos.
  - Todos os estilos priorizam texturas, partículas, sons e projéteis nativos do Minecraft vanilla.

### **Estilo 1 — Warrior Style (`fg:warrior_style`) [MVP Inicial — Aprovado]**
  - **Identificador Oficial:** `fg:warrior_style`
  - **Equipamento e Progressão:** Baseado na **espada virtual** como referência principal, começando no tier **Madeira** e evoluindo pela rota aprovada **Madeira → Pedra → Ferro → Diamante → Netherita**. As evoluções serão feitas na **Mesa de Ferraria**, com catalisadores próprios por etapa. O item inicial `fg:warrior_style` deverá ser encontrado/adquirido pelo jogador no mundo; o método exato de obtenção permanece em aberto. O **Arco e Flecha** é utilizado exclusivamente como golpe especial; espada, escudo e arco são representações virtuais, não equipamentos funcionais no inventário.
  - **Identidade Mecânica:** Arquétipo equilibrado de referência base: combate corpo a corpo versátil com espada, postura defensiva de bloqueio e disparo especial à distância com arco e flecha.
  - **Moveset Base (MVP — Em Revisão de Comandos v43):**
      > **Revisão v43:** os efeitos, danos-base, fases e papéis táticos dos cinco golpes permanecem aprovados, mas o mapeamento de comandos está em revisão para: (a) substituir `A3` por comando *charge* (*hold & release*) via `A2` no padrão `[A2] > ... > ]A2[`; (b) restringir golpes com `A1` a curta distância (contato direto com a criatura/alvo); e (c) manter `A2` sem restrição de alcance (defesa, projéteis e comandos carregados). Nenhum novo comando definitivo está aprovado sem confirmação do criador.
      - **Corte Rápido (`N+A1`):** Ataque básico corpo a corpo com a espada do tier atual *(compatível com a restrição de `A1` a contato/curta distância)*.
      - **Bloqueio (D mantido + A2 mantido):** com o jogador já agachado, pressionar `A2` ativa a guarda; ela permanece enquanto `D` e `A2` continuarem pressionados. Soltar qualquer um encerra a proteção e inicia Recovery. Os demais comandos de combate exigem que `D` seja solto. A duração do Recovery fica para balanceamento posterior.
      - **Disparo de Flecha (`D > D+A2` — *em revisão de remapeamento*):** Golpe especial à distância que dispara uma flecha vanilla (`minecraft:arrow`). `A2` permanece irrestrito em alcance.
      - **Corte Ascendente (`D > J+A1` — *em revisão de remapeamento*):** Golpe especial antiaéreo que lança o alvo para cima e eleva levemente o jogador. Como usa `A1`, deverá respeitar a restrição de contato direto ou ter seu comando revisado pelo criador.
      - **Avanço Cortante (`D > D > J+A3` — *comando histórico; em revisão obrigatória*):** Golpe especial de mobilidade horizontal que impulsiona o jogador para frente com corte amplo. O uso de `A3` será substituído por comando *charge* via `A2` (`[A2] > ... > ]A2[`), ainda pendente de aprovação do comando exato.
  - **Itens de teste isolado do Warrior Style (PoC 0.3.0; não são utilitários de sessão):**
      - `fg:test_quick_slash` — Testa diretamente o **Corte Rápido** contra um alvo vivo na mira, até 3 blocos.
      - `fg:test_guard` — Item carregável para testar a regra aprovada de **Bloqueio**: manter `D` agachado e `A2` em uso. Nesta revisão, apenas diagnostica o estado `GUARD INPUT ACTIVE/INACTIVE`; ainda não cancela dano.
      - `fg:test_arrow_shot` — Testa diretamente o **Disparo de Flecha**, criando e disparando `minecraft:arrow`.
      - `fg:test_rising_slash` — Testa diretamente o **Corte Ascendente**, com dano e impulsos verticais no alvo e no jogador.
      - `fg:test_dash_slash` — Testa diretamente o **Avanço Cortante**, com impulso horizontal do jogador e dano/knockback do alvo quando houver um alvo na mira.
      - Os cinco itens são concedidos por comando ou Inventário Criativo para desenvolvimento. Não ativam os Motion Inputs, não substituem `fg:warrior_weapon` e não fazem parte dos itens temporários da Postura.

### **Catálogo Planejado de Estilos Futuros (Backlog Conceitual)**
  - **1. Breeze Style (`fg:breeze_style`):** Baseado no Breeze; utiliza a **Maça (`minecraft:mace`)** como arma principal, combinada com *Wind Charges* e mobilidade aérea.
  - **2. Blaze / Fire Style (`fg:blaze_style`):** Baseado no Blaze; emite partículas de fogo pelas mãos e dispara bolas de fogo vanilla (`minecraft:small_fireball` / `minecraft:fireball`).
  - **3. Wither Style (`fg:wither_style`):** Baseado no boss Wither; dispara cabeças de Wither (`minecraft:wither_skull`) e aplica o efeito `minecraft:wither`.
  - **4. Aquatic Style (`fg:aquatic_style`):** Baseado nas criaturas aquáticas, especialmente o **Elder Guardian**; utiliza ataques aquáticos, efeitos de debuff/fadiga e defesa de espinhos/ondas.
  - **5. Frost / Snow Style (`fg:frost_style`):** Baseado em neve e frio; focado em projéteis gelados, lentidão e controle de movimentação.
  - **6. Copper Style (`fg:copper_style`):** Baseado no cobre e nos para-raios (*lightning rods*); focado em condução elétrica, velocidade e invocação/atração de relâmpagos (`minecraft:lightning_bolt`).
  - **7. Evoker Style (`fg:evoker_style`):** Baseado no Evoker; invoca fileiras de presas (`minecraft:evocation_fang`) e técnicas mágicas de invocação.
  - **8. Enderman Style (`fg:ender_style`):** Baseado no Enderman; focado em esquivas com teleporte curto, reposicionamento rápido e contra-ataques.
  - **9. Golem Style (`fg:golem_style`):** Baseado no Iron Golem; estilo pesado de curta distância, alta resistência e golpes que lançam inimigos para cima.
  - **10. Sculk / Warden Style (`fg:sculk_style`):** Baseado no Warden; focado em ondas sônicas de médio alcance e controle de área.

## **3.4. Obtenção, Progressão e Mecânicas Futuras (Regras Definidas)**
  - **Prioridade de Implementação (Escopo Inicial vs. Futuro):**
      - **Foco Atual:** Implementar primeiro os estilos de luta (começando pelo `fg:warrior_style`) para testar jogabilidade, controles e sensação de combate diretamente no Minecraft.
      - **Funcionalidades adiadas:** Instrutores especiais (entidades/NPCs que ensinam ou dropam estilos), comandos direcionais dedicados à mobilidade (esquivas) e sistema de **Supers**. A proteção/restauração dos três slots de hotbar pertencia à proposta Bedrock e está suspensa junto com essa frente; não integra o escopo Java atual.
  - **Conceito Futuro — Golpes Especiais Avançados (*Supers*):**
      - Previsto para integração em uma versão futura do projeto: técnicas de alto impacto executadas por meio de **sequências encadeadas de comandos e golpes** (ex.: encadear ataques/especiais usando o operador `xx` com uma finalização específica), a ser detalhado e balanceado após a consolidação do motor base de combate.
  - **Fontes de Obtenção dos Estilos:**
      - **Obtenção normal no jogo:** o jogador deverá encontrar/adquirir os itens de estilo no mundo. A forma específica ainda não foi decidida: poderá envolver drops de criaturas, baús/loot de estruturas, pesca ou outro método de descoberta/obtenção que será definido posteriormente.
      - **Desenvolvimento e testes:** durante a implementação e validação, os estilos poderão ser disponibilizados por Inventário Criativo ou comandos para facilitar os testes. Isso não define o método de obtenção da versão de jogo normal.
      - Instrutores especiais/NPCs permanecem como possibilidade futura, sem decisão de inclusão ou funcionamento neste momento.
  - **Sistema de Progressão e Balanceamento Assimétrico:**
      - **Modelo aprovado — evolução por Mesa de Ferraria:** o jogador coloca o item de estilo atual no espaço-base e utiliza o catalisador correspondente para produzir o mesmo estilo no tier seguinte. O item resultante deve preservar a identidade do estilo e atualizar seu tier.
      - Estilos diferentes poderão possuir níveis de força base distintos, balanceados pelo **potencial máximo de evolução** e pela **dificuldade de obtenção** de cada estilo.
      - A obtenção do item inicial e a evolução de tiers são sistemas separados: encontrar o estilo no mundo fornece o item inicial; a Mesa de Ferraria é utilizada posteriormente para evoluí-lo.
  - **Combate contra Alvos Voadores e Bosses (Ender Dragon e Wither):**
      - Todo estilo conta com ferramentas para alcançar inimigos voadores ou distantes através de **habilidades à distância OU habilidades de mobilidade** (não necessariamente ambos no mesmo estilo, preservando a identidade tática de cada um).

---

## **3.5. Mobilidade Rápida — Dash e Corrida (Etapa 3: Planejamento Aprovado)**
*Esta seção consolida as decisões de design aprovadas pelo criador para a Etapa 3. Os parâmetros de entrada e movimento estão definidos como alvos de projeto; sua calibração prática e a verificação da integração com o sprint nativo serão realizadas posteriormente, na campanha integrada de testes e nas etapas de compatibilidade. O Dash é uma mecânica própria do FightingCraft, acionada por um novo toque duplo. A Corrida utiliza o sprint nativo do Minecraft e é solicitada por `Dir > [Dir]`, sem exigir uma segunda ação do jogador (Ctrl/manete esquerdo) e sem multiplicador de velocidade próprio. Durante a Postura de Combate, a câmera será dinâmica e controlada pelo sistema, sem controle manual do jogador.*

### **1. Objetivos e princípios**
  - O Dash próprio do FightingCraft deve funcionar nas quatro direções cardinais (`F`, `B`, `L` e `R`), tanto em movimentação livre quanto durante o Lock-on.
  - A Corrida utiliza a mecânica/sprint nativo do Minecraft. O FightingCraft não cria uma velocidade ou multiplicador próprio.
  - A sequência `Dir > [Dir]` representa a intenção de continuar o movimento após o Dash e solicita automaticamente a Corrida nativa, sem exigir que o jogador pressione outro botão de sprint.
  - O reconhecimento de direções para Dash/Corrida mantém estado temporal individual por jogador e permanece separado do Input Buffer de ataques.
  - Não será introduzida, nesta etapa, uma barra de stamina ou consumo de recurso próprio para Dash/Corrida. A frequência do Dash será controlada inicialmente por cooldown.
  - Para iniciar um Dash ou solicitar Corrida, o jogador precisa estar na Postura de Combate com um estilo ativo. Se a postura for encerrada durante um Dash já iniciado, esse Dash continua até completar sua duração; depois da saída não podem ser iniciados novos Dashes.
  - A câmera da Postura de Combate funciona de maneira dinâmica, inspirada em jogos de luta 3D. O jogador não pode girar ou reposicionar manualmente a câmera enquanto a postura estiver ativa. O sistema controla o enquadramento e acompanha a ação; as regras exatas serão definidas na Etapa 5 (Lock-on).

### **2. Reconhecimento de um novo toque duplo**
  - **Padrão obrigatório:** para uma direção `Dir`, o Dash exige uma sequência nova de pressionar–soltar–pressionar: `Dir (down) > Dir (up) > Dir (down)`.
  - **Se o jogador já estiver se movimentando:** uma direção que já esteja pressionada antes de iniciar a tentativa não conta como primeiro toque. O jogador precisa soltar essa direção para rearmar o reconhecedor; somente uma nova pressão depois dessa soltura poderá ser registrada como o primeiro toque do duplo toque. Em seguida, deverá soltar novamente e pressionar pela segunda vez dentro da janela temporal.
  - **Soltura obrigatória:** o primeiro toque precisa ser completamente solto antes da segunda borda de subida da mesma direção. Manter a direção pressionada não conta como dois toques.
  - **Mesma direção:** os dois toques devem ocorrer na mesma direção. `F > F`, `B > B`, `L > L` e `R > R` são válidos; combinações como `F > L` não formam um Dash.
  - **Janela provisória:** a segunda borda de subida deve ocorrer em até **5 ticks (250 ms)** após a soltura do primeiro toque. O limite é inclusivo. O intervalo é medido entre a soltura do primeiro toque e a nova pressão.
  - **Expiração:** se o prazo expirar, o primeiro toque deixa de compor um par; uma nova pressão pode iniciar outra tentativa.
  - **Mudança de direção:** pressionar outra direção antes da segunda pressão válida descarta a tentativa anterior. A nova direção poderá iniciar sua própria tentativa após cumprir a regra de soltura.
  - **Independência por jogador:** cada jogador mantém seu próprio estado de reconhecimento e cooldown.
  - **Separação do Input Buffer:** direcionais não entram no histórico de ataques nem invalidam, por si só, sequências de `D`, `J`, `A1` e `A2`.

### **3. Execução do Dash**
  - **Gatilho:** a segunda pressão válida da mesma direção inicia o Dash imediatamente, desde que as condições de ativação sejam satisfeitas e o cooldown permita.
  - **Duração inicial proposta:** **3 ticks (150 ms)**.
  - **Deslocamento inicial de referência:** aproximadamente **1,5 bloco** em terreno plano e sem obstáculos. É uma meta inicial de calibração, não uma distância garantida ou teleporte.
  - **Direção fixa:** o impulso é horizontal e segue o vetor correspondente à direção reconhecida no instante de ativação. O vetor não muda durante o Dash, mesmo que o jogador pressione outra direção ou que a câmera dinâmica se mova.
  - **Lock-on:** com Lock-on, o vetor é calculado a partir das direções relativas ao alvo no instante de ativação; o vetor permanece fixo durante o impulso.
  - **Colisões:** o Dash não atravessa blocos nem entidades por teleporte. Obstáculos podem impedir ou reduzir o deslocamento; uma colisão que bloqueie completamente o avanço pode encerrar o movimento efetivo.
  - **Cooldown provisório:** **10 ticks (500 ms)**, compartilhado entre `F`, `B`, `L` e `R`. Um Dash em qualquer direção impede outro enquanto o cooldown estiver ativo.
  - **Início do cooldown:** no instante em que o Dash começa. O cooldown continua contando mesmo se ocorrer uma interrupção externa.
  - **Tentativa durante cooldown:** não gera impulso. Uma sequência posterior ainda poderá solicitar Corrida pela manutenção da segunda entrada, desde que o sprint nativo aceite o estado/direção.

### **4. Transição do Dash para a Corrida**
  - **Regra de entrada:** depois do segundo toque válido, manter a segunda pressão direcional durante a fase inicial do Dash sinaliza a intenção de continuar em Corrida.
  - **Tempo de manutenção proposto:** manter a segunda pressão durante os **3 ticks** propostos da fase inicial. Soltar antes do fim resulta somente no Dash; manter até o fim solicita a transição para a Corrida nativa.
  - **Sem botão adicional:** a sequência `Dir > [Dir]` deve ser suficiente como comando do FightingCraft. O jogador não deverá precisar pressionar Ctrl, clicar o analógico esquerdo ou executar uma segunda ação de sprint em paralelo.
  - **Sem impulso adicional:** a Corrida não gera um segundo Dash nem prolonga artificialmente o impulso. O Dash termina conforme sua duração; depois disso, o movimento acelerado, se permitido, será o sprint nativo do Minecraft.
  - **Integração pendente no Bedrock:** pesquisar se a Script API estável permite solicitar/ativar o sprint nativo a partir do padrão `Dir > [Dir]`. Se não houver suporte, documentar a limitação e apresentar alternativas ao criador; não substituir silenciosamente por velocidade customizada nem exigir botão adicional.

### **5. Funcionamento da Corrida**
  - **Origem da ativação:** a Corrida é solicitada pela manutenção da segunda direção em `Dir > [Dir]` durante a fase de transição aprovada. Não será exigida uma entrada adicional de sprint do jogador.
  - **Velocidade e física:** usar o sprint nativo do Minecraft, sem `1,25×` ou qualquer outro multiplicador definido pelo FightingCraft.
  - **Direções:** o Dash continua válido em `F`, `B`, `L` e `R`. A Corrida respeita as direções e condições em que o sprint nativo funciona. Não será criado sprint customizado para trás ou para os lados.
  - **Duração:** o sprint permanece ativo segundo as regras nativas e enquanto o jogador satisfizer suas condições. O FightingCraft não duplica efeitos de velocidade, FOV, animações, fome ou saturação.
  - **Sem recurso próprio:** não será criada stamina, consumo de durabilidade ou custo adicional pela Corrida. Custos/efeitos já pertencentes ao sprint vanilla permanecem sob responsabilidade do Minecraft.
  - **Limite técnico:** será verificado no Bedrock se a Script API permite solicitar o estado nativo de sprint a partir do comando de toque duplo. Se não permitir, não será adotada alternativa de velocidade customizada nem de botão adicional sem nova decisão do criador.
  - **Fora da Postura:** os controles e o comportamento normais de sprint do Minecraft permanecem inalterados.

### **6. Direções em movimentação livre e durante Lock-on**
  - **Movimentação livre:** `F`, `B`, `L` e `R` seguem os eixos direcionais normais do jogador. A definição exata da relação entre direção de movimento e orientação da câmera dinâmica será fechada na Etapa 5; o jogador não gira a câmera manualmente durante a postura.
  - **Lock-on ativo:** `F` aproxima do alvo; `B` afasta; `L` e `R` deslocam orbitalmente ao redor do alvo.
  - **Dash com Lock-on:** o vetor horizontal relativo ao alvo é capturado no início do Dash e mantido até o fim do impulso. A câmera dinâmica pode reposicionar-se para acompanhar a luta, mas isso não redireciona um Dash já iniciado.
  - **Corrida com Lock-on:** não haverá aceleração especial para aproximar, afastar ou orbitar. A Corrida usa o sprint nativo e suas limitações; não será forçado sprint em direções que o Minecraft não suporte.
  - **Troca/perda de alvo:** trocar ou perder o alvo não redireciona o Dash já iniciado. O comportamento subsequente da câmera e do sprint será detalhado na Etapa 5.
  - **Alvos em altura diferente:** a mobilidade desta etapa permanece horizontal. Para alvos voadores, o vetor do Dash usa a projeção horizontal da posição do alvo; não haverá impulso vertical.

### **7. Restrições de ativação**
  - O jogador precisa estar na Postura de Combate e com o item do estilo ativo equipado.
  - **Dash:** no MVP, não pode ser iniciado no ar. Esta ausência de Dash aéreo foi aprovada pelo criador. Restrições adicionais durante natação, escalada, voo/planagem, montaria/veículo ou outros estados especiais ainda precisam ser formalizadas.
  - **Corrida:** por utilizar o sprint nativo, suas restrições físicas/ambientais serão as do Minecraft em cada edição/versão. O FightingCraft apenas solicita o estado nativo após a sequência definida.
  - Se o jogador estiver no ar, o toque duplo não gera Dash. O comportamento do sprint vanilla permanece conforme o jogo.
  - A mobilidade não deve ser ativada em estado que já impeça movimentação segundo as regras do Minecraft ou do FightingCraft.

### **8. Cancelamento, interrupções externas e prioridade**
  - **Dash não cancelável voluntariamente:** depois de iniciado, o jogador não pode encerrar ou encurtar o Dash por escolha própria. Soltar a direção, pressionar outra direção, pressionar `D`/`J` ou iniciar entradas de ataque (`A1`/`A2`/`A3`) não deve cancelar nem reduzir a duração do impulso.
  - **Vetor imutável:** mudar a direção pressionada durante o Dash não altera o vetor já capturado; a nova direção só poderá ser considerada em uma nova tentativa depois que o Dash/cooldown permitir.
  - **Entradas de combate durante o Dash:** essas entradas não podem cancelar o Dash. Se os ataques/posturas devem ser ignorados, armazenados ou executados ao término do impulso será especificado nas Etapas 6 e 7; essa definição não altera a regra de que o movimento do Dash não é cancelável voluntariamente.
  - **Interrupções externas:** knockback, controle forçado incompatível, colisão que impeça completamente o avanço ou invalidação do estado do jogador podem limitar/interromper o movimento. Esses eventos não são cancelamentos voluntários do jogador.
  - **Encerramento da Postura:** usar `fg:exit_stance` para sair da Postura não cancela nem encurta um Dash já iniciado. O impulso continua pelo restante dos 3 ticks usando o vetor capturado no início, e o cooldown original permanece válido. A saída limpa o Input Buffer e o reconhecedor de novos Dashes e impede iniciar outro Dash enquanto a Postura estiver inativa; ela não apaga a instância de Dash que já está em execução.
  - **Outras mudanças de estado:** remoção/substituição do item no slot de estilo provoca a saída da Postura, mas também não interrompe um Dash já iniciado. Morte, desconexão, mudança de dimensão ou entrada em veículo/estado que invalide a entidade podem interromper o movimento por razões externas; esses casos serão especificados na Etapa 9.
  - **Corrida:** o estado nativo termina segundo as condições do Minecraft. A decisão de interromper sprint ao sair da Postura ou iniciar um golpe deverá respeitar a integração possível e será detalhada nas etapas de combate/compatibilidade; não será substituído por estado de velocidade próprio.
  - **Lock-on:** troca ou perda de alvo não encerra nem redireciona o Dash em curso. O vetor já capturado permanece válido até o fim ou até uma interrupção externa.

### **9. Gamepad, diagonais, teclado e touch**
  - **Teclado:** para iniciar Dash, o jogador deve realizar uma nova sequência de pressionar–soltar–pressionar na mesma tecla direcional. Se a tecla já estiver pressionada por movimento contínuo, deverá soltá-la antes de iniciar o primeiro toque. Para Corrida, manter a segunda pressão durante a fase de transição solicita o sprint nativo, sem exigir Ctrl adicional.
  - **Gamepad:** o analógico deve primeiro retornar à zona neutra para rearmar o reconhecimento caso já esteja indicando movimento. Depois, o jogador deve deslocá-lo para uma direção cardinal, retornar à zona neutra e repetir a mesma direção dentro da janela. A Corrida é solicitada pela manutenção da segunda direção, sem exigir clique adicional do analógico.
  - **Diagonais:** Dash só é reconhecido quando uma direção cardinal puder ser identificada com clareza. Diagonais sem eixo dominante mantêm a movimentação normal e não geram Dash. Deadzone e limiar de dominância serão definidos na especificação de compatibilidade de gamepad.
  - **Consistência:** teclado e gamepad devem gerar os mesmos eventos abstratos de direção e obedecer às mesmas janelas; a normalização física dos dispositivos pode variar.

### **10. Cenários reservados para o plano integrado de testes**
  - **Jogador já em movimento:** manter `F`; soltar para rearmar; pressionar `F`; soltar; pressionar `F` novamente dentro da janela. Confirmar que somente essa sequência nova gera Dash. Confirmar que manter `F` sem a soltura/resequência não gera Dash.
  - **Toque duplo:** validar as quatro direções, soltura entre os toques, janela de 5 ticks aceita e 6 ticks rejeitada, além de toque único e direção mantida.
  - **Direções diferentes:** confirmar que `F > L` não gera Dash e que a nova direção pode iniciar outra tentativa seguindo a regra de soltura.
  - **Dash:** verificar início no segundo toque, duração de 3 ticks, deslocamento de referência em terreno plano, direção fixa, cooldown de 10 ticks compartilhado e colisões.
  - **Não cancelamento voluntário:** durante o Dash, soltar a direção, pressionar outra direção, `D`, `J`, `A1`, `A2` ou `A3`; confirmar que nenhuma dessas entradas reduz ou encerra o impulso. Registrar separadamente como as entradas de combate serão tratadas após a decisão nas Etapas 6 e 7.
  - **Interrupções externas e saída da Postura:** testar knockback e colisão impeditiva; iniciar um Dash e encerrar a Postura antes do fim para confirmar que os ticks restantes do impulso são concluídos; simular remoção/substituição externa do item no slot durante um Dash e registrar o tratamento de exceção; testar separadamente morte, mudança de dimensão, desconexão e entrada em veículo/estado especial.
  - **Corrida:** validar no Minecraft Bedrock alvo que `Dir > [Dir]` durante a fase de transição solicita o sprint nativo, sem botão adicional e sem multiplicador customizado; testar direções e condições aceitas pelo jogo.
  - **Lock-on e câmera dinâmica:** validar aproximação, afastamento, órbita, alvo móvel, troca/perda de alvo, alvo em altura diferente e manutenção do vetor do Dash apesar do reposicionamento automático da câmera. Confirmar que o jogador não consegue controlar manualmente a câmera durante a postura.
  - **Gamepad e diagonais:** testar zona neutra, deadzone, dominância cardinal, entradas diagonais e equivalência temporal com teclado.
  - **Integração com Input Buffer:** confirmar que as entradas direcionais não contaminam nem cancelam sequências de golpes; confirmar que entradas de combate não cancelam o movimento do Dash.
  - Todos esses cenários ficam reservados para a campanha integrada posterior. Não serão executados isoladamente durante o planejamento.
  - **Touch:** validar se o vetor de movimento permite reconhecer as quatro direções e os dois toques necessários ao Dash sem alterar a notação. Como o evento `Sneak` pode ser momentâneo no touch, testar as sequências com `D` e registrar diferenças em relação ao teclado/gamepad. Não criar uma sequência alternativa simplificada para touch.

### **11. Resumo dos parâmetros sugeridos e decisões**
  | Parâmetro | Proposta/Regra | Estado |
  |---|---|---|
  | Padrão para Dash | Pressionar–soltar–pressionar na mesma direção | Regra confirmada |
  | Se já estiver movimentando | Soltar primeiro para rearmar; depois iniciar o novo toque duplo | Regra confirmada |
  | Janela entre soltar o primeiro toque e pressionar o segundo | 5 ticks (250 ms) | **Aprovado como parâmetro de projeto; calibração prática posterior** |
  | Duração do Dash | 3 ticks (150 ms) | **Aprovado como parâmetro de projeto; calibração prática posterior** |
  | Deslocamento de referência | Aproximadamente 1,5 bloco em terreno plano e sem obstáculos | **Aprovado como alvo de projeto; calibração prática posterior** |
  | Cooldown | 10 ticks (500 ms), compartilhado entre as quatro direções | **Aprovado como parâmetro de projeto; calibração prática posterior** |
  | Não cancelamento voluntário | Soltar/trocar direção ou pressionar comandos de postura/ataque não encerra o Dash | Regra confirmada; tratamento das entradas de combate a detalhar |
  | Transição para Corrida | Manter a segunda direção durante os 3 ticks da fase inicial do Dash | **Aprovado como parâmetro de projeto; calibração prática posterior** |
  | Ativação da Corrida | `Dir > [Dir]` solicita o sprint nativo automaticamente, sem Ctrl/L3 adicional | Intenção de design confirmada; viabilidade técnica pendente |
  | Velocidade da Corrida | Sprint nativo do Minecraft; sem multiplicador próprio | Regra confirmada |
  | Dash aéreo | Não permitido no MVP | Aprovado pelo criador |
  | Direções do Dash | `F`, `B`, `L` e `R` | Regra confirmada |
  | Corrida para trás/lateral | Não criar sprint customizado; respeitar o sprint nativo | Regra confirmada |
  | Câmera na Postura | Terceira pessoa dinâmica; sem controle manual do jogador | Regra confirmada; detalhes na Etapa 5 |

### **12. Estado da Etapa 3 — Planejamento Concluído**
  - **Regras e parâmetros aprovados pelo criador:** (1) Dash exige um novo padrão pressionar–soltar–pressionar na mesma direção; se o jogador já estiver segurando a direção para se movimentar, precisa soltá-la antes de iniciar a tentativa; (2) a segunda pressão deve ocorrer em até **5 ticks (250 ms)** após a soltura do primeiro toque; (3) Dash dura **3 ticks (150 ms)**; (4) deslocamento de referência de aproximadamente **1,5 bloco** em terreno plano e sem obstáculos; (5) cooldown compartilhado de **10 ticks (500 ms)** entre as quatro direções, iniciado quando o Dash começa; (6) manter a segunda direção por **3 ticks** solicita a transição para o sprint nativo do Minecraft; (7) Dash não pode ser cancelado voluntariamente; (8) não haverá Dash aéreo no MVP; (9) Corrida usa o sprint nativo, sem velocidade customizada e sem ação adicional de Ctrl/L3; (10) Dash funciona em `F`, `B`, `L` e `R`, enquanto a Corrida respeita as condições nativas; (11) câmera dinâmica inspirada em jogos de luta 3D, sem controle manual durante a Postura de Combate.
  - **Definições remetidas a outras etapas:** enquadramento, orientação relativa e acompanhamento da câmera serão detalhados na Etapa 5 (Lock-on); como ataques/posturas inseridos durante o Dash serão processados será definido nas Etapas 6 e 7, sem cancelar o impulso; restrições por morte, dimensão, veículos e estados físicos especiais serão consolidadas na Etapa 9; deadzone e limiares de gamepad serão definidos na implementação Bedrock (Fases 2 a 4).
  - **Investigação técnica posterior:** verificar na Script API Bedrock como solicitar o sprint nativo a partir de `Dir > [Dir]` sem botão adicional nem velocidade customizada. Se a API não oferecer esse caminho, a limitação será documentada e submetida ao criador; nenhuma alternativa será adotada sem aprovação.
  - **Validação prática posterior:** a janela, duração, distância, cooldown e manutenção aprovados são parâmetros-alvo de projeto. Sua calibração e os cenários da Subseção 10 serão executados somente na campanha integrada de testes, após o planejamento e a implementação dos componentes necessários.
  - **Estado:** especificação de design da Etapa 3 aprovada; etapa encerrada no planejamento. A investigação técnica, calibração e validação de jogabilidade permanecem no roteiro geral, sem impedir o avanço para a Etapa 4.


## **3.6. Itens de Estilo, Postura e Utilitários de Hotbar — Bedrock (adaptação da Etapa 4)**
*Esta seção substitui a antiga especificação de slot dedicado Trinkets/Java. No Bedrock, `fg:warrior_style` ativa a Postura e é temporariamente substituído por `fg:exit_stance`; os outros dois utilitários da sessão ocupam dois espaços vazios adicionais.*

### **1. Objetivos e princípios**
  - Cada estilo de luta é representado por um item identificador próprio. O item inicial do MVP é `fg:warrior_style`.
  - O item de estilo não ocupa slot de acessório personalizado; Bedrock não utilizará Trinkets nem o grupo `hand`.
  - Usar `fg:warrior_style` na hotbar ativa a Postura. Apenas possuir o item no inventário não ativa o modo de combate.
  - O estado do estilo ativo é registrado por jogador durante a sessão. No MVP, somente um estilo fica ativo por jogador.
  - Durante a Postura, os três itens temporários são `fg:exit_stance`, `fg:switch_target` e `fg:warrior_weapon`.
  - `fg:exit_stance` substitui `fg:warrior_style` no mesmo slot. `fg:switch_target` e `fg:warrior_weapon` são inseridos em dois slots vazios adicionais da hotbar.
  - O item `fg:warrior_weapon` é o canal de entrada dos ataques do estilo. Não é uma espada vanilla funcional e não fornece dano, velocidade, encantamentos ou durabilidade de arma.
  - Itens temporários são identificados pela propriedade dinâmica `fg:session_id`. A rotina de saída só pode remover itens do FightingCraft identificados como pertencentes à sessão ativa; nunca pode apagar itens comuns do jogador.
  - A regra de dois espaços vazios adicionais foi implementada e testada. A seleção automática do item principal e as restrições gerais de input continuam pendentes.

### **2. Relação entre item de estilo e Postura**
  - O jogador deve estar com `fg:warrior_style` no slot selecionado e usar esse item para solicitar a ativação.
  - Ao ativar, o script substitui o item de estilo por `fg:exit_stance` no mesmo slot e cria os dois outros utilitários nos dois primeiros espaços vazios encontrados na hotbar.
  - A postura só é marcada como ativa depois de confirmar a substituição e a inserção dos dois utilitários auxiliares.
  - Se não houver dois espaços vazios adicionais, a ativação é recusada e nenhum item comum é deslocado ou sobrescrito.
  - Se a Postura já estiver ativa, uma nova solicitação de ativação não cria outra sessão nem duplica utilitários.
  - Ao sair, o script restaura `fg:warrior_style` no slot em que encontrar o `fg:exit_stance` da sessão atual. A busca atual percorre o inventário do jogador; o comportamento quando o item for movido manualmente para fora do inventário permanece para teste futuro.
  - Somente o moveset correspondente ao estilo ativo pode responder aos comandos.

### **3. Função dos três itens temporários**
  - **`fg:exit_stance`:** ao usar, executa a saída normal, remove `fg:switch_target` e `fg:warrior_weapon` da sessão e restaura `fg:warrior_style` no mesmo slot atualmente ocupado pelo item de saída.
  - **`fg:switch_target`:** ao usar, deverá iniciar o Lock-on se estiver desligado ou avançar para o próximo alvo elegível se já houver alvo ativo. A ordem de seleção permanece a aprovada na Etapa 5. Na build atual, o item é reconhecido, mas o Lock-on ainda não foi implementado.
  - **`fg:warrior_weapon`:** recebe as entradas de ataque e serve como foco de execução do moveset. O evento de balanço do braço e os eventos de uso do item são candidatos para distinguir `A1` e `A2`; a forma final será confirmada no diagnóstico de inputs. Na build atual, o item é reconhecido, mas não executa golpes.
  - Os três itens não devem executar mineração, dano de espada vanilla ou consumo de itens por acidente. O uso padrão dos itens é cancelado pelo script quando reconhecido, e a lógica do FightingCraft é executada fora do callback before-event.

### **4. Restrições de comandos durante a Postura**
  - A regra de design continua sendo permitir movimentação (`F/B/L/R`), agachar (`D`), pulo (`J`), ataques (`A1/A2/A3`) e uso dos três itens de controle.
  - Ações gerais de inventário, troca/manipulação de itens e interações incompatíveis devem ser bloqueadas quando houver API estável e específica para isso.
  - A Script API possui categorias de permissões de entrada, mas não se deve presumir que todas as ações de inventário, ataque, câmera ou interface sejam bloqueáveis individualmente. A lista real será validada no Bedrock alvo.
  - Nenhum bloqueio deve impedir o jogador de usar `fg:exit_stance`.

### **5. Encerramento da Postura**
  - A saída normal ocorre pelo uso de `fg:exit_stance` pertencente à sessão ativa.
  - A rotina deve ser idempotente: chamadas repetidas não podem duplicar limpeza, remover itens comuns ou deixar estados presos.
  - A saída remove somente os dois itens auxiliares (`fg:switch_target` e `fg:warrior_weapon`) que possuam os IDs e a propriedade `fg:session_id` da sessão ativa; em seguida, substitui o `fg:exit_stance` por um novo `fg:warrior_style`.
  - A limpeza completa futura também deverá desativar Lock-on, limpar Input Buffer e reconhecedores de Dash, encerrar o estado de guarda, interromper novas ações de combate e restaurar a câmera normal.
  - **Dash já iniciado:** permanece válida a regra aprovada no planejamento anterior: a saída voluntária da Postura não cancela nem reduz um Dash já iniciado; o Dash termina sua duração restante. A viabilidade física dessa regra será testada no Bedrock.
  - Não usar `clearAll()` nem sobrescrever slots ocupados por itens do jogador.
  - **Ponto técnico antes da progressão:** a build atual recria um `fg:warrior_style` básico ao sair. Antes de adicionar tiers ou metadados ao item, será necessário preservar/restaurar os dados do `ItemStack` original, inclusive propriedades dinâmicas relevantes, para não perder a progressão.

### **6. Itens de teste e inventário**
  - `fg:test_arrow_shot`, `fg:test_rising_slash` e `fg:test_dash_slash` são itens de teste independentes, obtidos por Criativo/comando.
  - Entrar ou sair da Postura não pode remover, consumir ou mover automaticamente esses itens.
  - Os itens de teste não substituem os três utilitários temporários da sessão.
  - A regra atual exige dois espaços vazios na hotbar além do slot ocupado por `fg:warrior_style`; o script não desloca outros itens.
  - A saída procura os utilitários no inventário do jogador e só remove itens com ID esperado e `fg:session_id` correspondente. Itens descartados no mundo ou colocados em contêineres não são cobertos pela rotina atual e permanecem como cenário de teste/política futura.

### **7. Destaque visual do alvo no protótipo**
  - O comportamento de contorno luminoso aprovado para o protótipo Java não é assumido como disponível no Bedrock.
  - Para o protótipo Bedrock, investigar recursos nativos estáveis de efeito/partícula e opções de marcador visual via Resource Pack. Um indicador simples por partículas é candidato inicial, mas ainda não é uma decisão visual definitiva.
  - O indicador deve acompanhar o alvo selecionado e desaparecer quando o Lock-on for desligado, o alvo for perdido ou a Postura terminar.

### **8. Estado da adaptação da Etapa 4**
  - **Aprovado e testado no jogo:** ativação pelo uso de `fg:warrior_style`; substituição por `fg:exit_stance` no mesmo slot; inserção de `fg:switch_target` e `fg:warrior_weapon` em dois espaços vazios; saída com restauração de `fg:warrior_style`; remoção dos utilitários da sessão; preservação dos itens comuns nos cenários testados.
  - **Aprovado e testado no jogo:** uso de texturas vanilla do Minecraft por meio do atlas do Resource Pack para os quatro itens. A Revisão 2 não inclui PNGs próprios.
  - **Pendente:** seleção automática do item principal, restrições gerais de input, política para utilitários movidos para contêineres/fora do inventário, validação da restauração de metadados do estilo e visual do alvo.
  - **Regra de migração:** qualquer referência antiga a Trinkets, slot `hand`, keybind Java ou remoção automática de utilitários Bedrock deve ser considerada obsoleta quando conflitar com esta seção.

## **3.7. Lock-on e Câmera Dinâmica — Etapa 5 (Planejamento Aprovado)**
*As regras de design desta seção foram aprovadas antes da migração para Bedrock. Os valores e critérios continuam sendo os parâmetros-alvo do projeto; aquisição, troca e câmera serão implementadas com Script API/JSON e testadas no Bedrock. Nenhum keybind Java ou método Fabric permanece ativo.*

### **1. Objetivos e princípios**
  - O Lock-on permite selecionar um alvo prioritário e orientar a movimentação/combate em relação a ele.
  - O Lock-on é opcional durante a Postura de Combate. O jogador pode permanecer em combate sem alvo travado.
  - A câmera de combate permanece sempre em terceira pessoa dinâmica enquanto a Postura estiver ativa, mesmo quando o Lock-on estiver desligado.
  - A câmera é inteiramente controlada pelo FightingCraft durante a Postura. O jogador não pode girar, aproximar, afastar ou reposicionar manualmente a câmera com mouse ou analógico direito.
  - Durante o Lock-on, a câmera deve enquadrar o jogador e o alvo prioritário, com ajustes automáticos de distância, ângulo e altura inspirados em jogos de luta 3D como Tekken e Soulcalibur.
  - O Lock-on não deve obrigar a câmera a alternar automaticamente entre inimigos só porque outro alvo entrou mais perto. A troca normal de alvo fica sob comando explícito do jogador, salvo quando o alvo atual se torna inválido.

### **2. Entidades elegíveis para Lock-on**
  - **Regra aprovada:** permitir Lock-on em entidades vivas que possam participar do combate, incluindo criaturas comuns, criaturas hostis, chefes e jogadores, para contemplar PvE e PvP.
  - Excluir entidades não vivas (por exemplo, itens no chão, projéteis e veículos), entidades removidas e entidades mortas.
  - Jogadores em modo espectador não são alvos válidos.
  - No MVP não haverá filtro obrigatório de hostilidade, equipe ou facção: a elegibilidade será baseada em ser uma entidade viva válida. Regras de equipe/aliados e proteção de PvP poderão ser detalhadas na Etapa 9.
  - A lista exata de tipos de entidade que podem ou não ser selecionados poderá receber exceções específicas posteriormente, sem alterar o princípio geral.

### **3. Aquisição inicial do alvo**
  - **Alcance inicial aprovado:** até **16 blocos** entre o jogador e o alvo. A métrica (distância tridimensional entre posições/centros de bounding box) será fixada na implementação técnica e documentada antes dos testes.
  - **Cone frontal aprovado:** até **120 graus** de abertura total em torno da direção horizontal para a qual o jogador está orientado (±60 graus em relação à frente). Isso evita selecionar automaticamente uma criatura muito distante do foco atual do jogador.
  - A aquisição inicial exige que o alvo esteja carregado, vivo, dentro do alcance e sem obstrução direta de visão entre o jogador e o alvo. A necessidade e o método de linha de visão serão confirmados na implementação Bedrock.
  - **Prioridade aprovada:** primeiro selecionar o candidato com menor diferença angular em relação à direção frontal do jogador; em caso de empate ou ângulos muito próximos, escolher o mais próximo. Um desempate estável (por exemplo, identificador da entidade) evita oscilações entre alvos equivalentes.
  - Se não houver candidato válido, usar `fg:switch_target` não ativa a trava e a câmera permanece no modo de combate sem alvo.
  - A orientação frontal utilizada na aquisição será a orientação atual do personagem no instante do comando. Como a câmera não é controlada manualmente na postura, o sistema deverá manter a orientação do personagem coerente com o movimento e com o foco do combate.

### **4. Ativação, desativação e troca de alvo**
  - **Controle aprovado:** usar `fg:switch_target` para solicitar a seleção de alvo. Se não houver alvo travado, o item tenta adquirir o melhor candidato conforme as regras de aquisição. Se já houver alvo, cada uso avança para o próximo candidato elegível na lista cíclica.
  - A forma de desligar o Lock-on sem encerrar a Postura ainda não foi definida nesta adaptação Bedrock; não inventar um segundo comando ou função sem aprovação. `fg:exit_stance` sempre encerra a Postura e desativa o Lock-on.
  - A seleção deve ser determinística e não pode alternar aleatoriamente entre entidades.
  - **Ordenação aprovada para a troca:** ordenar candidatos por ângulo ao redor do jogador, em relação à direção frontal, e depois por distância; cada uso de `fg:switch_target` avança para o próximo candidato da lista. Ao alcançar o último, retorna ao primeiro.
  - Se só existir um candidato válido (o alvo atual), usar `fg:switch_target` não altera o alvo.
  - A troca manual de alvo não deve cancelar um Dash já iniciado nem alterar o vetor e o cooldown capturados por ele.

### **5. Manutenção da trava e perda do alvo**
  - **Alcance de manutenção aprovado:** manter o Lock-on enquanto o alvo permanecer a até **20 blocos**. A diferença entre alcance de aquisição (16) e manutenção (20) cria uma margem para evitar que a trava ligue/desligue repetidamente perto do limite (*hysteresis*).
  - A trava é encerrada se o alvo morrer, for removido/descarregado de modo definitivo, mudar para outra dimensão, deixar de ser uma entidade elegível ou ultrapassar o alcance de manutenção.
  - **Regra aprovada:** depois que o Lock-on foi adquirido, uma obstrução temporária (parede, coluna ou outro obstáculo) não encerra imediatamente a trava. A câmera deverá, quando possível, ajustar sua posição para evitar clipping e preservar a leitura do combate.
  - Se o alvo atual se tornar inválido, o sistema procura automaticamente outro candidato elegível dentro das regras de aquisição. Se encontrar um, transfere a trava sem intervenção; se não encontrar, desativa o Lock-on e retorna ao enquadramento livre de combate.
  - Uma troca automática por perda do alvo deve ser comunicada visualmente de maneira discreta, para que o jogador perceba que o foco mudou.

### **6. Comportamento com múltiplos oponentes**
  - Apenas **um alvo prioritário** pode estar travado por jogador no MVP.
  - A câmera enquadra prioritariamente o jogador e o alvo travado. Outros inimigos podem permanecer no campo de visão, mas não provocam troca automática do foco.
  - Ao trocar manualmente, o jogador escolhe outro candidato elegível; a câmera acompanha a nova seleção suavemente.
  - Se houver muitos oponentes próximos, a câmera poderá aumentar a distância dentro de limites definidos para manter jogador e alvo visíveis, mas não deve recuar indefinidamente nem tornar o personagem pequeno demais na tela.
  - A seleção de alvo não deve favorecer exclusivamente criaturas hostis: jogadores e criaturas elegíveis seguem os mesmos critérios básicos, sujeitos às regras futuras de PvP/equipe.

### **7. Movimentação relativa ao alvo**
  - **Regra aprovada:** com Lock-on ativo, o jogador permanece orientado para o alvo prioritário, salvo durante estados de movimento/ataque que definam orientação própria.
  - `F`: movimentar-se em direção ao alvo (aproximação).
  - `B`: movimentar-se para longe do alvo (recuo).
  - `L`: deslocar-se lateralmente/orbitar no sentido anti-horário em relação ao alvo.
  - `R`: deslocar-se lateralmente/orbitar no sentido horário em relação ao alvo.
  - Combinações diagonais continuam permitidas e combinam os vetores correspondentes (por exemplo, `F+L` aproxima enquanto orbita).
  - Sem Lock-on, `F/B/L/R` continuam representando movimentação livre relativa à orientação normal do jogador/câmera de combate, sem órbita automática em torno de uma entidade.
  - O vetor de um Dash iniciado durante o Lock-on é calculado a partir da direção relativa vigente no instante de ativação e permanece fixo durante os 3 ticks do Dash. Uma troca posterior de alvo não redireciona o Dash em andamento.
  - A integração exata entre sprint vanilla e movimentação relativa ao alvo será detalhada na implementação Bedrock (Fases 2 a 4); esta etapa define apenas a intenção de design.

### **8. Câmera dinâmica em terceira pessoa**
  - **Sem Lock-on:** a câmera segue o jogador em terceira pessoa, com enquadramento automático de combate e orientação suave coerente com a movimentação/personagem. Não existe controle manual de rotação ou zoom.
  - **Com Lock-on:** a câmera procura manter jogador e alvo simultaneamente visíveis, utilizando como referência o ponto médio entre os dois e ajustando distância, altura e ângulo conforme a distância e a diferença vertical entre eles.
  - A câmera deve priorizar a leitura do combate: evitar cortes bruscos, tremores, mudanças repentinas de lado e oscilações de zoom.
  - **Transições:** ativação/desativação do Lock-on, troca de alvo e perda do alvo devem produzir transições suaves, não teletransportes instantâneos da câmera.
  - **Colisão da câmera:** a câmera deve evitar atravessar blocos/terreno quando possível, aproximando-se do jogador ou ajustando o ângulo sem perder completamente o alvo. A técnica concreta será escolhida na implementação Bedrock (Fases 2 a 4).
  - **Limites propostos:** distância mínima e máxima, altura mínima e máxima, velocidade de rotação e suavização serão parâmetros próprios da câmera. Nesta etapa, a prioridade é aprovar o comportamento desejado; números de implementação poderão ser definidos na implementação Bedrock (Fases 2 a 4) e calibrados na campanha integrada.
  - **Alvos voadores e diferença vertical:** a câmera pode elevar ou inclinar o enquadramento para incluir o alvo, sem obrigar o jogador a controlar manualmente a câmera. O tratamento de chefes grandes (Ender Dragon e Wither) será incluído nos cenários de teste da Fase 5 / campanha integrada de testes.
  - A câmera normal do Minecraft é restaurada quando a Postura de Combate termina; sair da postura não cancela um Dash já iniciado, conforme a regra aprovada na Etapa 3/4.

### **9. Regras de prioridade e casos especiais reservados**
  - Lock-on e câmera devem respeitar o estado de Postura: não podem permanecer ativos após saída normal da postura.
  - Se o jogador iniciar um Dash enquanto está travado, a câmera continua acompanhando jogador e alvo; o Dash não é redirecionado por mudanças posteriores de alvo.
  - Se o alvo ficar atrás do jogador devido a deslocamento ou movimento orbital, o Lock-on permanece enquanto o alvo for válido; o personagem continua orientado para ele e a câmera reajusta o enquadramento.
  - Morte do jogador, desconexão, mudança de dimensão, veículo/montaria, teleporte, spectator mode e interação com mods serão tratados em conjunto na Etapa 9.
  - Entrada/saída do Lock-on, aquisição/troca/perda de alvo, múltiplos oponentes, alvos aéreos e obstáculos serão cenários do plano integrado da Fase 5 / campanha integrada de testes; não serão testados nesta etapa de planejamento.

### **10. Resumo das decisões aprovadas da Etapa 5**
  | Tema | Regra aprovada | Estado |
  |---|---|---|
  | Lock-on opcional | Pode ficar ligado ou desligado durante a Postura | **Aprovado** |
  | Alvos elegíveis | Entidades vivas que possam participar do combate, incluindo jogadores, criaturas comuns/hostis e chefes; excluir entidades não vivas, removidas, mortas e jogadores espectadores | **Aprovado** |
  | Filtro de hostilidade/equipe | Não aplicar filtro obrigatório de hostilidade, equipe ou facção no MVP; regras de aliados/PvP serão detalhadas na Etapa 9 | **Aprovado** |
  | Quantidade de alvos | Um alvo prioritário por jogador | **Aprovado** |
  | Alcance de aquisição | Até 16 blocos | **Aprovado** |
  | Cone frontal | 120° de abertura total (±60° em relação à direção frontal do personagem) | **Aprovado** |
  | Prioridade inicial | Menor diferença angular; depois menor distância; desempate estável | **Aprovado** |
  | Linha de visão na aquisição | Exigir visibilidade direta inicial | **Aprovado** |
  | Troca manual | Item `fg:switch_target`; lista determinística, ordenada por ângulo e distância, com navegação cíclica | **Aprovado** |
  | Alcance de manutenção | Até 20 blocos, criando margem em relação aos 16 blocos de aquisição | **Aprovado** |
  | Obstáculo temporário | Não encerra imediatamente uma trava já adquirida; câmera tenta ajustar-se para evitar clipping | **Aprovado** |
  | Perda de alvo | Quando inválido, procurar outro candidato elegível; se não houver, desativar Lock-on | **Aprovado** |
  | Mudança automática de alvo | Só ocorre quando o alvo atual fica inválido; não trocar apenas porque outro oponente se aproximou | **Aprovado** |
  | Múltiplos oponentes | Manter um alvo prioritário; outros oponentes não provocam troca automática | **Aprovado** |
  | Movimento com Lock-on | `F` aproxima; `B` recua; `L/R` orbitam; diagonais combinam vetores | **Aprovado** |
  | Orientação do personagem | Manter o personagem orientado para o alvo, salvo estados de movimento/ataque com orientação própria | **Aprovado** |
  | Dash com Lock-on | Capturar o vetor relativo no início e mantê-lo fixo; troca de alvo não redireciona Dash em andamento | **Aprovado** |
  | Câmera sem Lock-on | Terceira pessoa dinâmica, seguindo o jogador e orientando o enquadramento automaticamente | **Aprovado** |
  | Câmera com Lock-on | Enquadrar jogador e alvo, usando o ponto médio como referência e ajustando distância, altura e ângulo | **Aprovado** |
  | Transições da câmera | Suaves ao ativar/desativar Lock-on, trocar alvo ou perder alvo; evitar cortes, tremores e oscilações bruscas | **Aprovado** |
  | Colisão da câmera | Evitar atravessar blocos/terreno; aproximar ou ajustar ângulo quando necessário | **Aprovado** |
  | Alvos voadores/grandes | Ajustar altura/inclinação para manter a leitura; incluir Ender Dragon e Wither na campanha de testes | **Aprovado** |
  | Controle manual da câmera | Bloqueado durante toda a Postura: sem rotação, zoom ou reposicionamento manual | **Aprovado anteriormente e reafirmado** |

### **11. Estado da Etapa 5 — Planejamento Concluído**
  - **Todas as decisões de design da Etapa 5 foram aprovadas pelo criador.** A especificação cobre entidades elegíveis, aquisição, alcance e cone, prioridade e desempate, linha de visão, ativação/desativação, troca manual cíclica, manutenção, tolerância a obstáculos temporários, perda e substituição automática de alvo, múltiplos oponentes, movimentação relativa e câmera dinâmica.
  - O Lock-on é opcional durante a Postura e mantém um único alvo prioritário por jogador. A aquisição usa alcance de 16 blocos e cone frontal de 120°; a manutenção permite até 20 blocos. A seleção prioriza menor diferença angular e depois distância, com desempate estável.
  - A câmera permanece em terceira pessoa dinâmica durante toda a Postura, com ou sem Lock-on, sem controle manual. Com Lock-on, enquadra jogador e alvo; sem Lock-on, acompanha o jogador. Transições devem ser suaves e a câmera deve evitar clipping com o cenário.
  - **Remetido à implementação Bedrock:** captura dos eventos, geometria e cálculo exatos, algoritmo/limites numéricos da câmera, prevenção de clipping e sincronização cliente-servidor. Esses detalhes não alteram as decisões de design aprovadas sem nova autorização do criador.
  - Os cenários de aquisição, troca, perda, múltiplos alvos, movimentação relativa, alvos voadores e colisão da câmera ficam reservados ao plano integrado da Fase 5 / campanha integrada de testes. Nenhum teste prático foi executado nesta etapa.
  - **Estado:** Etapas 1 a 6 encerradas no planejamento. Avançar para a Etapa 7 — Integração com o combate vanilla.

### **12. Adaptação técnica Bedrock — alvos e câmera**
  - A busca inicial de candidatos pode utilizar `Dimension.getEntities()` com filtros de localização/distância, seguida de cálculo próprio de ângulo, distância e elegibilidade. A direção de visão e o raycast de entidades (`Entity.getViewDirection()` / `getEntitiesFromViewDirection()`) são candidatos para aquisição e linha de visão.
  - A API Bedrock possui `Player.camera.setCamera()`, `setDefaultCamera()` e `clear()`, além de presets de câmera definidos em JSON. Isso permite controlar a perspectiva e aplicar presets próprios, mas não garante automaticamente o comportamento de câmera de luta desejado.
  - A câmera dinâmica que enquadra continuamente jogador e alvo, com suavização, prevenção de clipping e ajustes de altura/distância, exige protótipo específico. `setCameraWithEase()` aparece marcado como pré-lançamento na documentação consultada; não deve ser requisito do MVP enquanto não estiver estável na versão escolhida.
  - A lógica de seleção e o estado do Lock-on devem ser mantidos por jogador. A execução e sincronização cliente/servidor devem ser verificadas para a versão/API alvo.
  - **Indicador visual:** o contorno luminoso Java não é requisito técnico Bedrock. Partículas/indicador customizado são alternativas a investigar; a escolha final depende da pesquisa de código reaproveitável e do teste visual.

## **3.8. Parâmetros dos Golpes do Warrior Style — Etapa 6 (Especificação de design aprovada)**
*Nota de migração Bedrock: os valores de dano e referências a espada/arco/sweep da Java Edition foram preservados como a base numérica histórica aprovada pelo criador. Eles são parâmetros de design do FightingCraft, não uma afirmação de que o Bedrock possui os mesmos atributos, alcance, cooldown ou pipeline. A implementação Bedrock deve reproduzir os valores aprovados por lógica própria quando necessário e validar o resultado no jogo.*
*Esta seção apresenta a especificação aprovada dos cinco movimentos do `fg:warrior_style`. **Em caso de divergência, a revisão consolidada das subseções 12.4 a 12.10 é a fonte normativa e substitui qualquer texto preliminar anterior nesta seção.** Os danos-base, referências de alcance, sweeps, fases Startup/Active/Recovery, knockback, impulsos, defesa virtual e comportamento de projétil foram aprovados para o planejamento. Os valores físicos e a geometria final serão medidos e calibrados na campanha integrada de testes. A subseção 12.10 contém a consolidação aprovada da Etapa 6 e prevalece sobre qualquer texto preliminar anterior desta seção. Não há cooldown separado para os golpes: a disponibilidade é controlada pelas fases; o cooldown próprio do Dash é independente. A referência de dano usa pontos de vida do Minecraft: 1 ponto equivale a meio coração. O Corte Rápido reproduz o ataque normal de espada vanilla do mesmo material/tier, incluindo dano-base e velocidade/cadência, com recarga nativa. A sequência de materiais e receitas de evolução será definida na Etapa 8. As interações gerais com encantamentos, acertos críticos, armaduras, escudos e efeitos de status serão definidas na Etapa 7.*

### **1. Princípios gerais de balanceamento**
  - O Warrior Style deve ser um estilo equilibrado, adequado para servir de referência aos estilos futuros, e não deve superar o combate vanilla em todas as situações.
  - Cada golpe deve ter uma função clara: ataque básico confiável, defesa temporizada, projétil de alcance, antiaéreo e avanço ofensivo.
  - **Equipamentos dos estilos são virtuais:** o estilo ativo fornece os implementos funcionais necessários enquanto a Postura estiver ativa. Não é necessário possuir uma espada, escudo, arco ou flechas físicas no inventário para executar as habilidades correspondentes. Os implementos do estilo são representações de habilidades e não perdem durabilidade nem consomem durabilidade de itens reais.
  - **Referência vanilla, não limitação absoluta:** os ataques e movimentos dos estilos podem aproveitar itens, entidades, projéteis, animações, sons, partículas e comportamentos do Minecraft, mas não precisam obedecer a todas as restrições do jogo vanilla. As regras podem ser adaptadas para a jogabilidade do FightingCraft.
  - **Corte Rápido:** reproduz, como objetivo de design, o dano-base por acerto e a cadência de uma espada vanilla do mesmo material/tier. A tabela numérica aprovada foi originalmente baseada na Edição Java 1.21.1: Madeira = 4 pontos; Pedra = 5; Ferro = 6; Ouro = 4; Diamante = 7; Netherita = 8. A velocidade/cadência equivalente deverá ser confirmada ou reproduzida por temporizador no Bedrock. Fonte histórica de referência: https://pt.minecraft.wiki/w/Espada (estatísticas da Edição Java; consultada em 11/12/2026).
  - **Cadência do Corte Rápido aprovada:** utilizar a velocidade de ataque e o mecanismo de recarga nativos equivalentes aos de uma espada vanilla (velocidade de ataque 1,6; recuperação nominal de 0,625 s). Não aplicar cooldown próprio adicional de 8 ticks. A implementação deve respeitar a recarga de ataque vanilla, sem converter a referência nominal de 0,625 s em um valor inteiro arbitrário de ticks se isso alterar o comportamento nativo. Críticos, encantamentos e demais modificadores continuam remetidos à Etapa 7.
  - A Etapa 8 definirá a ordem de progressão, os materiais/tier efetivamente utilizados pelo `fg:warrior_style`, receitas e custos. Quando o estilo alcançar determinado material, o Corte Rápido utilizará o valor-base correspondente da espada vanilla daquele material. A tabela inclui Ouro como referência vanilla, mas não determina que Ouro faça parte da progressão do estilo.
  - Os danos-base dos golpes especiais estão aprovados e consolidados na subseção 12.11; o Disparo de Flecha mantém 6 pontos fixos como referência inicial de teste.
  - **Sem cooldown separado para golpes:** após o comando ser aceito, Startup, Active e Recovery formam a duração completa do compromisso da habilidade. O jogador só poderá iniciar outro golpe ofensivo quando o Recovery terminar. Não será aplicado um segundo temporizador de cooldown depois dessas fases. O cooldown de 10 ticks do Dash continua existindo, pois pertence à mecânica de mobilidade, não ao moveset de ataques.
  - Alcances são medidos entre o jogador e a caixa de colisão do alvo, usando a distância até o ponto mais próximo da caixa de colisão. A forma exata de consulta à hitbox será definida tecnicamente na implementação Bedrock (Fases 2 a 4).
  - Dano final recebido continua sujeito às regras de armadura, resistência, escudos e demais modificadores, a serem especificados na Etapa 7.
  - Nenhum golpe do MVP aplica invulnerabilidade prolongada (*i-frames*) por padrão. A interação com a janela de invulnerabilidade de dano do Minecraft será analisada na Etapa 7.

### **2. Corte Rápido — `N+A1`**
  - **Função:** ataque corpo a corpo básico, rápido e repetível.
  - **Dano-base definido pelo criador:** igual ao valor de referência da espada vanilla do mesmo material/tier usado na tabela de balanceamento original. Os valores históricos da Java Edition foram preservados para o moveset; não representam garantia de igualdade com o dano nativo de uma espada Bedrock. A inclusão do Ouro e a ordem exata de progressão entre materiais serão determinadas na Etapa 8.
  - **Escopo desta equivalência:** o Corte Rápido reproduz tanto o dano-base por acerto quanto a velocidade/cadência de uma espada vanilla do mesmo material/tier. As espadas vanilla têm velocidade de ataque 1,6 e recuperação nominal de 0,625 s; deve ser respeitado o mecanismo nativo de recarga do ataque, sem cooldown próprio adicional de 8 ticks. Críticos, encantamentos e outros modificadores serão definidos na Etapa 7.
  - **Alcance de referência aprovado:** aproximadamente 3,0 blocos, seguindo a referência de alcance de espada vanilla.
  - **Área e acerto aprovados:** ataque direto de alvo principal, sem sweep attack e sem dano secundário em área. A geometria final de contato será confirmada durante a implementação e calibrada nos testes.
  - **Recarga:** utilizar exclusivamente o mecanismo nativo de ataque da espada do mesmo material/tier (velocidade de ataque 1,6; recuperação nominal de 0,625 s). **Não existe cooldown próprio adicional para o Corte Rápido.**
  - **Knockback aprovado:** utilizar o knockback normal de um ataque de espada vanilla equivalente, sem reforço especial e sem lançamento vertical intencional.
  - **Restrições:** não atravessa paredes; um mesmo golpe não deve acertar repetidamente o mesmo alvo a cada tick da janela ativa.

### **3. Bloqueio — guarda virtual por agachamento + A2 (regra v44)
  > **Substituição v44:** esta regra substitui as ativações antigas `N+A2` e os parâmetros numéricos anteriores de Startup/Recovery. Os tempos antigos de 5 ticks e 2 ticks ficam preservados apenas como histórico; não são parâmetros ativos. Balanceamento será tratado depois da validação das mecânicas fundamentais.
  - **Implemento virtual:** o Warrior Style fornece uma representação funcional do escudo vanilla durante a Postura. Não exige que o jogador possua `minecraft:shield` no inventário ou na mão secundária; o escudo virtual não é um item físico consumível.
  - **Ativação:** o jogador mantém `D` (agachar) pressionado e, enquanto permanece agachado, pressiona `A2`. O Bloqueio começa quando os dois estados estão ativos; não é necessário que `D` e `A2` sejam pressionados no mesmo instante.
  - **Manutenção:** a guarda permanece ativa enquanto `D` e `A2` estiverem simultaneamente pressionados.
  - **Encerramento:** soltar `D` ou `A2` encerra imediatamente a proteção e inicia o estado de Recovery.
  - **Prioridade dos comandos:** enquanto `D` estiver mantido, `A2` pertence ao Bloqueio. Para executar outros comandos de combate, o jogador precisa soltar `D`. O uso de `A2` para Charge ocorre fora da postura defensiva, depois de `D` ser solto; a convivência temporal com Recovery ainda será formalizada na especificação do Input Buffer.
  - **Recovery:** o estado existe após o encerramento da guarda, mas sua duração, efeito de bloqueio de novos comandos e demais números não estão definidos nesta etapa. Não fixar os antigos 2 ticks como regra ativa.
  - **Princípios de defesa — decisão v52:** enquanto a guarda estiver ativa, qualquer tipo de dano recebido é reduzido, sem filtro de direção ou categoria. O escudo vanilla permanece apenas como referência visual/sonora possível, não como whitelist obrigatória de fontes nem como exigência de proteção frontal. Não há durabilidade, desgaste, quebra, parry ou contra-ataque automático aprovados.
  - **Movimentação e outras ações:** a regra de quais movimentos/ataques podem coexistir com a guarda será especificada junto à implementação do estado defensivo. A regra-base aprovada nesta versão é a ativação/manutenção/encerramento descrita acima; não antecipar multiplicadores ou valores de balanceamento.
  - **Compatibilidade touch:** a captura contínua de `D` ainda precisa ser validada. As PoCs 0.2.7/0.2.8 comparam o evento `Sneak`, o polling de `InputInfo` e `player.isSneaking`; a PoC 0.2.8 também expira o candidato `D>D` após 6 ticks, mas a fonte contínua confiável para touch ainda precisa ser confirmada em jogo.

### **4. Disparo de Flecha — `D > D+A2` (Arco normal virtual)
  - **Diretriz definida pelo criador:** o Disparo de Flecha será baseado no **arco normal** do Minecraft (`minecraft:bow`), e não na besta. O Warrior Style fornece virtualmente o arco e a flecha necessários enquanto a Postura estiver ativa. O jogador não precisa carregar um arco ou flechas físicas no inventário.
  - **Arco sem tier próprio:** ao contrário das espadas, o arco normal não possui variantes de madeira, pedra, ferro, ouro, diamante ou netherita. Portanto, não existe uma correspondência oficial entre um tier de espada e um tier de arco. A **Espada de Ferro** é uma associação temática/de referência plausível para o conjunto espada + arco normal, mas isso não estabelece por si só um vínculo mecânico de dano.
  - **Interação dinâmica aprovada para o planejamento:** ao reconhecer `D > D+A2`, disparar a flecha imediatamente. `A2` funciona como gatilho do golpe especial; não é necessário manter o botão pressionado nem soltá-lo depois para disparar. A mecânica de carga do arco vanilla foi rejeitada pelo criador por tornar o combate menos dinâmico. A velocidade do projétil será fixa por disparo e definida para o FightingCraft, sem depender do tempo de pressão de `A2`; a velocidade exata ainda precisa ser definida e calibrada.
  - **Uso da referência vanilla:** o arco normal continua sendo a inspiração visual e funcional para o tipo de arma/projétil, mas o FightingCraft não reproduzirá sua mecânica de carga. As regras originais de tempo de puxada e variação de força/dano pela carga não se aplicam a este golpe.
  - **Trajetória aprovada:** utilizar uma entidade de flecha vanilla do Bedrock (`minecraft:arrow`) como referência de projétil, com trajetória balística, gravidade e colisões. A API `EntityProjectileComponent.shoot()` é candidata para definir a velocidade inicial. A velocidade será equivalente à referência de arco vanilla totalmente carregado, fixa por disparo e independente do tempo de pressão de A2. Não haverá homing nem recolhimento da flecha.
  - **Equipamento e munição virtuais:** a flecha é gerada como parte da habilidade; não se exige arco ou flecha física, não se consome munição do inventário e não existe durabilidade do arco virtual. Não haverá custo de recurso nem cooldown separado: a disponibilidade do próximo ataque será determinada pelo Recovery da habilidade.
  - **Dano-base aprovado para referência inicial de testes:** utilizar **6 pontos de dano fixos por flecha**, tomando como referência um disparo normal de arco vanilla sem crítico e sem encantamentos, em carga convencional completa não crítica. No FightingCraft, esse valor será aplicado imediatamente, sem reproduzir a espera/carga do arco. A velocidade do projétil e a trajetória continuam parâmetros próprios; a calibração definitiva fica reservada à campanha integrada de testes.
  - **Relação com o tier da espada:** para o MVP e para os testes iniciais, ficam aprovados 6 pontos fixos, sem escalonar com o tier da espada. Essa é uma referência inicial de teste baseada no arco vanilla, não uma decisão definitiva de balanceamento para versões futuras.

### **5. Corte Ascendente — `D > J+A1`**
  - **Função:** golpe antiaéreo de curto alcance que lança o alvo para cima e eleva levemente o jogador.
  - **Dano-base aprovado:** dano normal da espada do mesmo tier **+1,5 ponto**, utilizando Afiação II (`minecraft:sharpness` nível II) apenas como referência matemática de balanceamento. O Corte Ascendente fica 0,5 ponto acima do Avanço Cortante, refletindo a maior dificuldade de execução e sua função antiaérea. A tabela por tier está aprovada como referência inicial e poderá ser calibrada na campanha integrada de testes. Não é necessário aplicar o encantamento literalmente.
  - **Alcance e área aprovados:** alcance frontal de referência de espada, aproximadamente 3,0 blocos, com sweep customizado em plano vertical à frente do jogador. A largura será comparável à varredura horizontal vanilla e a extensão vertical deverá alcançar alvos acima do jogador; dimensões finais serão calibradas nos testes.
  - **Janela ativa aprovada:** 2 ticks, com cada entidade atingida no máximo uma vez por execução.
  - **Knockback aprovado:** impulso predominantemente vertical do alvo, com referência inicial de 0,4 no eixo Y. O jogador recebe impulso vertical menor, com referência inicial de 0,25 no eixo Y.
  - **Knockback horizontal:** secundário, sem desviar o foco do lançamento vertical.
  - **Reconhecimento:** mantém a regra específica já aprovada: o jogador deve soltar `D` antes de pressionar `J`; `A1` deve ocorrer junto de `J` ou dentro da tolerância de simultaneidade aprovada para o Input Buffer.

### **6. Avanço Cortante — `D > D > J+A3` *(comando em revisão v43 — substituição de `A3` por charge em `A2`)***
  - **Função:** golpe especial de avanço horizontal com corte amplo, distinto do Dash comum por combinar deslocamento ofensivo e acerto em área.
  - **Dano-base aprovado:** dano normal da espada do mesmo tier **+1 ponto**, utilizando Afiação I (`minecraft:sharpness` nível I) apenas como referência matemática de balanceamento. O golpe permanece acima do Corte Rápido, mas abaixo do Corte Ascendente. A tabela por tier está aprovada como referência inicial e poderá ser calibrada na campanha integrada de testes; não é necessário aplicar o encantamento literalmente.
  - **Deslocamento ofensivo aprovado:** aproximadamente 2,0 blocos para frente durante a execução, independente do Dash comum.
  - **Área e sweep aprovados:** sweep horizontal inspirado no vanilla; a seleção de alvos secundários deverá reproduzir a região e os filtros do sweep horizontal original, sem executar um segundo ataque básico.
  - **Duração aprovada:** Active de 4 ticks (200 ms), incluindo o avanço e a janela de acerto; cada alvo só pode receber dano uma vez por execução.
  - **Knockback aprovado:** predominantemente horizontal e moderado, usando o sweep vanilla como referência para alvos secundários e o ataque de espada/sweep para o alvo principal.
  - **Direção:** capturada no início do golpe a partir da orientação frontal/direção relativa vigente; não deve girar para perseguir alvos durante a execução.
  - **Interações:** a relação com Dash comum, obstáculos, Lock-on e comandos recebidos durante a execução será consolidada com as regras de combate/estados na Etapa 7 e de exceções na Etapa 9.

### **7. Tabela-resumo — danos-base e fases de execução aprovados**
  | Golpe | Dano-base | Alcance/área | Startup / Active / Recovery | Regra de disponibilidade | Efeito principal |
  |---|---:|---|---|---|---|
  | Corte Rápido *(N+A1 — contato)* | Igual à espada vanilla do mesmo material (Madeira 4; Pedra 5; Ferro 6; Ouro 4; Diamante 7; Netherita 8) | Alcance de referência de espada, aproximadamente 3,0 blocos; alvo principal direto, sem sweep | Herdados do ataque normal de espada vanilla | Recarga nativa da espada equivalente; sem cooldown próprio | Knockback normal de espada vanilla |
  | Bloqueio | Sem dano | Redução de qualquer tipo de dano recebido, sem filtro de fonte ou direção | Active enquanto `D` e `A2` estiverem pressionados; soltar qualquer um encerra e inicia Recovery; duração TBD | Nova guarda após Recovery; duração/efeito TBD | Escudo virtual; sem cancelamento total do dano; sem parâmetros definitivos de balanceamento nesta etapa |
  | Disparo de Flecha | **6 pontos fixos** como referência inicial de teste | Trajetória balística; velocidade equivalente a arco totalmente carregado (potência 3.0) | Startup 2 ticks; Active 1 tick; Recovery 7 ticks | Novo golpe disponível ao fim do Recovery; sem cooldown separado | Arco e flecha virtuais; instantâneo, sem consumo, sem durabilidade, sem homing ou recolhimento |
  | Corte Ascendente | Dano-base da espada do mesmo tier **+1,5 ponto** | Aproximadamente 3,0 blocos; sweep vertical customizado | Startup 5 ticks; Active 2 ticks; Recovery 8 ticks | Novo golpe disponível ao fim do Recovery; sem cooldown separado | Lança alvo para cima e eleva levemente o jogador |
  | Avanço Cortante | Dano-base da espada do mesmo tier **+1 ponto** | Avanço de aproximadamente 2,0 blocos; sweep horizontal inspirado no vanilla | Startup 3 ticks; Active 4 ticks; Recovery 9 ticks | Novo golpe disponível ao fim do Recovery; sem cooldown separado | Avanço ofensivo e knockback horizontal moderado |

### **8. Pontos que permanecem para etapas posteriores**
  - **Etapa 7 — combate vanilla:** definir interação com encantamentos, atributos e dano de armas, durabilidade dos equipamentos físicos do jogador, armaduras, resistência, invulnerabilidade temporária pós-dano, imunidades e efeitos de status. Os implementos virtuais fornecidos pelo estilo não possuem durabilidade. Confirmar como o dano da flecha virtual será aplicado e como o Bloqueio se relaciona com escudos/efeitos de dano, sem exigir escudo físico.
  - **Cadência do Corte Rápido — resolvida nesta Etapa 6:** o criador esclareceu que a expressão 'ataque normal de espada' já incluía dano e velocidade de ataque. Portanto, o Corte Rápido utiliza a velocidade de ataque e a recarga vanilla correspondentes (1,6 / recuperação nominal de 0,625 s), sem cooldown próprio de 8 ticks.
  - **Etapa 8 — progressão:** definir a ordem de evolução, materiais/tier efetivamente usados (Madeira, Pedra, Ferro, Ouro, Diamante e Netherita, conforme decisão de progressão), receitas e custos. Para o Corte Rápido, aplicar o valor de dano-base correspondente à espada vanilla do mesmo material, conforme diretriz do criador; decidir se outros atributos além do material também evoluem.
  - **Etapa 9 — exceções/multiplayer:** definir regras de equipes, PvP, entidades imunes, morte, estados especiais, servidor e sincronização.
  - **Implementação Bedrock:** definir implementação das hitboxes/áreas, temporizadores, captura de inputs, telemetria/feedback e integração com Script API.
  - **Fase 5 / campanha integrada de testes — testes integrados:** medir alcance real, dano efetivo, repetibilidade, duração de Startup/Active/Recovery, possibilidade de encadear golpes após Recovery, impulsos e comportamento contra mobs, jogadores e chefes. O cooldown independente do Dash será testado separadamente.

### **9. Cenários reservados para o plano integrado de testes**
  - Medir dano do Corte Rápido, recarga/intervalo entre ataques conforme a mecânica vanilla da espada equivalente e alcance máximo contra alvos de diferentes tamanhos.
  - Confirmar o Bloqueio com escudo virtual fornecido pelo estilo: manter `D` e pressionar/manter `A2`; encerrar ao soltar qualquer um e iniciar Recovery; validar a captura de `D` e `A2` e a redução de diferentes tipos de dano, independentemente da direção; confirmar que não exige escudo físico e não possui durabilidade. Feedback visual/sonoro e regras de interrupção permanecem nos testes posteriores.
  - Verificar o Disparo de Flecha contra alvos em distâncias variadas, alvos móveis, obstáculos e alvos voadores; medir velocidade fixa, trajetória, dano e tempo total das fases; confirmar disparo imediato após o reconhecimento do comando, ausência de carga, ausência de homing e ausência de consumo/durabilidade de itens físicos.
  - Medir o alcance e o lançamento vertical do Corte Ascendente, incluindo a regra de soltura de `D` e o impulso menor do jogador.
  - Medir deslocamento, área de acerto e knockback do Avanço Cortante, confirmando um único acerto por alvo e independência em relação ao Dash comum.
  - Repetir os golpes em cada tier quando a progressão da Etapa 8 estiver implementada; registrar dano-base, dano final, duração das fases e variação por tier.
  - Repetir cenários com armaduras, escudos, encantamentos, resistência, PvP e chefes após as regras da Etapa 7/9.

### **10. Estado da Etapa 6 — planejamento concluído *(comandos em revisão v43)***
  - **Nota de revisão v43/v44:** parâmetros numéricos, danos-base e sweeps permanecem registrados, mas não serão o foco da etapa atual. Os **comandos de entrada** passam por revisão para substituir `A3` por *charge* via `A2`, restringir golpes com `A1` a curta distância/contato e manter `A2` irrestrito em alcance. O Bloqueio foi remapeado em v44: `D` mantido + `A2` mantido, encerrando ao soltar qualquer um; outros comandos exigem `D` solto. Tempos e balanceamento ficam adiados. Nenhum remapeamento das seis estruturas está finalizado sem aprovação do criador.
  - A especificação de design dos cinco golpes do `fg:warrior_style` está aprovada. Para o Corte Rápido, o criador definiu equivalência com um ataque normal de espada vanilla do mesmo material/tier, incluindo dano-base e velocidade/cadência de ataque; não existe cooldown próprio adicional.
  - **Correção definida pelo criador para o Bloqueio:** o Warrior Style fornece um escudo virtual durante a Postura; não é necessário possuir `minecraft:shield` na mão secundária ou no inventário. O escudo virtual não possui durabilidade. O comportamento será inspirado no escudo vanilla, mas pode ser adaptado às regras próprias do FightingCraft. Os detalhes da guarda (preparação, ângulo, ataques bloqueáveis e interrupções) ainda precisam ser definidos.
  - **Diretriz definida pelo criador para o equipamento:** os estilos fornecem virtualmente todos os implementos necessários às habilidades durante a Postura. Esses implementos são habilidades/representações funcionais, não itens físicos consumíveis ou sujeitos a durabilidade. O projeto se inspira em armas, movimentos e comportamentos vanilla, mas não precisa respeitar todas as limitações dos itens originais.
  - **Disparo de Flecha:** utilizará o arco normal como referência visual/temática, sem reproduzir a mecânica de carga. A carga foi rejeitada pelo criador por reduzir a dinâmica do combate. Fica aprovada para o planejamento a execução instantânea ao reconhecer `D > D+A2`; a velocidade do projétil ainda será definida. O dano-base fixo de 6 pontos por flecha foi aprovado como referência inicial de teste, sem escala por tier e sem encantamentos. A Espada de Ferro permanece apenas como associação temática possível, sem vínculo mecânico de tier definido.
  - **Danos-base dos golpes especiais aprovados:** Avanço Cortante = dano-base da espada do mesmo tier +1 ponto; Corte Ascendente = dano-base +1,5 ponto; Disparo de Flecha = 6 pontos fixos como referência inicial de teste. A tabela por tier está aprovada e sujeita à calibração na campanha integrada. Alcance, áreas, fases Startup/Active/Recovery, knockback, impulsos, regras de guarda e referência de velocidade/trajectória do projétil foram aprovados na subseção 12.10; somente a medição/calibração e a confirmação da implementação permanecem para as fases posteriores. Não haverá cooldown separado para os golpes.
  - **Etapa concluída no planejamento:** valores-base, alcances de referência, durações de Startup/Active/Recovery, defesa, impulsos, knockback e comportamento do projétil foram consolidados e aprovados. Não haverá cooldown separado para os golpes; as fases determinam quando o próximo ataque poderá começar. O cooldown próprio do Dash permanece como regra independente. As interações com o combate vanilla seguem para a Etapa 7; exceções/multiplayer para a Etapa 9; confirmação de implementação e parâmetros internos para a implementação Bedrock (Fases 2 a 4); medição e calibração para a campanha integrada de testes.
  - **Entradas durante Recovery — decisão aprovada:** o reconhecedor de golpes ignora entradas de ataque durante o Recovery. Não existe buffering do próximo golpe nem execução automática quando a recuperação termina; o jogador deve iniciar uma nova sequência após o Recovery. A movimentação normal permanece disponível conforme as demais regras do estado de combate.


### **11. Referência aprovada de dano para golpes especiais — bônus moderados equivalentes a Afiação I/II**
  - **Motivação definida pelo criador:** golpes especiais podem causar mais dano que o Corte Rápido porque exigem sequências de entrada mais difíceis e oferecem efeitos/funcionalidades adicionais. Entretanto, Afiação V foi considerada excessiva, especialmente porque os golpes também terão vantagens próprias como lançamento vertical, avanço, área de acerto ou alcance.
  - **Princípio revisado:** não utilizar Afiação V como referência geral. Utilizar bônus equivalentes a níveis baixos de Afiação apenas como régua de balanceamento, sem aplicar encantamentos literalmente aos equipamentos virtuais.
  - **Avanço Cortante:** dano-base aprovado igual ao dano normal da espada do mesmo tier **+1 ponto**, equivalente ao bônus de Afiação I na Java Edition. O golpe permanece mais forte que o Corte Rápido, mas seu aumento é moderado para compensar o avanço e a área de acerto.
  - **Corte Ascendente:** dano-base aprovado igual ao dano normal da espada do mesmo tier **+1,5 ponto**, equivalente ao bônus de Afiação II na Java Edition. Fica 0,5 ponto acima do Avanço Cortante, refletindo a maior dificuldade de execução do comando e sua função antiaérea. O efeito de lançamento vertical e o impulso do jogador continuam sendo vantagens próprias e devem ser considerados no balanceamento geral.
  - **Referência de dano por tier (aprovada para o planejamento):**

    | Tier da espada | Dano normal (Corte Rápido) | Avanço Cortante (+1) | Corte Ascendente (+1,5) |
    |---|---:|---:|---:|
    | Madeira | 4 | 5 | 5,5 |
    | Pedra | 5 | 6 | 6,5 |
    | Ferro | 6 | 7 | 7,5 |
    | Ouro | 4 | 5 | 5,5 |
    | Diamante | 7 | 8 | 8,5 |
    | Netherita | 8 | 9 | 9,5 |

  - **Base matemática:** na Java Edition, Afiação I acrescenta 1 ponto de dano e Afiação II acrescenta 1,5 ponto; a fórmula é `0,5 × (nível + 1)`. Esses números são usados somente como comparação de balanceamento. Fonte: https://minecraft.wiki/w/Sharpness (consultada em 11/12/2026).
  - **Disparo de Flecha:** o criador aprovou que o golpe utilize apenas o dano padrão do arco/flecha vanilla como referência inicial de teste: **6 pontos de dano fixos por flecha**, correspondentes ao disparo de arco vanilla totalmente carregado em sua faixa normal não crítica (sem encantamentos e contra alvo sem armadura). No FightingCraft o disparo permanece instantâneo, sem carga; o valor de dano é aproveitado como referência numérica, não como reprodução do tempo de uso do arco. Fonte: https://minecraft.wiki/w/Bow (consultada em 11/12/2026).
  - **Independência do tier:** para os testes iniciais, o Disparo de Flecha permanece em 6 pontos fixos, sem acompanhar o tier da espada. Essa escolha é provisória e não define o balanceamento final de progressão.
  - **Corte Rápido:** permanece fora dos bônus especiais. Continua reproduzindo o ataque normal da espada vanilla do mesmo tier, incluindo dano-base e velocidade/cadência/recarga nativa, sem bônus de Afiação presumido nesta etapa.
  - **Bloqueio:** não causa dano por padrão; sua regra mecânica é `D` mantido + `A2` mantido. Pela decisão v52, a redução abrange qualquer tipo de dano e qualquer direção. Recovery, interrupções e percentual final serão refinados depois.
  - **Status:** os danos-base do Avanço Cortante (+1 ponto sobre a espada do tier), do Corte Ascendente (+1,5 ponto sobre a espada do tier) e do Disparo de Flecha (6 pontos fixos como referência inicial de teste) foram aprovados pelo criador. A tabela por tier está aprovada como base de planejamento, não como balanço imutável. Os tempos de Startup/Active/Recovery da tabela 12.4 também foram aprovados como especificação inicial; os resultados físicos serão calibrados na campanha integrada de testes. Geometria final de hitboxes, velocidade exata do projétil, impulsos e demais detalhes ainda seguem em discussão. Não haverá cooldown separado para esses golpes.
### **12. Revisão integrada da Etapa 6 — alcance, sweep, fases de combate e representação dos equipamentos (decisões aprovadas)**
*Esta subseção consolida as diretrizes e os parâmetros de design aprovados pelo criador. As referências numéricas e os comportamentos descritos constituem a especificação do MVP; suas dimensões físicas e sua execução serão confirmadas e calibradas no código e na campanha integrada de testes. Os danos-base já aprovados não serão alterados sem nova decisão do criador.*

#### **12.1. Alcance e referência de armas vanilla**
  - **Corte Rápido:** utilizar como referência inicial o alcance de ataque de uma espada vanilla (aproximadamente **3,0 blocos** na especificação histórica Java); medir e ajustar o hit range no Bedrock. O ataque é direto e de alvo único: **não utiliza sweep attack** e não aplica dano em área a entidades próximas.
  - **Avanço Cortante:** usar como referência o **sweep attack horizontal padrão** da espada. O movimento mantém o avanço ofensivo previamente proposto de aproximadamente **2,0 blocos**, mas o alcance de contato e a área de varredura devem ser baseados no ataque de espada/sweep vanilla, em vez de tratar o golpe como um cone arbitrário de 100°.
  - **Corte Ascendente:** usar uma variação própria de sweep orientada para cima. O alcance frontal segue a referência da espada (aproximadamente **3,0 blocos**); a hitbox deve ser vertical, capaz de alcançar alvos acima do jogador. A geometria e a altura exatas precisam ser definidas na implementação e calibradas nos testes.
  - **Disparo de Flecha:** não possui alcance fixo em blocos. O alcance efetivo resulta da velocidade inicial aprovada equivalente à de um arco vanilla totalmente carregado (potência de referência 3.0), gravidade, resistência do ar e colisões; não há homing.
  - **Referência, não restrição absoluta:** as habilidades podem reproduzir alcance, efeitos visuais, partículas, som, projétil e sensação das armas vanilla, mas a implementação do FightingCraft pode adaptar condições e geometria quando o sistema de combate exigir.

#### **12.2. Como aplicar o sweep attack aos golpes especiais**
  - **Comportamento vanilla de referência:** na Java Edition, o sweep da espada é um efeito horizontal secundário ao acerto principal. Sem Sweeping Edge, entidades próximas atingidas pelo sweep recebem **1 ponto de dano (meio coração)** e knockback. A mecânica vanilla possui condições próprias, como jogador no chão, ataque suficientemente recarregado, ausência de crítico e ausência de sprint-knockback; também utiliza uma região de varredura baixa e horizontal. Referências: https://minecraft.wiki/w/Sword e https://minecraft.wiki/w/Attack_cooldown (consultadas em 12/12/2026).
  - **Avanço Cortante — sweep horizontal aprovado:** manter o dano especial já aprovado (**dano da espada do tier +1 ponto**) no alvo principal atingido diretamente. Alvos secundários alcançados pela varredura recebem o dano secundário padrão do sweep sem Sweeping Edge (**1 ponto**) e knockback horizontal moderado. Cada alvo pode ser atingido no máximo uma vez por execução do golpe.
  - **Corte Ascendente — sweep vertical aprovado:** manter o dano especial já aprovado (**dano da espada do tier +1,5 ponto**) no alvo principal atingido diretamente. Alvos secundários alcançados pela varredura vertical recebem o dano secundário de referência (**1 ponto**) e knockback direcionado predominantemente para cima. Cada alvo pode ser atingido no máximo uma vez por execução.
  - **Sweep customizado aprovado:** o FightingCraft reproduzirá a ideia, o feedback visual e o resultado de varredura do sweep vanilla, mas não depender cegamente do gatilho vanilla. As condições originais (por exemplo, estar no chão, não estar em sprint-knockback e possuir recarga de ataque suficiente) podem conflitar com o avanço e com os motion inputs dos golpes especiais. Serão implementadas hitboxes próprias: horizontal para o Avanço Cortante e vertical para o Corte Ascendente, reutilizando partículas/sons compatíveis com o sweep.
  - **Corte Rápido:** continua sendo um ataque direto de espada, sem sweep, sem dano secundário em área e sem o efeito de varredura.
  - **Regra de alvo principal aprovada:** o dano especial completo é aplicado ao alvo principal efetivamente conectado pelo golpe. O dano secundário de 1 ponto aplica-se apenas aos alvos adicionais capturados pela hitbox de sweep. Se não houver alvo principal, não será gerado sweep secundário.

#### **12.3. Fases de combate — definição operacional**
  - **Startup (inicialização):** intervalo entre o reconhecimento/aceitação do comando e o início do efeito ofensivo ou defensivo. A hitbox ofensiva ainda não causa dano durante essa fase.
  - **Active (ativa):** intervalo em que a hitbox pode atingir alvos, o projétil é criado ou a defesa está efetivamente ativa. Cada alvo só pode receber o dano de uma mesma execução uma vez, salvo decisão futura em contrário.
  - **Recovery (finalização/recuperação):** intervalo após o encerramento da janela ativa, antes de o personagem poder iniciar outro golpe. O Recovery não adiciona dano nem mantém hitboxes abertas; ele próprio determina quando o jogador volta a estar disponível para iniciar uma nova ação ofensiva.
  - **Sem cooldown separado:** por decisão do criador, os golpes especiais do Warrior Style não terão um segundo temporizador de cooldown. O período completo de Startup + Active + Recovery controla a duração do compromisso da habilidade. Ao terminar o Recovery, o golpe volta a poder ser executado, sem aguardar um cooldown adicional.
  - **Entradas durante Recovery — decisão aprovada:** entradas destinadas a iniciar outro golpe, incluindo os elementos de sequência (`D`, `J`, `A1` e `A2` usados pelo reconhecedor), são ignoradas para fins de reconhecimento enquanto o personagem estiver em Recovery. Elas não são armazenadas no Input Buffer, não formam uma sequência parcial e não são executadas automaticamente quando o Recovery termina. O jogador precisa iniciar uma nova sequência válida depois do término do Recovery. A movimentação normal permanece independente; esta regra impede apenas o armazenamento/acionamento antecipado de novos golpes.
  - **Bloqueio mantido (regra v44):** a defesa permanece ativa enquanto `D` e `A2` estiverem pressionados. Soltar qualquer um encerra imediatamente a proteção e inicia Recovery; a duração e a condição exata para iniciar outra guarda serão definidas posteriormente.
  - **Movimentação durante as fases — regra aprovada:** o jogador pode continuar a movimentação comum, a menos que o próprio movimento do golpe determine um deslocamento ou estado específico. Durante Startup, Active e Recovery, não é possível cancelar o golpe em andamento por escolha do jogador nem iniciar outro ataque. A regra de cancelamento (`xx`) permanece reservada a combos/Supers futuros.
  - **Corte Rápido:** não recebe tempos próprios de Startup/Active/Recovery. Ele herda a animação, janela de acerto e recarga de ataque normal da espada vanilla equivalente, conforme decisões já aprovadas. Essa recarga nativa não é um cooldown customizado do FightingCraft.
  - **Exceção independente — Dash:** o Dash conserva seu cooldown aprovado de 10 ticks, compartilhado entre direções. Esse cooldown pertence à mecânica de mobilidade e não será aplicado aos golpes do moveset.

#### **12.4. Tempos de Startup, Active e Recovery aprovados para o planejamento do MVP**
*Tempos aprovados pelo criador como especificação inicial. A unidade é 1 tick = 50 ms. A calibração prática poderá ajustar estes valores durante a campanha integrada de testes, mediante avaliação do criador. Não há cooldown separado: as três fases controlam integralmente a disponibilidade dos golpes.*

  | Golpe | Startup aprovado | Active aprovado | Recovery aprovado | Justificativa |
  |---|---:|---:|---:|---|
  | Corte Rápido | Herdado da espada vanilla | Um único evento de acerto | Herdado da recarga vanilla | Manter o ataque normal de espada, sem tempos próprios nem cooldown customizado. |
  | Bloqueio | Sem Startup numérico definido nesta etapa | Enquanto `D` e `A2` permanecerem pressionados | Soltar qualquer um encerra a proteção e inicia Recovery; duração TBD | Definir recuperação e restrições na etapa de balanceamento após validar a mecânica básica. |
  | Disparo de Flecha | 2 ticks (100 ms) | 1 tick (50 ms) para gerar o projétil | 7 ticks (350 ms) | Disparo responsivo, com breve apresentação do arco e Recovery que define a cadência entre disparos. |
  | Corte Ascendente | 5 ticks (250 ms) | 2 ticks (100 ms) | 8 ticks (400 ms) | Golpe mais difícil, antiaéreo e com lançamento vertical; maior preparação e Recovery moderado. |
  | Avanço Cortante | 3 ticks (150 ms) | 4 ticks (200 ms) | 9 ticks (450 ms) | Preparação curta para um golpe de avanço; janela suficiente para sweep e Recovery que compensa área/avanço. |

  - A disponibilidade de cada golpe especial é determinada pelo término de seu Recovery. Não será aplicado cooldown adicional após esse momento.
  - Durante Startup, Active e Recovery, a execução atual não pode ser cancelada voluntariamente nem substituída por outro ataque; o cancelamento (`xx`) permanece reservado a combos/Supers futuros.
  - **Política de entradas durante Recovery — aprovada:** entradas destinadas a iniciar golpes são ignoradas durante todo o Recovery. Nenhuma entrada é armazenada, preservada como sequência parcial ou executada automaticamente ao final da recuperação; uma nova sequência deve começar após o Recovery. A movimentação normal não é bloqueada por esta regra.
  - A duração da janela ativa não deve permitir que um mesmo alvo seja atingido em todos os ticks: a marcação de alvos já atingidos precisa ser mantida até o fim daquela execução.

#### **12.5. Knockback e impulsos — parâmetros de design aprovados**
  - **Corte Rápido:** manter o knockback normal de um ataque de espada vanilla equivalente, sem reforço especial e sem sweep.
  - **Bloqueio — decisão mais recente v52:** enquanto `D + A2` estiverem ativos, reduzir qualquer tipo de dano recebido pelo jogador em guarda, sem filtro de causa, atacante, projétil ou direção. Esta decisão substitui a proposta anterior de restringir a defesa a fontes elegíveis vindas da frente. O evento de dano não é cancelado; somente seu valor é reduzido. O percentual final será calibrado; a PoC usa 50% apenas como parâmetro provisório. Não foi aprovada redução de knockback nesta etapa. O escudo virtual não sofre desgaste; não há parry nem contra-ataque automático.
  - **Disparo de Flecha:** usar a reação de impacto de uma flecha vanilla; não adicionar explosão, perfuração ou homing.
  - **Avanço Cortante:** knockback predominantemente horizontal e moderado. Para alvos secundários, usar como referência a força horizontal do sweep vanilla; para o alvo principal, usar o ataque de espada/sweep como referência sem reforço desnecessário.
  - **Corte Ascendente:** aplicar knockback predominantemente vertical aos alvos, usando como referência inicial magnitude próxima de **0,4** no eixo Y, adaptada da referência do sweep secundário vanilla. O jogador recebe impulso vertical menor, com referência inicial de **0,25** no eixo Y. Ambos são parâmetros aprovados para o planejamento e poderão ser calibrados na campanha integrada.
  - **Limites de entidades:** resistência a knockback, tamanho, voo e condições especiais de bosses serão tratados em conjunto com a Etapa 7 (integração vanilla) e a Etapa 9 (exceções/multiplayer).

#### **12.6. Representação visual dos equipamentos durante a Postura — modelos exclusivamente visuais**
  - **Regra fundamental:** espada, escudo e arco exibidos durante as habilidades são **representações visuais** renderizadas pelo FightingCraft; não são armas vanilla funcionais, não fornecem atributos/encantamentos e não possuem durabilidade. O `fg:warrior_weapon` é um item utilitário temporário real na hotbar, mas seu papel é controlar/capturar entradas e representar visualmente a arma, não atuar como uma espada vanilla funcional.
  - **Item de estilo versus implementos visuais:** o item `fg:warrior_style` identifica o estilo ativo e permanece no inventário do jogador. Durante a Postura, os três utilitários temporários controlam a sessão; espada, escudo, arco e flecha exibidos são modelos/poses visuais associados às habilidades, não armas vanilla funcionais.
  - **Estado normal / movimentação / Corte Rápido / golpes com espada:** renderizar visualmente a espada correspondente ao tier do `fg:warrior_style` na mão principal, independentemente do item real que o jogador tenha selecionado na hotbar.
  - **Bloqueio:** manter a representação visual da espada na mão principal e renderizar um escudo na mão secundária/esquerda enquanto a guarda estiver ativa. O estado de defesa pertence ao sistema de combate do FightingCraft, não a um escudo `ItemStack`.
  - **Disparo de Flecha:** substituir temporariamente, apenas na renderização, a espada pelo modelo do arco normal durante a execução do golpe. Após o disparo e a recuperação visual, remover o modelo do arco e voltar a renderizar a espada.
  - **Avanço Cortante e Corte Ascendente:** manter a espada visual na mão principal; partículas, som e animações próprias comunicam o movimento/sweep.
  - **Inventário e mãos reais preservados:** a renderização e o combate não devem mover, remover, substituir, danificar ou consultar itens comuns como armas do FightingCraft. Os únicos itens temporários são os utilitários de sessão aprovados; `fg:warrior_weapon` é um canal de controle/representação, não uma espada funcional.
  - **Consequência técnica:** a lógica de combate deve obter tier, dano e comportamento a partir dos dados do estilo ativo e do estado da habilidade, não de uma espada/arco/escudo físico. Reutilizar APIs Bedrock de dano, projétil e hit detection quando compatíveis; quando o comportamento vanilla depender de um ItemStack funcional, implementar a lógica própria necessária sem modificar itens comuns do jogador.

#### **12.7. Interpretação da referência de arco totalmente carregado**
  - O criador indicou o arco normal totalmente carregado como referência para o Disparo de Flecha, mantendo o disparo instantâneo no FightingCraft.
  - **Nuance da referência vanilla:** a tabela do arco Java distingue a carga completa normal (aproximadamente 0,9 s, com referência de 6 pontos de dano) da carga crítica (aproximadamente 1,0 s, que marca a flecha como crítica e pode produzir dano variável de 6 a 11 pontos, sem encantamentos e antes das reduções do alvo). Fonte: https://minecraft.wiki/w/Bow (consultada em 12/12/2026).
  - **Referência aprovada para preservar o dano fixo:** copiar a velocidade/trajectória de uma flecha de arco com carga completa normal, sem o estado de crítico, e manter os **6 pontos fixos** aprovados. O FightingCraft não espera 0,9 s nem 1,0 s: a flecha é criada após o startup curto proposto para o golpe. A variação aleatória de dano do tiro crítico vanilla não é aplicada.
  - A referência aprovada é a carga completa normal, não a carga crítica: o FightingCraft não reproduz tempo de carga e não importa o estado de crítico do arco vanilla.

#### **12.8. Fechamento da Etapa 6 e assuntos encaminhados**
  - ~~Tempos de Startup, Active e Recovery.~~ *(Aprovados na tabela 12.4; sem cooldown separado para golpes.)*
  - ~~Dano secundário dos sweeps.~~ *(Aprovado: 1 ponto por alvo secundário, enquanto o alvo principal recebe o dano especial completo; cada entidade só pode ser atingida uma vez por execução.)*
  - ~~Condição para gerar sweep secundário.~~ *(Aprovada: a varredura secundária só ocorre se o golpe conectar com um alvo principal.)*
  - ~~Avanço Cortante.~~ *(Aprovado: sweep horizontal inspirado no vanilla, com avanço de referência de 2 blocos e seleção de alvos secundários compatível com a região/filtros do sweep horizontal, sem executar um segundo ataque básico.)*
  - ~~Corte Ascendente.~~ *(Aprovado: sweep vertical à frente do jogador, com alcance frontal de referência de espada de aproximadamente 3 blocos, largura comparável ao sweep horizontal e extensão vertical para alcançar alvos acima. Geometria exata será implementada e calibrada posteriormente.)*
  - ~~Knockback dos sweeps.~~ *(Aprovado: Avanço Cortante predominantemente horizontal e moderado; Corte Ascendente predominantemente vertical, referência inicial de 0,4 para o alvo e 0,25 para o impulso vertical do jogador.)*
  - ~~Bloqueio — ativação.~~ *(Regra antiga supersedida pela v44: manter `D`, pressionar/manter `A2`, encerrar ao soltar qualquer um e iniciar Recovery. Nenhum tempo numérico de Startup/Recovery fica aprovado nesta etapa.)*
  - ~~Bloqueio — proteção.~~ *(Aprovado como objetivo: reproduzir, na medida suportada pelo Bedrock, as fontes de dano bloqueáveis e o teste direcional do escudo vanilla, sem escudo físico, durabilidade, parry ou contra-ataque automático.)* A antiga proposta de desativação por machado foi explicitamente abandonada pela decisão v53: machados não cancelam nem desativam a guarda.
  - ~~Bloqueio — movimentação.~~ *(Aprovado: permitir locomoção durante a guarda com redução de velocidade inspirada no escudo vanilla; enquanto a guarda estiver ativa, impedir ataques, Dash e Corrida.)* O multiplicador exato será pesquisado em referências Bedrock reutilizáveis e calibrado na campanha integrada.
  - ~~Disparo de Flecha — velocidade.~~ *(Aprovado como referência: criar uma entidade `minecraft:arrow` com velocidade equivalente a um disparo de arco vanilla totalmente carregado, mantendo 6 pontos de dano fixos, sem carga, crítico aleatório, homing ou recolhimento. A velocidade será calibrada no Bedrock.)*
  - **Assuntos encaminhados:** interações do bloqueio com armaduras, encantamentos, resistência, efeitos e regras de PvP serão tratadas na Etapa 7; machados não possuem exceção de desativação na regra vigente (v53); escolha das APIs Bedrock e confirmação dos parâmetros vanilla será feita durante a implementação; dimensões finais das hitboxes, velocidade real do projétil, impulsos e tempos serão medidos/calibrados na campanha integrada de testes.
  - **Estado:** a especificação de design dos cinco golpes do `fg:warrior_style` está concluída e aprovada no planejamento. A validação empírica e a calibração permanecem reservadas à Fase 5/campanha integrada de testes.

#### **12.9. Esclarecimento do criador — implementos de combate são somente visuais**
  - O criador esclareceu que a espada, o escudo e o arco exibidos durante a Postura são representações visuais e não são armas vanilla funcionais nem possuem durabilidade. No Bedrock, `fg:warrior_weapon` é um item utilitário temporário real na hotbar, mas não funciona como uma espada vanilla; serve como canal de entrada e representação visual.
  - O item de estilo `fg:warrior_style` identifica qual moveset e tier estão ativos. Os três itens utilitários são gerados para controlar a sessão; `fg:warrior_weapon` pode exibir a representação de espada, mas não fornece atributos de arma. Os modelos de escudo e arco são representações visuais conforme o golpe/estado atual.
  - Nenhuma habilidade deve depender de um item físico correspondente na mão principal ou secundária. O Bloqueio não verifica se existe um escudo real; o Disparo de Flecha não verifica arco ou flechas no inventário; o Corte Rápido não deve usar como base o item que o jogador realmente segura.
  - A lógica de combate deve usar os dados do estilo ativo (por exemplo, tier da espada e parâmetros da habilidade). Reutilizar código/API vanilla Bedrock quando compatível; se o método exigir um item físico funcional, implementar a habilidade a partir dos dados do estilo e da Script API.
  - A renderização deve apresentar a espada como modelo padrão, exibir o escudo à esquerda durante o Bloqueio e substituir a espada pelo arco durante o Disparo de Flecha, sem alterar as mãos/inventário reais.

#### **12.10. Decisões aprovadas para concluir o moveset — 12/12/2026**
  > **Nota de precedência v54:** esta subseção registra decisões anteriores. Em 20/12/2026, o criador ajustou o alcance frontal de ambos os sweeps para **2 blocos**. O Corte Ascendente também passa a ter limite vertical superior de **2 blocos** e impulso vertical inicial de teste **0,55**, com objetivo aproximado de lançar a criatura por 2 blocos. O valor de impulso é estimativo e depende da física/velocidade prévia da entidade; o resultado exato será calibrado em Minecraft. Esses parâmetros substituem, para a implementação corrente, os alcances anteriores de 3 blocos e impulso 0,4. A regra atual do Bloqueio é manter `D`, pressionar/manter `A2` e encerrar ao soltar qualquer um. Qualquer dano recebido enquanto a guarda está ativa é reduzido, sem filtro de origem/direção. A decisão v53 abandona também a antiga desativação por machado: ataques de machado não cancelam nem desativam a guarda. As antigas regras `N+A2`, Startup de 5 ticks e Recovery de 2 ticks estão supersedidas; a duração do Recovery permanece pendente para validação posterior. Os demais aspectos visuais do escudo virtual só permanecem ativos quando não conflitarem com a abrangência atual da guarda. A regra atual do Bloqueio é manter `D`, pressionar/manter `A2` e encerrar ao soltar qualquer um. Qualquer dano recebido enquanto a guarda está ativa é reduzido, sem filtro de origem/direção. A decisão v53 abandona também a antiga desativação por machado: ataques de machado não cancelam nem desativam a guarda. As antigas regras `N+A2`, Startup de 5 ticks e Recovery de 2 ticks estão supersedidas; a duração do Recovery permanece pendente para validação posterior. Os demais aspectos visuais do escudo virtual só permanecem ativos quando não conflitarem com a abrangência atual da guarda.
  - **Alvos secundários dos sweeps:** cada alvo secundário atingido pelo Avanço Cortante ou Corte Ascendente recebe **1 ponto de dano**, usando o sweep vanilla sem Sweeping Edge como referência. O alvo principal recebe o dano especial completo já aprovado. Cada entidade só pode ser atingida uma vez por execução.
  - **Condição de sweep:** a varredura secundária só é gerada quando o ataque conecta com um alvo principal. Se o golpe não atingir o alvo principal, não haverá dano secundário em área.
  - **Avanço Cortante:** sweep horizontal inspirado no vanilla, com avanço de referência de **2 blocos**. A seleção de alvos secundários reproduzirá, após inspeção do código, a região e os filtros do sweep horizontal original, sem executar um segundo ataque básico.
  - **Corte Ascendente:** sweep em plano vertical à frente do jogador, com alcance frontal de referência de espada (aproximadamente **3 blocos**), largura comparável à varredura horizontal vanilla e extensão vertical suficiente para alcançar entidades acima. A geometria exata será implementada e calibrada depois da inspeção do código.
  - **Knockback do Avanço Cortante:** predominantemente horizontal e moderado; o sweep vanilla é a referência para alvos secundários e o ataque de espada/sweep para o alvo principal.
  - **Knockback do Corte Ascendente:** impulso dos alvos predominantemente vertical, com magnitude inicial de referência **0,4** no eixo Y. O jogador recebe impulso vertical menor, com referência inicial **0,25** no eixo Y. Esses valores serão calibrados durante os testes integrados.
  - **Bloqueio — ativação (substituído v44):** manter `D` e pressionar `A2`; a guarda permanece enquanto ambos estiverem pressionados. Soltar qualquer um encerra a proteção e inicia Recovery. Startup de 5 ticks e Recovery de 2 ticks não são mais parâmetros ativos; tempos e efeitos ficam para balanceamento posterior.
  - **Bloqueio — proteção (superado pela decisão v52):** a proposta histórica de copiar a lista de fontes bloqueáveis e o teste direcional do escudo vanilla não é mais a regra ativa. A decisão vigente é reduzir qualquer evento de dano recebido enquanto a guarda estiver ativa, sem whitelist de causas ou filtro direcional. Permanecem sem desgaste, sem escudo físico, sem parry e sem contra-ataque automático.
  - **Bloqueio — movimentação:** permitir locomoção durante a guarda, com redução de velocidade inspirada no escudo vanilla. Enquanto a proteção estiver ativa, ataques, Dash e Corrida ficam indisponíveis. O multiplicador exato será pesquisado em fontes Bedrock reutilizáveis quando houver e calibrado no jogo.
  - **Disparo de Flecha — velocidade:** criar uma entidade `minecraft:arrow` com velocidade equivalente ao disparo de arco vanilla totalmente carregado, mantendo dano fixo de **6 pontos**, disparo instantâneo, sem crítico aleatório, sem homing e sem recolhimento. A velocidade será calibrada no Bedrock.
  - **Status:** o criador aprovou todos os itens de design desta subseção. As referências numéricas e comportamentos continuam como alvo de design; medições e calibração permanecem na campanha integrada Bedrock. Os detalhes técnicos devem ser confirmados por documentação, exemplos de código e testes no jogo.


## **3.9. Integração com o Combate Vanilla — Etapa 7 (regras de design preservadas; implementação Bedrock a validar)**
*As regras abaixo preservam as decisões de design aprovadas para o Warrior Style. A implementação Java anterior não se aplica. No Bedrock, a Script API expõe `Entity.applyDamage()` com opções de causa e entidade causadora, `Entity.applyKnockback()`/`applyImpulse()` e entidades de projétil; entretanto, cada interação defensiva deve ser comprovada no Bedrock alvo antes de ser declarada equivalente ao vanilla.*

### **1. Princípio de aplicação do dano**
  - **Regra de design preservada:** não alterar diretamente o valor de vida do alvo. Utilizar a API de dano do jogo (`Entity.applyDamage(amount, options)`) com `EntityDamageCause` apropriada e `damagingEntity` quando disponível.
  - **Corte Rápido, Avanço Cortante e Corte Ascendente:** utilizar uma causa de dano de ataque corpo a corpo compatível com o Bedrock e identificar o jogador como causador. O FightingCraft define o dano-base aprovado do tier e da habilidade.
  - **Disparo de Flecha:** preferir uma entidade de flecha vanilla (`minecraft:arrow`) criada e disparada pelo componente `minecraft:projectile`, com o jogador como fonte/dono quando a API permitir. A entidade e a opção de dano por projétil devem preservar as interações de flecha que forem suportadas pelo Bedrock.
  - **Sweeps secundários:** cada alvo adicional recebe o dano secundário aprovado de 1 ponto, atribuído ao mesmo jogador, no máximo uma vez por execução e somente se o alvo principal for atingido.
  - **Atribuição:** preservar a identidade do jogador atacante para aggro, estatísticas, crédito de abate e loot sempre que a API de dano do Bedrock suportar essa atribuição. Confirmar com testes reais.

### **2. Defesas do alvo — comportamento desejado**
  - **Armadura e toughness:** preservar a redução de dano do equipamento defensivo do alvo sempre que `applyDamage()` e a causa escolhida acionarem o cálculo vanilla correspondente. Não assumir equivalência total sem testar.
  - **Encantamentos defensivos:** Proteção e proteções específicas devem funcionar de acordo com a categoria de dano quando o pipeline Bedrock reconhecer a causa corretamente. Confirmar com alvos equipados e registrar diferenças.
  - **Efeitos defensivos:** Resistência, Absorção e imunidades próprias da entidade devem ser respeitados pelo sistema de dano. Validar cada caso relevante no protótipo.
  - **Escudos físicos do alvo:** a intenção é que jogadores/mobs possam bloquear golpes do FightingCraft quando a causa e a direção forem compatíveis com o bloqueio vanilla. A flecha do Warrior Style deve interagir como flecha normal, sem perfuração. Isso depende de testes com `applyDamage()` e projétil real.
  - **Durabilidade do alvo:** o desgaste de armaduras/escudos/equipamentos defensivos deve seguir o comportamento vanilla quando a API produzir esse efeito. Não simular desgaste manualmente antes de confirmar o que o jogo já faz.
  - **Invulnerabilidade temporária:** respeitar a janela de invulnerabilidade do Bedrock; não criar i-frames próprios para os golpes.

### **3. Modificadores ofensivos do atacante — decisões de design preservadas**
  - **Itens reais nas mãos:** itens comuns segurados pelo jogador não fornecem dano, velocidade ou encantamentos ao moveset. `fg:warrior_weapon` é um item de controle/representação temporário, não uma espada vanilla funcional.
  - **Encantamentos de arma:** não aplicar automaticamente Afiação, Julgamento, Ruína dos Artrópodes, Aspecto Flamejante, Pilhagem, Sweeping Edge, Poder ou Chama aos golpes virtuais no MVP.
  - **Corte Rápido e crítico:** a intenção de design continua sendo reproduzir o comportamento de dano/cadência de uma espada vanilla do mesmo tier, inclusive condições de crítico quando equivalentes forem detectáveis. Se a API Bedrock não expuser condições suficientes, apresentar a limitação e alternativa para aprovação; não presumir que `applyDamage()` calcule o crítico da espada automaticamente.
  - **Golpes especiais corpo a corpo:** Avanço Cortante e Corte Ascendente não recebem multiplicador crítico no MVP.
  - **Disparo de Flecha:** 6 pontos fixos de dano, sem crítico aleatório e sem encantamentos de arco provenientes de itens reais.
  - **Força e Fraqueza:** devem afetar os golpes corpo a corpo de maneira equivalente ao design vanilla aprovado, se os efeitos e atributos puderem ser lidos e aplicados corretamente. A flecha mantém 6 pontos fixos no MVP. Confirmar o cálculo no Bedrock.
  - **Sprint e críticos:** não confundir o estado de Corrida, o impulso do Dash e os estados aéreos com o cálculo de crítico. Cada regra deve ser implementada apenas conforme o comportamento que puder ser observado/medido no Bedrock.

### **4. Bloqueio virtual**
  - O Bloqueio permanece uma guarda virtual controlada por `D` mantido + `A2` mantido, sem exigir escudo físico, sem durabilidade e sem `ItemStack` funcional de escudo. Soltar qualquer um encerra a guarda e inicia Recovery; os tempos ficam pendentes.
  - **Fontes de dano:** não há whitelist de fontes bloqueáveis nesta decisão. Qualquer causa de dano recebida enquanto a guarda estiver ativa deve sofrer redução, inclusive causas ambientais e mágicas, desde que gerem o evento de dano tratado pela API.
  - **Abrangência:** a decisão atual é reduzir qualquer tipo de dano enquanto a guarda estiver ativa, inclusive dano ambiental e ataques vindos de qualquer direção. Não aplicar filtro frontal ou whitelist de causas nesta regra.
  - **Machados (decisão v53):** ataques de machado **não cancelam nem desativam a guarda virtual**. Não há identificação especial da arma, interrupção da guarda ou janela de cinco segundos. Enquanto `D + A2` estiverem ativos, o dano de machado é tratado como qualquer outro dano recebido e sofre a redução geral. A regra antiga de desativação foi abandonada.
  - **Implementação Bedrock em validação:** `world.beforeEvents.entityHurt` expõe um evento anterior à aplicação do dano. A propriedade gravável `event.damage` permite ajustar a quantidade recebida sem cancelar o evento. A PoC 0.3.3 aplica a redução provisória enquanto `D + A2` estiverem ativos para o jogador atingido, sem filtrar causa ou direção; o percentual ainda não é balanceamento definitivo e aguarda teste em Minecraft nesta revisão.
  - **Atacantes sem escudo físico:** a guarda depende somente do estado interno do FightingCraft. A regra atual é `D` mantido + `A2` mantido, com término ao soltar qualquer um; duração de Recovery e demais tempos ficam pendentes conforme a revisão v44.

### **5. Efeitos de status e consequências**
  - **Efeitos no alvo:** Resistência, Absorção, Proteção, imunidades e demais defesas devem ser preservadas sempre que o pipeline Bedrock permitir.
  - **Efeitos no atacante:** Força e Fraqueza afetam ataques corpo a corpo conforme a regra aprovada; Velocidade e Lentidão podem afetar movimento, mas não reescrevem automaticamente Startup/Active/Recovery.
  - **Fogo e efeitos contínuos:** o Disparo de Flecha não aplica fogo nem efeitos de status no MVP. Nenhum dano residual (*damage over time*) será acrescentado.
  - **Knockback:** aplicar o impulso definido após o resultado do dano, utilizando `applyKnockback()` ou `applyImpulse()` conforme a geometria. O Bedrock documenta impulso horizontal e força vertical em `applyKnockback()`, o que pode ajudar no Corte Ascendente; magnitudes serão calibradas em jogo.
  - **Sem invulnerabilidade customizada:** o FightingCraft não concede i-frames próprios.

### **6. Estado da adaptação da Etapa 7**
  - As regras de balanceamento e o comportamento desejado permanecem aprovados como especificação de design.
  - A equivalência de armadura, encantamentos defensivos, escudos, críticos, Força/Fraqueza, invulnerabilidade e atribuição de dano no Bedrock é **pendente de comprovação prática**.
  - Se uma limitação da Script API impedir uma regra aprovada, documentar o caso e apresentar alternativas antes de mudar a regra do jogo.
  - Não usar APIs de pré-lançamento como fundamento obrigatório do MVP sem aprovação expressa.

## **3.10. Progressão e Evolução do Warrior Style — Etapa 8 (especificação aprovada)**
*Esta seção registra as decisões aprovadas para a progressão do item real `fg:warrior_style`. A espada, o escudo e o arco exibidos durante a Postura continuam sendo implementos exclusivamente visuais; os tiers são dados do estilo equipado e determinam os parâmetros das habilidades. Nenhum implemento visual é um `ItemStack` funcional ou possui durabilidade.*

### **1. Rota principal de tiers**
  - **Rota aprovada:** Madeira → Pedra → Ferro → Diamante → Netherita.
  - **Ouro:** não faz parte da rota principal do MVP. Poderá ser reconsiderado como variante lateral ou conteúdo futuro, caso venha a ter identidade/progressão própria.
  - O tier inicial do `fg:warrior_style` é **Madeira**.

### **2. Obtenção do estilo inicial**
  - **Diretriz aprovada:** o jogador deverá encontrar/adquirir os estilos no mundo durante a experiência normal do jogo.
  - **Método específico ainda não decidido:** permanecem em aberto drops de criaturas, baús/loot de estruturas, pesca ou outra forma de descoberta/obtenção. Nenhuma dessas alternativas está escolhida neste momento.
  - Não está aprovada uma receita de crafting para criar o estilo inicial, nem a conversão de uma espada física em item de estilo.
  - Durante desenvolvimento e testes, o item poderá ser fornecido por Inventário Criativo ou comandos. Isso é apenas uma facilidade de teste e não define a obtenção normal.

### **3. Estação de evolução**
  - **Mesa de Ferraria aprovada** como estação de evolução para todas as transições de tier.
  - O item `fg:warrior_style` atual será colocado no espaço-base; o catalisador da evolução será colocado no espaço apropriado e consumido conforme a receita.
  - A evolução deverá produzir o mesmo estilo no tier seguinte, sem transformar o item em espada funcional e sem exigir que o jogador carregue uma espada real.
  - A implementação de receitas/inputs customizados e a preservação de dados serão detalhadas tecnicamente na implementação Bedrock (Fases 2 a 4).

### **4. Espadas utilizadas como catalisadores de evolução**
  - **Diretriz aprovada:** a evolução utilizará espadas físicas vanilla como catalisadores. A espada é consumida pela receita da Mesa de Ferraria; ela não se torna uma arma do jogador nem altera os implementos visuais do estilo.
  | Evolução | Catalisador proposto |
  |---|---|
  | Madeira → Pedra | Espada de Pedra (`minecraft:stone_sword`) |
  | Pedra → Ferro | Espada de Ferro (`minecraft:iron_sword`) |
  | Ferro → Diamante | Espada de Diamante (`minecraft:diamond_sword`) |
  | Diamante → Netherita | Espada de Netherita (`minecraft:netherite_sword`) |
  - A interpretação adotada nesta revisão é que se utiliza a espada correspondente ao **tier de destino** da evolução.
  - **Encantamentos, nome personalizado e dano/condição da espada-catalisador:** ainda não foi definido se serão ignorados, preservados ou se haverá restrições. A implementação deverá evitar que encantamentos ou atributos da espada física sejam transferidos ao estilo, salvo decisão posterior explícita.
  - **Quantidades, custos totais e eventuais materiais secundários ainda não foram definidos.** A exigência de Molde de Melhoraria de Netherita para a transição final também deverá ser confirmada ao detalhar a receita; não a considero aprovada nesta etapa.

### **5. Atributos que evoluem com o tier**
  - **Corte Rápido:** o dano-base e a cadência/velocidade de ataque acompanham a espada vanilla correspondente ao tier do estilo.
  - **Avanço Cortante:** dano-base igual ao dano da espada correspondente ao tier +1 ponto.
  - **Corte Ascendente:** dano-base igual ao dano da espada correspondente ao tier +1,5 ponto.
  - **Disparo de Flecha:** permanece com 6 pontos de dano fixos no MVP, sem escalonamento com o tier.
  - **Demais atributos permanecem constantes entre tiers no MVP:** alcance, Startup, Active, Recovery, knockback, impulsos, velocidade do Dash, Bloqueio e parâmetros do projétil não aumentam automaticamente com a evolução.
  - Os danos exatos por tier são os valores aprovados na Etapa 6 e consolidados na subseção 12.10.

### **6. Preservação do item e dos dados de estilo**
  - A evolução consome o `fg:warrior_style` atual e produz um único `fg:warrior_style` no tier seguinte.
  - O item resultante deve preservar a identidade do estilo e atualizar somente os dados necessários ao novo tier; não pode duplicar o item nem perder estado relevante.
  - A informação do tier pertence ao item de estilo (por componente/dado persistente ou representação equivalente a escolher tecnicamente na implementação Bedrock (Fases 2 a 4)), nunca aos modelos visuais de espada, escudo ou arco.
  - Nenhuma etapa da evolução cria ou consome durabilidade de implementos visuais.

### **7. Pendências remanescentes da Etapa 8**
  - Definir as quantidades e custos das espadas-catalisadoras.
  - Decidir se haverá materiais secundários e seus custos.
  - Definir se as espadas-catalisadoras podem possuir encantamentos/nomes personalizados e se sua condição é relevante.
  - Especificar mensagens/feedback da Mesa de Ferraria e comportamento para receitas inválidas ou tiers máximos.
  - O método normal de obtenção do item inicial permanece deliberadamente em aberto: drops, baús/loot, pesca ou outra alternativa serão avaliados em etapa/conversa própria, sem bloquear a aprovação da progressão por tiers.
  - Os detalhes técnicos de receitas customizadas, dados persistentes e interface ficam para a implementação Bedrock (Fases 2 a 4).

### **8. Estado da Etapa 8**
  - **Estado:** especificação de design aprovada, com pendências econômicas/quantitativas e de implementação técnica explicitamente reservadas.
  - **Critério de conclusão do design:** rota de tiers, exclusão do Ouro da rota principal do MVP, Mesa de Ferraria, uso de espadas do tier de destino como catalisadores e atributos que escalam aprovados. As quantidades e o método de aquisição do item inicial continuam em aberto e não invalidam essas decisões.


## **3.11. Situações excepcionais e multiplayer — Etapa 9 (escopo mínimo aprovado)**
*Esta etapa foi deliberadamente reduzida para permitir que o protótipo das mecânicas principais seja implementado e testado mais cedo. A aprovação abaixo define o escopo de trabalho, não uma solução antecipada para cada situação excepcional.*

### **Base aprovada**
  - As mecânicas principais já especificadas e aprovadas nas Etapas 1 a 8 formam a base funcional do primeiro protótipo. A prioridade é fazê-las funcionar no cenário normal de jogo, permitindo observar o comportamento real do código.
  - A implementação deve manter os estados necessários ao funcionamento das mecânicas principais e permitir iniciar/encerrar normalmente a Postura e suas ações. Os detalhes internos serão definidos na implementação técnica essencial da implementação Bedrock (Fases 2 a 4).
  - Os testes serão realizados assim que cada conjunto coerente estiver implementado. Não é necessário concluir previamente uma especificação extensa de multiplayer, exceções ou compatibilidade.
  - Quando um teste revelar uma falha, comportamento inesperado ou conflito, o caso será documentado, a regra necessária será discutida e aprovada, e o GDD será atualizado antes ou junto da correção correspondente.
  - As decisões já aprovadas nas Etapas 1 a 8 permanecem válidas. Esta redução de escopo não as revoga nem altera suas regras.

### **Fora das aprovações atuais — tratar conforme os testes**
  - Regras detalhadas para morte, desconexão, reconexão, reinício do servidor e mudança de dimensão.
  - Teleportes, spectator mode, montarias, veículos e outros estados especiais.
  - Alterações externas no slot de estilo e interrupções de ações em situações não cobertas pelas regras já aprovadas.
  - Regras adicionais de PvP, equipes, aliados e friendly fire além das decisões já registradas nas Etapas 5 e 7.
  - Compatibilidade com outros mods, conflitos de câmera/controles/combate e casos raros de entidades ou fontes de dano.
  - Comportamentos especiais de sincronização e recuperação de estados que não sejam necessários para executar a base do protótipo.

### **Estado da Etapa 9**
  - **Aprovado:** limitar o planejamento desta etapa à base necessária para implementar e testar as mecânicas principais.
  - **Não aprovadas:** as soluções específicas anteriormente sugeridas para cada caso excepcional ou cenário multiplayer. Nenhuma dessas sugestões deve ser tratada como regra definitiva.
  - **Critério de avanço:** manter apenas as decisões essenciais para o protótipo e prosseguir para a definição técnica mínima da implementação Bedrock (Fases 2 a 4). Os demais casos serão tratados conforme evidências dos testes.

# **4. Arquitetura Técnica — Minecraft Bedrock Edition (Escopo Ativo)**
*O desenvolvimento ativo do FightingCraft é um Add-On para Minecraft Bedrock Edition. A frente Java/Fabric foi descontinuada em 15/12/2026 e permanece somente no histórico. A arquitetura ativa utiliza JavaScript, Script API, Behavior Pack (BP) e Resource Pack (RP).*

## **4.1. Stack e organização dos pacotes**
  - **Linguagem:** JavaScript (ES modules) para os scripts do Add-On. TypeScript poderá ser considerado apenas se houver benefício claro de tipagem/build; não é requisito do MVP.
  - **API principal:** `@minecraft/server`, selecionada na versão estável compatível com a versão Bedrock instalada pelo criador. Não fixar versão de módulo com base em exemplos de outra versão do jogo.
  - **Behavior Pack (BP):** manifests, definições JSON dos itens, componentes personalizados, scripts, receitas e regras de gameplay.
  - **Resource Pack (RP):** texturas, ícones, modelos, animações, partículas, sons, render controllers e demais recursos visuais.
  - **Namespace:** `fg:` para IDs de itens, componentes e recursos próprios.
  - **Versão do Minecraft:** ainda não fixada. Antes de fechar `manifest.json`, perguntar/confirmar a versão exata do Bedrock instalada no dispositivo de teste e escolher a versão estável mais adequada de `@minecraft/server` e os `format_version` correspondentes.
  - **APIs experimentais:** evitar dependência de APIs marcadas como pre-release/experimental no MVP. Caso um recurso experimental seja a única alternativa viável para uma mecânica central, explicar o risco e pedir aprovação antes de adotá-lo.

## **4.2. Estrutura inicial proposta do projeto**
```text
FightingCraft/
├── FG_Addon_BP/
│   ├── manifest.json
│   ├── items/
│   │   ├── warrior_style.json
│   │   ├── exit_stance.json
│   │   ├── switch_target.json
│   │   └── warrior_weapon.json
│   ├── scripts/
│   │   ├── main.js
│   │   ├── core/
│   │   │   ├── player_state.js
│   │   │   ├── session_items.js
│   │   │   └── tick_manager.js
│   │   ├── input/
│   │   │   ├── input_capture.js
│   │   │   ├── input_buffer.js
│   │   │   └── movement_input.js
│   │   ├── combat/
│   │   │   ├── combat_state.js
│   │   │   ├── damage.js
│   │   │   └── movesets.js
│   │   ├── targeting/
│   │   │   └── lock_on.js
│   │   └── camera/
│   │       └── combat_camera.js
│   ├── camera_presets/
│   └── recipes/
└── FG_Addon_RP/
    ├── manifest.json
    ├── textures/
    ├── models/
    ├── animations/
    ├── particles/
    ├── render_controllers/
    ├── sounds/
    └── texts/
```
  - Esta é uma proposta de organização lógica, não uma exigência de criar todos os arquivos imediatamente. A estrutura pode ser ajustada após a pesquisa por exemplos de BP/RP e conforme as necessidades reais da implementação.
  - Cada módulo deve ter responsabilidade clara. Evitar concentrar todos os sistemas em `main.js`; ele deve registrar eventos e inicializar módulos.

## **4.3. Pesquisa e reaproveitamento de código — procedimento obrigatório**
  - Antes de implementar cada mecânica, pesquisar código que já resolva problema semelhante. A pesquisa deve buscar arquivos e snippets concretos, não apenas artigos que descrevam a API.
  - **Ordem recomendada de pesquisa:**
      1. Documentação oficial Microsoft Learn / Creator Documentation da versão estável escolhida.
      2. Repositório oficial `MicrosoftDocs/minecraft-creator` para exemplos da Script API e documentação-fonte.
      3. Repositórios oficiais de amostras, como `Mojang/bedrock-samples` e outros exemplos publicados pela Microsoft/Mojang.
      4. Projetos open-source de Add-Ons Bedrock no GitHub que implementem itens customizados, componentes, input, câmera, combate, projéteis, partículas, receitas ou inventário.
      5. Guias técnicos comunitários (por exemplo, Bedrock Wiki) para descobrir padrões e limitações, sempre verificando a validade na documentação oficial e na versão alvo.
  - **Para cada sistema:** procurar pelo menos uma implementação de referência quando existir; abrir o código real; identificar dependências, versão de API, formato JSON e licença; registrar o que pode ser reutilizado e o que precisará ser reescrito.
  - **Reutilização:** priorizar APIs e padrões oficiais; reaproveitar funções/snippets compatíveis com licença adequada; adaptar nomes, estado, validações e arquitetura para o FightingCraft; escrever código próprio quando o exemplo não puder ser reutilizado ou não se encaixar.
  - **Licenciamento:** registrar a licença do repositório/arquivo. Não copiar código sem licença clara ou sem permissão. Respeitar atribuição, avisos e obrigações de redistribuição. Nunca incorporar fontes proprietárias extraídas do Minecraft.
  - **Registro mínimo da pesquisa:** mecânica; URL; repositório/arquivo e linhas relevantes; versão Bedrock/API; licença; parte aproveitável; mudanças necessárias; resultado de teste no FightingCraft.
  - **Critério de qualidade:** não considerar uma solução reutilizável validada apenas porque compila em outro projeto. Adaptar para o namespace `fg:`, verificar a API atual e testar no Bedrock alvo.

## **4.4. Pesquisa técnica preliminar — APIs Bedrock identificadas**
*Pesquisa inicial em 15/12/2026. As APIs abaixo são pontos de partida documentados, não prova de que todas as mecânicas já estejam implementáveis exatamente como desenhadas. A versão estável do módulo e o comportamento real deverão ser confirmados no dispositivo do criador.*

### **A. Captura de entradas e dispositivos**
  - `Player.inputInfo` expõe informações da entrada do cliente, incluindo `lastInputModeUsed`, `getButtonState()` e `getMovementVector()`.
  - `WorldAfterEvents.playerButtonInput` informa mudanças de estado de botões da enumeração `InputButton`. A documentação atual da enumeração lista `Jump` e `Sneak`; não se deve presumir que ela exponha diretamente todos os botões de ataque.
  - `WorldAfterEvents.playerSwingStart` e `PlayerSwingStartAfterEvent` permitem observar o início de um balanço do braço; é candidato para mapear `A1`, filtrando o item segurado e a origem do balanço quando possível.
  - Componentes personalizados de item (`ItemCustomComponent`) oferecem eventos como `onUse`, `onHitEntity`, `onCompleteUse` e `onMineBlock`; `onUse` é candidato para mapear `A2` no `fg:warrior_weapon`.
  - **`onReleaseUse` e eventos *hold & release* (risco crítico v43):** `world.beforeEvents.itemUse` é um evento pontual (não informa duração nem soltura do botão), e `onReleaseUse` aparece marcado como *pre-release* na documentação consultada. Não deve ser tratado como dependência estável do MVP sem confirmação prática na versão selecionada (`@minecraft/server` `2.12.0` / Bedrock Beta `1.27.0.22`). Como a diretriz v43 substitui `A3` por comandos carregados (`[A2] > ... > ]A2[`), a validação de captura confiável de início e soltura de `A2` (e de eventuais alternativas estáveis, como `itemReleaseUse` ou componentes estáveis disponíveis na versão alvo) é pré-requisito antes de implementar o Input Buffer.
  - **Limitação touch documentada:** `Sneak` em touch pode ser emitido por um tick ou menos e ser liberado imediatamente mesmo se o dedo continuar pressionado. A regra de borda de subida para `D` pode continuar útil, mas qualquer mecânica que dependa de manter `D` pressionado (bem como comandos de carga que envolvam `D`) precisará de teste/adaptação.
  - **Risco central (atualizado v43):** a API não oferece, na enumeração `InputButton` documentada, estado contínuo genérico para `A1` e `A2`. Por isso, `A3` (`A1+A2` simultâneo) foi substituído como diretriz de design por *charge* via `A2`, e golpes com `A1` foram restringidos a contato direto com criaturas para contornar a ausência de disparo de `playerSwingStart:Attack` ao atacar o ar no touch. Permanece pendente validar tecnicamente *hold & release* de `A2` nos dispositivos alvo.

### **B. Movimento e Dash/Corrida**
  - `InputInfo.getMovementVector()` fornece um vetor de movimento do cliente, candidato para reconhecer `F/B/L/R` e toques duplos.
  - O vetor retornado é bidimensional; a conversão para direções relativas à orientação do jogador e ao Lock-on deverá ser implementada e testada.
  - `Entity.applyImpulse()` e `Entity.applyKnockback()` são candidatos para impulsos do Dash e dos golpes. O controle por tick, duração, vetor fixo e cooldown continuam sendo lógica própria do FightingCraft.
  - A integração com sprint nativo deve ser pesquisada separadamente. Não criar multiplicador de velocidade próprio sem nova aprovação, pois a decisão de design anterior prioriza a Corrida vanilla.

### **C. Lock-on e seleção de alvos**
  - `Dimension.getEntities()` com `EntityQueryOptions` permite pesquisar entidades por posição/distância e filtros. O cálculo de cone angular, prioridade, ordenação e seleção cíclica será lógica própria.
  - `Entity.getViewDirection()`, `getHeadLocation()` e `getEntitiesFromViewDirection()` são candidatos para direção de visão, linha de visão e raycast.
  - O estado do alvo prioritário deve ser mantido individualmente por jogador.
  - A elegibilidade, a linha de visão inicial e a manutenção da trava devem ser testadas com criaturas, jogadores e chefes.

### **D. Câmera**
  - `Player.camera.setCamera()` permite definir um preset de câmera; `setDefaultCamera()` e `clear()` permitem retornar ao comportamento normal. Presets podem ser definidos em arquivos JSON de conteúdo.
  - `setCameraWithEase()` aparece marcado como pre-release na documentação consultada. Não depender dele no MVP.
  - A câmera de luta dinâmica — enquadramento de jogador/alvo, ajustes contínuos de distância/altura, suavização e prevenção de clipping — exige prova de conceito. A API fornecer presets e controle não significa que todas as transições e colisões desejadas estejam automaticamente resolvidas.

### **E. Dano, projéteis e knockback**
  - `Entity.applyDamage(amount, options)` aceita causa de dano (`cause`) e entidade causadora (`damagingEntity`) por meio de `EntityApplyDamageOptions`.
  - Para projéteis, `EntityApplyDamageByProjectileOptions` aceita a entidade causadora e o projétil que causou o dano.
  - `Dimension.spawnEntity('minecraft:arrow', location)` e `EntityProjectileComponent.shoot(velocity, options)` são candidatos para criar e disparar uma flecha vanilla. Confirmar dono, colisão, dano, recolhimento e interações defensivas em teste.
  - `Entity.applyKnockback(horizontalForce, verticalStrength)` e `Entity.applyImpulse(vector)` permitem aplicar forças horizontais/verticais; calibrar magnitudes no jogo.
  - `world.beforeEvents.entityHurt` documenta evento pré-dano com `cancel`, `damage`, `damageSource` e entidade atingida em versões compatíveis. Pode ser candidato para bloqueio virtual, sujeito à confirmação de estabilidade, restrições de execução e testes.
  - A API não deve ser presumida como equivalente integral ao pipeline de dano Java. Armadura, escudos, encantamentos, efeitos, invulnerabilidade e atribuição do dano serão testados um a um.

### **F. Inventário e itens temporários**
  - O inventário do jogador pode ser consultado por componentes de inventário e `Container`; métodos como `getItem()`, `setItem()`, `addItem()` e `firstEmptySlot()` são candidatos para gerir os utilitários.
  - Nunca usar `clearAll()` no inventário do jogador. Nunca escrever sobre um slot ocupado sem preservar o conteúdo e sem regra aprovada.
  - Itens de sessão devem ser reconhecidos por seus IDs próprios e, se necessário, por propriedades/dados de sessão. A remoção precisa distinguir os utilitários criados pelo FightingCraft de itens legítimos do jogador.

### **G. Fontes oficiais e referências da pesquisa inicial**
  - [Microsoft Learn — `@minecraft/server` module e versões disponíveis](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/minecraft-server?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `InputInfo`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputinfo?view=minecraft-bedrock-stable)
  - [MicrosoftDocs — `InputButton` (Jump/Sneak e observação sobre touch)](https://github.com/MicrosoftDocs/minecraft-creator/blob/main/creator/ScriptAPI/minecraft/server/InputButton.md)
  - [Microsoft Learn — `WorldAfterEvents`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `PlayerSwingStartAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerswingstartafterevent?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `ItemCustomComponent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemcustomcomponent?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `Camera`](https://learn.microsoft.com/pt-br/minecraft/creator/scriptapi/minecraft/server/camera?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `Entity.applyDamage`, `applyImpulse` e `applyKnockback`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `EntityApplyDamageOptions`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityapplydamageoptions?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `EntityProjectileComponent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityprojectilecomponent?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `EntityHurtBeforeEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityhurtbeforeevent?view=minecraft-bedrock-stable)
  - [Microsoft Learn — `Container`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/container?view=minecraft-bedrock-stable)
  - [Microsoft Learn — Camera System](https://learn.microsoft.com/en-us/minecraft/creator/documents/cameracommandintroduction?view=minecraft-bedrock-stable)
  - [Bedrock Wiki — Item Events (referência comunitária; verificar contra a API estável)](https://wiki.bedrock.dev/items/item-events.html)
  - [Mojang — Bedrock Samples no GitHub](https://github.com/Mojang/bedrock-samples)
  - [Microsoft — Minecraft Creator documentation source no GitHub](https://github.com/MicrosoftDocs/minecraft-creator)

## **4.5. Arquitetura lógica e autoridade de execução**
  - O estado de combate, a validação dos golpes, dano, knockback e criação de projéteis devem ser executados no lado com autoridade sobre o mundo, evitando confiar apenas em efeitos visuais locais.
  - A captura de entrada e a câmera podem exigir APIs/contexto de cliente; a divisão entre cliente e servidor, bem como os meios de comunicação disponíveis na versão escolhida, será confirmada antes de implementar multiplayer.
  - Cada jogador possui estado independente: postura, estilo ativo, buffer de comandos, dash, Lock-on, alvo, fase do golpe e itens temporários da sessão.
  - Não projetar antecipadamente uma arquitetura multiplayer complexa. Construir o mínimo correto para que o estado do mundo e o dano não dependam exclusivamente de dados manipuláveis do cliente.

## **4.6. Fluxo Lógico do Motor de Comandos e Mobilidade — Bedrock**
```text
[ Tick / Eventos da Script API ]
             │
             ▼
[ Postura ativa? ] ──(Não)──► [ Sistemas de combate inativos ]
             │ (Sim)
             ├──► [ Ler vetor de movimento ]
             │        └──► [ Toque duplo Dir > Dir? ] ──(Sim)──► [ Dash ]
             │                                              └──► [ Solicitar Corrida vanilla ]
             ▼
[ Ler eventos D/J e eventos de balanço/uso A1/A2 ]
             │
             ▼
[ Registrar entradas no Input Buffer por jogador ]
             │
             ▼
[ Expirar entradas fora das janelas ]
             │
             ▼
[ Reconhecer N+A1, Bloqueio (D mantido + A2) ou estrutura especial em revisão ]
             │
             ├──(Inválido)──► [ Aguardar próxima entrada ]
             │
             ▼
[ Executar fase Startup / Active / Recovery ]
             │
             ▼
[ Aplicar dano / projétil / impulso no lado autoritativo ]

[ fg:exit_stance usado ] ──► [ Encerrar Lock-on + limpar buffer + restaurar câmera ]
                              [ Remover somente utilitários da sessão ]
                              [ Dash já iniciado termina se a física/API permitir ]
```

## **4.7. Estado de maturidade técnica**
  - **Confirmado por documentação consultada:** leitura de vetor de movimento; leitura/eventos de Jump/Sneak; evento de início de balanço do braço; eventos de uso de item; controle de câmera por preset; busca/raycast de entidades; aplicação de dano, impulso e knockback; criação e disparo de projéteis; manipulação de contêiner/inventário.
  - **Confirmado pelo criador no jogo (Bedrock Beta 1.27.0.22, Android):** captura de diagnóstico D/J/A1/A2 nos cenários testados; leitura e exibição do vetor bruto; classificação em oito direções e neutro; proteção de blocos com `fg:warrior_weapon` durante a Postura; preservação da mineração com outras ferramentas; manutenção das funcionalidades de Postura e itens temporários.
  - **Testado pelo criador — PoC 0.2.7:** o diagnóstico global foi executado no Minecraft e o criador relatou seu funcionamento geral. A inspeção do código explicou os pares D>D fora da janela, pois a revisão ainda usava 12 ticks como limite de relatório.
  - **Testado pelo criador — PoC 0.2.8:** o criador relatou que todos os testes funcionaram perfeitamente. O reconhecedor `D>D` com janela inclusiva de 6 ticks, expiração a partir de 7, soltura obrigatória e fontes independentes passou pela validação em jogo no ambiente utilizado. Não se presume, sem logs específicos, que todas as fontes são equivalentes ou que uma delas já foi escolhida como fonte canônica.
  - **Ainda não confirmado no jogo — PoC 0.2.9:** reconhecimento dos prefixos temporais D/J em jogo; comparação dos canais de Jump; comportamento de `d_held_at_j`; manutenção e ausência de falsos positivos nos diferentes dispositivos; integração temporal de sinais A1/A2. Também permanecem pendentes a captura de A1 no ar em touch (na PoC 0.2.6, `playerSwingStart:Attack` não disparou), uso de `D` mantido para o Bloqueio em touch, captura confiável de *hold & release* de A2 com itens compatíveis, mapeamento geral nos três dispositivos, equivalência de defesa/dano vanilla, controle completo de ações gerais, câmera dinâmica, controle de sprint, multiplayer e fluxo/licenciamento de animações personalizadas (Seção 4.9).
  - **PoC 0.3.0 — preparada e validada offline, teste no Minecraft pendente:** foram adicionados cinco itens para ativação direta das habilidades de teste do Warrior Style. Corte Rápido, Disparo de Flecha, Corte Ascendente e Avanço Cortante executam efeitos de teste sem passar pelo Input Buffer. O item de Bloqueio verifica somente a combinação de `player.isSneaking` com o ciclo de uso carregável de `fg:test_guard`; não impede dano recebido. Os efeitos, alvos, alcance, dano de referência, impulso e eventos precisam ser confirmados no jogo. Não considerar o moveset integrado nem a Fase 4 concluída.
  - **Regra:** documentação de API comprova a existência do ponto de extensão, não comprova que a mecânica final está pronta. Registrar cada sistema como “documentado”, “implementado”, “carregado” e “testado” separadamente.


## **4.8. Provas de Conceito de Captura e Input Buffer — Fase 3**

- **Objetivo:** verificar se os eventos disponíveis na Script API fornecem sinais suficientes para registrar `A1`, `A2` e a combinação candidata `A3`, antes de implementar o Input Buffer.
- **`A1` — `playerSwingStart`:** `world.afterEvents.playerSwingStart` entrega o evento de início do balanço e `EntitySwingSource` classifica a origem. `EntitySwingSource.Attack` é o sinal candidato para `A1`; origens como `Mine`, `Build`, `Interact` e `UseItem` devem ser observadas separadamente e não convertidas automaticamente em `A1`.
- **`A1` — acerto confirmado:** `world.afterEvents.entityHitEntity` confirma que houve ataque corpo a corpo que atingiu uma entidade. É um evento de confirmação de contato, não um substituto para a entrada de ataque no ar.
- **`A1` — mineração:** o evento existente `world.beforeEvents.playerBreakBlock` continua reconhecendo a tentativa de quebra com a arma da sessão e cancelando a destruição; seu disparo ocorre quando a quebra está prestes a ocorrer, não no primeiro toque.
- **`A2` — `itemUse`:** `world.beforeEvents.itemUse` continua sendo o sinal usado para registrar A2 com `fg:warrior_weapon` da sessão ativa. A chamada acontece em callback de execução restrita; mensagens diagnósticas adicionais são agendadas com `system.run`.
- **Limitação da API para estados de botão:** a enumeração oficial `InputButton` documenta `Jump` e `Sneak`; não documenta botões genéricos `Attack` e `Use` nem estados contínuos destes dois botões em `InputInfo.getButtonState()`. A API também disponibiliza `WorldAfterEvents.playerButtonInput` / `PlayerButtonInputAfterEvent`, que notifica mudanças de estado para os valores de `InputButton`; como `Attack` e `Use` não fazem parte da enumeração documentada, esse evento não fornece, por si só, uma captura genérica desses dois controles. A leitura dos eventos disponíveis permite guardar ticks, mas não consultar diretamente por quanto tempo Attack/Use permaneceram pressionados.
- **`A3` candidato:** a prova de conceito compara o tick do evento `playerSwingStart:Attack` com o tick de `itemUse`. Diferença de até 1 tick gera somente o marcador `A3? candidato`. A correlação do código exige que a fonte de A1 seja exatamente `playerSwingStart:Attack`; um A1 registrado por `playerBreakBlock` não participa desse candidato. No teste relatado pelo criador, A1 e A2 foram observados em tempo próximo, mas isso não confirma a sobreposição física exigida. A PoC não possui código para disparar um A3 real; portanto, não existe uma execução de golpe A3 a ser confirmada nesta revisão. Para confirmar que o código gerou o candidato, a mensagem completa `A3? candidato: ... delta=0/1` deve aparecer no chat.
- **PoC global 0.2.7 — resultado do teste e análise do intervalo D>D:** o criador testou a revisão e relatou que o diagnóstico funcionou. A observação de `D>D` com intervalo aparentemente longo foi explicada pelo código: `DOUBLE_SNEAK_REPORT_WINDOW_TICKS` estava configurado para 12 ticks (600 ms); `INPUT_BUFFER_REFERENCE_WINDOW_TICKS` de 6 ticks apenas preenchia `janela_ref_6t=SIM/NAO`, sem rejeitar o par acima de 6. Portanto, a PoC 0.2.7 não validava a janela sequencial de 6 ticks nem implementava o Input Buffer.
- **PoC 0.2.8 — primeiro reconhecedor temporal diagnóstico, testado:** as três fontes de D (`playerButtonInput`, `inputInfoPoll` e `entityIsSneaking`) continuam independentes. Cada fonte mantém seu próprio candidato `D>D`: a primeira borda de subida inicia o candidato; é necessária uma soltura observada; a segunda borda de subida em até 6 ticks (limite inclusivo) produz `IB D>D MATCH`; após 6 ticks, o candidato produz `IB D>D EXPIRED` e é descartado. O criador testou a revisão no Minecraft e relatou que tudo funcionou perfeitamente. O reconhecedor não combina fontes diferentes e não executa Dash, Bloqueio, Charge, dano ou golpes.
- **PoC 0.2.9 — expansão diagnóstica do Input Buffer:** conserva `D>D` e acrescenta bordas de Jump por `playerButtonInput` e polling de `InputInfo`, mantendo os canais separados. Reconhece os seis prefixos temporais D/J derivados das estruturas históricas (`D>D`, `D>J`, `D>D>J`, `J>D`, `J>J`, `D>J>D`) com janela inclusiva de até 6 ticks entre etapas consecutivas; `D>D` mantém seus traces específicos. Quando `D>J` é observado, registra se D ainda aparece pressionado no instante de J. Mantém histórico por jogador dos sinais A1 (swing e contato separados) e A2 (uso pontual e ciclo de carga separados). Nenhum prefixo é um golpe completo nem executa ação. O pacote 0.2.9 passou por validações estáticas e testes automatizados locais; o teste no Minecraft aguarda o criador.
- **Touch — resultado observado:** o criador confirmou que, ao atacar o ar com controles touch, a captura independente esperada de A1 não ocorre. O comportamento é compatível com o relato comunitário MCPE-241336, originalmente registrado para 26.40 / Script API 2.8.0. O teste atual transforma esse relato em evidência prática para o ambiente usado pelo criador, mas não deve ser generalizado para todas as versões ou dispositivos. Os demais cenários do checklist foram relatados como funcionais.
- **Referências oficiais:** Microsoft Learn — [`PlayerSwingStartAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerswingstartafterevent?view=minecraft-bedrock-stable), [`EntitySwingSource`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityswingsource?view=minecraft-bedrock-stable), [`PlayerSwingStartAfterEventSignal`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerswingstartaftereventsignal?view=minecraft-bedrock-stable), [`InputButton`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputbutton?view=minecraft-bedrock-stable), [`InputInfo`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputinfo?view=minecraft-bedrock-stable), [`PlayerButtonInputAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerbuttoninputafterevent?view=minecraft-bedrock-stable), [`WorldAfterEvents`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable), [`ItemUseBeforeEventSignal`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemusebeforeeventsignal?view=minecraft-bedrock-stable), [`ItemUseBeforeEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemusebeforeevent?view=minecraft-bedrock-stable), [`ItemStartUseAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemstartuseafterevent?view=minecraft-bedrock-stable), [`ItemReleaseUseAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemreleaseuseafterevent?view=minecraft-bedrock-stable) e [`EntityHitEntityAfterEvent`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityhitentityafterevent?view=minecraft-bedrock-stable).
- **Referência comunitária:** [MCPE-241336 — relato de problema de `playerSwingStart` em touch](https://mojira-viewer.jacobsjo.eu/browse/MCPE-241336). O registro está marcado como não confirmado e deve ser tratado como indício para teste, não como comportamento universal.
- **Estado da prova de conceito:** pacote `0.2.6` preparado sobre a build funcional `0.2.5` e testado em jogo pelo criador. Os demais cenários do checklist foram relatados como funcionais; a exceção observada é a ausência da captura A1 ao atacar o ar com touch. A1/A2 foram observados em ticks próximos, mas A3 permanece sem validação de sobreposição física e não é executado pela PoC. O modelo exato do dispositivo e a build do jogo usados neste teste não foram reiterados no relato e devem ser registrados antes de comparações entre versões.
- **Desdobramento de design (v43):** em função da ausência de `playerSwingStart:Attack` ao atacar o ar com controles touch e da impossibilidade de confirmar sobreposição física `A1+A2` pelos eventos documentados, o projeto passou a adotar como diretrizes (1) substituir `A3` por comandos *charge* (*hold & release*) via `A2` (`[A2] > ... > ]A2[`, novo operador de soltura `] [`), e (2) restringir golpes com `A1` a curta distância/contato direto, mantendo `A2` sem restrição de alcance. O Input Buffer ainda não foi implementado.


## **4.9. Notas de Pesquisa Técnica — Animações Personalizadas do Jogador *(Investigação Futura — v43)***
*Registro exploratório baseado em pesquisa realizada em 17/12/2026. Os itens desta subseção **não são dependências aprovadas, nem decisões definitivas de arquitetura ou assets** (Regras 1, 4 e 5). Servem apenas como ponto de partida para investigação futura quando o projeto chegar à etapa visual/de movesets.*

- **Fluxo mais simples mapeado:** criar ou editar animações no **Blockbench** e dispará-las via `player.playAnimation()` pela Script API, evitando alterar diretamente o `player.entity.json` (comparado às alternativas mais invasivas/complexas `animation_controllers` e `attachables`). A compatibilidade exata e o comportamento em terceira pessoa/multiplayer deverão ser confirmados na versão Bedrock alvo antes de adotar.
- **Reutilização de animações de terceiros:** exige conferência individual de licença permissiva (ex.: `CC0` / `CC-BY`), restrições de redistribuição e compatibilidade de ossos/rig com a geometria do jogador Bedrock.
- **Pacotes, bibliotecas e ferramentas abertas mapeadas para estudo futuro:**
    - **Wheel of Creation: Combat Update** — referência para estudo de arquitetura de Add-On de combate e animações.
    - **KinemIQ** — biblioteca/recurso de movimentos para estudo e avaliação de licença/compatibilidade.
    - **ACCAD** — repositório aberto de dados de captura de movimento.
    - **Quaternius** — pacote/biblioteca de assets e animações abertas (verificar licença específica de cada pacote).
    - **KayKit** — referência de estrutura de rig e assets.
    - **MCMV** — ferramenta/script conversor para transformar arquivos `.bvh` em formatos compatíveis com Minecraft.
- **Requisito antes de uso (Regra 4):** inspecionar os arquivos reais e URLs oficiais, registrar versão, licença exata e termos de atribuição/redistribuição de cada fonte, e submeter qualquer incorporação à aprovação explícita do criador.


## **4.10. PoC 0.2.7 — Captura Global de Inputs e Diagnóstico D>D (18/12/2026)**

- **Objetivo:** separar o diagnóstico de entradas do comportamento de um item específico ou da Postura de Combate, permitindo comparar o que a Script API recebe com o comportamento de outros Add-Ons.
- **Independência da Postura/item:** o diagnóstico de `D`, `D>D`, `playerSwingStart` e eventos de uso/carga roda para qualquer jogador, mesmo fora da Postura e segurando itens de terceiros. A lógica de ativação/saída do FightingCraft é preservada. O Add-On não cancela o uso de itens externos.
- **Três leituras de D:** (1) transições de `WorldAfterEvents.playerButtonInput` para `InputButton.Sneak`; (2) polling de `Player.inputInfo.getButtonState(InputButton.Sneak)`; (3) estado da entidade `player.isSneaking`. As fontes são registradas separadamente, sem assumir equivalência entre botão físico e estado de agachamento do jogo.
- **Diagnóstico D>D:** após uma soltura observada, duas bordas de pressão da mesma fonte são reportadas com a diferença em ticks. A janela de 6 ticks aparece apenas como referência comparativa da especificação anterior; a PoC não executa um comando nem decide o intervalo definitivo para o jogo.
- **A1:** `playerSwingStart` passa a ser registrado para qualquer item selecionado e fora da Postura. `EntitySwingSource.Attack` é marcado como `A1?`; `entityHitEntity` continua sendo somente confirmação de contato.
- **A2:** `world.beforeEvents.itemUse` e `world.afterEvents.itemUse` são observados globalmente. Para itens carregáveis, a PoC registra também `itemStartUse`, `itemReleaseUse`, `itemStopUse` e `itemCompleteUse`. Para uso/colocação em blocos, registra `itemStartUseOn` e `itemStopUseOn` quando esses eventos forem emitidos.
- **Limite da captura A2:** esses eventos não representam um botão direito bruto universal. `itemStartUse`/`itemReleaseUse` dizem respeito ao ciclo de carga de itens carregáveis; eventos `UseOn` dependem de interação com bloco; `itemUse` é um evento de uso do item. Um item de Add-On pode não produzir todos esses sinais. A ausência de evento não prova que o botão físico não foi pressionado.
- **Interferência em outros Add-Ons:** a PoC apenas observa eventos de terceiros; não cancela nem altera seus usos. O cancelamento permanece limitado aos quatro itens próprios FG, conforme a lógica existente de Postura.
- **Estado:** pacote-fonte `FightingCraft_Phase3_PoC_InputCapture_Source_v0.2.7.zip` e instalador `FightingCraft_Phase3_PoC_InputCapture_0.2.7.mcaddon` foram gerados, validados offline e posteriormente testados pelo criador no Minecraft. O resultado geral foi relatado como funcional; a janela D>D de 12 ticks foi identificada como diagnóstico amplo, não como limite da sequência.

**Referências oficiais da API:** `InputButton` (inclui a limitação de Sneak no touch), `InputInfo`, `Entity.isSneaking`, `WorldAfterEvents`, `ItemStartUseAfterEvent` e `ItemReleaseUseAfterEvent`:
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputbutton?view=minecraft-bedrock-stable
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputinfo?view=minecraft-bedrock-stable
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemstartuseafterevent?view=minecraft-bedrock-stable
- https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemreleaseuseafterevent?view=minecraft-bedrock-stable


## **4.11. PoC 0.2.8 — Primeiro Reconhecedor Temporal D>D (18/12/2026)**

- **Objetivo:** iniciar a implementação incremental do Input Buffer sem executar habilidades, usando `D>D` como primeiro padrão diagnóstico.
- **Origem:** revisão da PoC 0.2.7 após o criador observar reconhecimento de `D>D` com intervalo maior que a referência anterior de 6 ticks. A análise do código identificou uma janela interna de relatório de 12 ticks; a referência de 6 ticks não era aplicada como rejeição.
- **Janela aplicada:** a PoC 0.2.8 usa `INPUT_BUFFER_SEQUENCE_WINDOW_TICKS = 6`. A diferença entre as bordas de subida da primeira e da segunda pressão é inclusiva: até 6 ticks gera `IB D>D MATCH`; idade superior a 6 ticks gera `IB D>D EXPIRED` e limpa o candidato.
- **Soltura obrigatória:** cada fonte exige uma transição de soltura observada entre as duas pressões. Uma pressão mantida não gera uma segunda entrada por si só.
- **Isolamento por fonte:** `playerButtonInput`, `inputInfoPoll` e `entityIsSneaking` mantêm candidatos independentes. O reconhecedor não combina a pressão de uma fonte com a soltura de outra. Isso permite comparar os sinais, mas não escolhe ainda uma fonte canônica para o futuro motor.
- **Comportamento após expiração:** quando o primeiro candidato expira, a próxima pressão pode iniciar uma nova tentativa; ela não completa o par anterior.
- **Limites:** esta revisão reconhece somente `D>D` em modo diagnóstico. Não implementa o buffer geral de `D`, `J`, `A1`, `A2` e Charge; não reconhece as seis estruturas finais; não executa Dash, Bloqueio, dano ou golpes; e não valida sozinha se o toque físico foi intencional, sobretudo quando a API emite pulsos de `Sneak` no touch.
- **Validação estática:** JavaScript passou por verificação sintática; os manifestos/JSONs foram analisados; os pacotes `.mcaddon` e ZIP-fonte passaram por teste de integridade. Essas verificações não substituem o teste dentro do Minecraft.
- **Próximo teste:** confirmar `MATCH` em 6 ticks, `EXPIRED` a partir de 7, soltura obrigatória, novo início após expiração e comparar o resultado de cada fonte com o Add-On externo de agachamento duplo.
- **Estado:** preparada e validada offline; aguardando teste no Minecraft pelo criador.


## **4.12. PoC 0.2.9 — Prefixos Temporais D/J e Trilha A1/A2**

- **Objetivo:** ampliar o reconhecedor temporal isolado `D>D` para os prefixos de postura D/J derivados das seis estruturas históricas, mantendo os canais de captura separados e sem executar golpes.
- **Entradas D:** três fontes independentes — `playerButtonInput`, polling de `InputInfo` e `player.isSneaking`. O reconhecedor temporal não mistura eventos entre fontes.
- **Entradas J:** duas fontes independentes — `playerButtonInput` e polling de `InputInfo`.
- **Prefixos registrados:** `D>D`, `D>J`, `D>D>J`, `J>D`, `J>J` e `D>J>D`. Cada etapa começa em tick posterior e deve ocorrer em até 6 ticks da etapa anterior; 7 ticks ou mais não formam o prefixo. O diagnóstico seleciona o prefixo mais longo quando há correspondências por sufixo.
- **Diagnóstico contextual:** em `D>J`, o trace informa se D ainda estava indicado como pressionado no tick de J (`d_held_at_j`). Esse dado é observacional e não aprova nem substitui a regra de soltura do comando final.
- **Sinais A1/A2:** o histórico separa `playerSwingStart:Attack` de `entityHitEntity` (contato), e `itemUse` pontual dos eventos de início/soltura/interrupção/conclusão de itens carregáveis. Esses eventos não equivalem a leitura contínua do botão físico.
- **Estado:** a 0.2.9 foi verificada por testes automatizados locais, mas ainda aguarda teste no Minecraft. Está incluída como base diagnóstica na 0.3.0; seu reconhecimento precisa ser validado em jogo juntamente com a revisão mais recente.

## **4.13. PoC 0.3.0 — Itens de Teste Isolado do Warrior Style**

- **Objetivo:** permitir testar a execução básica dos cinco papéis do moveset do `fg:warrior_style` sem depender de Motion Inputs, Input Buffer, A3 ou comandos Charge. Esta PoC é um equipamento de teste temporário para desenvolvimento, não uma versão final do combate.
- **Arquitetura:** os itens `fg:test_*` ativam diretamente funções de teste por `world.beforeEvents.itemUse`; somente os quatro itens de habilidade têm o evento de uso cancelado e a ação agendada fora do callback restrito. O item `fg:test_guard` permanece carregável e utiliza os eventos de ciclo de uso para observar A2, combinado com `player.isSneaking` lido no polling global.
- **`fg:test_quick_slash` — Corte Rápido:** consulta uma entidade viva na mira até 3 blocos e solicita 4 pontos de dano de teste. Se não houver alvo, não aplica dano.
- **`fg:test_guard` — Bloqueio:** observa `D` agachado + A2 mantido. O estado de guarda de teste fica ativo somente enquanto os dois sinais estão ativos e termina quando qualquer um é liberado. **Esta PoC não cancela dano nem aplica redução defensiva**, pois seu objetivo imediato é validar a entrada. A justificativa técnica anterior de que `EntityHurtBeforeEvent` estaria disponível somente na documentação experimental precisa ser revisada: a documentação estável atual da Microsoft lista `world.beforeEvents.entityHurt` e a propriedade `cancel` em `EntityHurtBeforeEvent`. A compatibilidade com a versão exata `@minecraft/server` 2.12.0 e com o Bedrock usado no projeto ainda precisa ser comprovada por uma PoC mínima.
- **`fg:test_arrow_shot` — Disparo de Flecha:** cria `minecraft:arrow`, define o jogador como proprietário e dispara na direção da mira com vetor de velocidade de teste 3.0. O dano é o comportamento efetivo do projétil vanilla e deverá ser medido em jogo; o valor de referência de 6 pontos não é forçado pela PoC.
- **`fg:test_rising_slash` — Corte Ascendente:** consulta alvo na mira até 3 blocos, solicita 5,5 pontos de dano de referência, aplica impulso vertical ao alvo e leve elevação ao jogador. O sweep secundário ainda não está implementado.
- **`fg:test_dash_slash` — Avanço Cortante:** aplica impulso horizontal de teste ao jogador; se houver alvo na mira até 3 blocos, solicita 5 pontos de dano e aplica knockback. O sweep secundário ainda não está implementado.
- **Escopo excluído:** não há associação com Motion Inputs, Startup/Active/Recovery, cooldown, cancelamentos, hitboxes em área, sweeps secundários, balanceamento, bloqueio real de dano, câmera, Lock-on ou progressão. Os valores constantes são apenas referências de teste para o tier Madeira, não uma decisão de balanceamento nova.
- **Preservação:** itens são obtidos por Inventário Criativo ou `/give`; não substituem os três utilitários de sessão. A PoC não deve mover, remover ou consumir itens normais do jogador. Os quatro itens de habilidade cancelam somente o próprio uso de teste; o item de guarda não tem seu ciclo de uso cancelado.
- **Base técnica:** `Entity.getEntitiesFromViewDirection()` para localizar alvos na linha de visão; `Entity.applyDamage()` e `Entity.applyImpulse()` para aplicar efeitos de teste; `minecraft:projectile` para criar/disparar a flecha; `WorldAfterEvents.itemStartUse`, `itemReleaseUse`, `itemStopUse` e `itemCompleteUse` para observar itens carregáveis. Referências: [Microsoft Learn — Entity](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable), [WorldAfterEvents](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable), [EntityProjectileComponent](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityprojectilecomponent?view=minecraft-bedrock-stable).
- **Estado da revisão:** PoC 0.3.0 preparada com verificações estáticas, validação dos JSONs/manifests/atlas e testes automatizados locais. Em 19/12/2026, o criador informou ter executado os testes em jogo e relatou resultado geral satisfatório, sem falhas funcionais específicas nas quatro ações ofensivas. A guarda mostrou o comportamento diagnóstico esperado, sem cancelar dano, conforme o escopo. A regressão do diagnóstico D/J/A1/A2 também foi executada sem falhas relatadas; logs detalhados e medições numéricas não foram anexados. A PoC 0.3.0 passa a constar como testada em jogo, mas não como implementação completa do moveset.

## **4.14. Relatório de validação prática — PoC 0.3.0 (19/12/2026)**

- **Resultado geral informado pelo criador:** todos os testes descritos para a revisão foram executados em jogo. O resultado geral parece funcional, sem falhas específicas relatadas nas quatro ações ofensivas. A versão/compilação exata do Minecraft e os logs detalhados não foram informados nesta atualização; portanto, não registrar números de desempenho nem compatibilidade adicional não medida.
- **Corte Rápido:** sem falha específica relatada durante o teste. O item continua sendo um acionador direto de dano de referência, não reproduz a cadência real da espada.
- **Disparo de Flecha:** sem falha específica relatada durante o teste. O item cria e dispara uma flecha vanilla; dano e trajetória precisam continuar sendo medidos na implementação integrada.
- **Corte Ascendente:** sem falha funcional específica relatada. O criador considerou pequena a altura do golpe. O código da PoC aplica os impulsos de referência de `0.4` no alvo e `0.25` no jogador; esses valores ainda não são uma calibração final.
- **Avanço Cortante:** sem falha funcional específica relatada. O criador considerou curto o deslocamento. O código da PoC aplica uma única vez um impulso horizontal de referência `0.9`; isso não garante o deslocamento de 2 blocos previsto para a habilidade integrada.
- **Bloqueio:** o criador observou que não bloqueia dano. Esse comportamento é intencional nesta revisão: `fg:test_guard` apenas diagnostica `D + A2` e não cancela dano nem reduz dano recebido.
- **Startup/Active/Recovery:** o criador percebeu que os golpes parecem instantâneos. Isso é esperado, pois os itens da PoC chamam diretamente funções de teste e não acionam fases, temporizadores, cooldowns ou estados de recuperação. A implementação dessas fases permanece pendente.
- **Animações:** o criador sentiu falta, em especial, da animação de levantar/manter o escudo durante o Bloqueio e da animação visual de puxar o arco durante a preparação do Disparo de Flecha. Esse registro é feedback visual para etapa posterior, não requisito implementado nesta PoC.
- **Limite do relatório:** os comentários sobre alcance, altura, ritmo e apresentação visual são observações de teste. Não alteram por si só os parâmetros aprovados do GDD. Valores só devem ser modificados depois de uma implementação representativa, medição e aprovação do criador.

## **4.15. Revisão técnica — modificação prévia do dano para o Bloqueio virtual**

- **Decisão do criador (19/12/2026):** o Bloqueio não deve cancelar completamente o dano, pois isso foi considerado forte demais. A direção aprovada para a implementação é reduzir o dano recebido enquanto a guarda estiver ativa (`D + A2`).
- **Pesquisa técnica:** `world.beforeEvents.entityHurt` está documentado em `WorldBeforeEvents` da Script API estável. `EntityHurtBeforeEvent.damage` é um campo gravável (`damage: number`), separado de `cancel: boolean`. Portanto, a implementação pode modificar o valor numérico antes da aplicação sem cancelar o evento.
- **Compatibilidade da dependência:** a referência tipada da versão `@minecraft/server` **2.12.0** inclui `WorldBeforeEvents.entityHurt` e `EntityHurtBeforeEvent.damage` como propriedade gravável. A dependência já declarada pelo Add-On permanece em 2.12.0; não foi necessário introduzir módulo experimental.
- **Fontes consultadas:**
  - Microsoft Learn — `WorldBeforeEvents` (documentação estável): https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldbeforeevents?view=minecraft-bedrock-stable
  - Microsoft Learn — `EntityHurtBeforeEvent` (documentação estável): https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityhurtbeforeevent?view=minecraft-bedrock-stable
  - Referência tipada de `@minecraft/server` 2.12.0: https://jaylydev.github.io/scriptapi-docs/latest/classes/_minecraft_server.EntityHurtBeforeEvent.html e https://jaylydev.github.io/scriptapi-docs/latest/classes/_minecraft_server.WorldBeforeEvents.html. A página declara o módulo 2.12.0; serve como verificação complementar de tipos, não substitui a documentação oficial da Microsoft.
- **Regra de implementação:** a PoC altera somente `event.damage`, sem definir `event.cancel = true`, sem curar o jogador depois e sem modificar outras entidades. A callback do evento não chama APIs de gameplay; apenas lê o alvo/estado e atribui o novo valor ao evento.
- **Parâmetro de teste:** 50% de redução (o jogador recebe 50% do valor de dano do evento) foi escolhido como valor provisório para tornar a diferença observável. O percentual fica centralizado em `GUARD_DAMAGE_REDUCTION_PERCENT` e não constitui balanceamento definitivo aprovado.
- **Escopo na revisão v49:** enquanto o estado de guarda do jogador estiver ativo, o teste reduz qualquer fonte que gere `entityHurt`, sem filtrar direção nem categoria. A decisão v52 mantém essa abrangência como regra atual, não apenas como teste preliminar.

## **4.16. Próximas etapas após a prova de redução**

1. **Validar a PoC 0.3.4 no Minecraft:** medir o deslocamento do Avanço Cortante nos quatro ticks Active e conferir colisões.
2. **Validar o sweep horizontal:** testar alvo principal e alvos secundários, incluindo a regra de um acerto por entidade.
3. **Validar o sweep vertical:** testar Corte Ascendente com alvos em alturas variadas, alcance frontal e largura.
4. **Confirmar a regra da guarda:** ataques de machado não cancelam nem desativam o Bloqueio; todos os tipos de dano continuam sujeitos à redução geral enquanto `D + A2` estiverem ativos.
5. **Animações posteriores:** pesquisar a animação do escudo durante a guarda e uma preparação visual curta do arco, sem introduzir carga mecânica ao Disparo de Flecha.

**Fora do escopo destes incrementos:** remapeamento definitivo dos Motion Inputs, integração do moveset ao Input Buffer final, Lock-on/câmera, progressão e implementação dos demais estilos.

## **4.17. PoC 0.3.1 — Redução Provisória de Dano na Guarda**

- **Objetivo:** avançar do diagnóstico de entrada da 0.3.0 para uma primeira comprovação funcional de redução de dano na guarda virtual do Warrior Style.
- **Condição:** o jogador precisa estar com `D` (agachar) e `A2` (item `fg:test_guard` em uso) simultaneamente ativos, conforme o estado individual mantido por `combat_test.js`.
- **Implementação:** `world.beforeEvents.entityHurt` identifica se a entidade que receberá dano é um jogador e consulta o estado da guarda associado ao ID desse jogador. Quando ativo, atribui a `event.damage` o resultado de `calculateGuardDamage(event.damage)`. Não cancela o evento.
- **Parâmetro:** `GUARD_DAMAGE_REDUCTION_PERCENT = 50`; o jogador recebe metade do dano numérico original do evento. Valor somente de teste, sujeito à calibração e aprovação posterior.
- **Abrangência da PoC:** qualquer fonte que produza o evento enquanto a guarda estiver ativa. Não há ainda teste de direção frontal, lista de causas elegíveis, redução de knockback ou supressão de efeitos adicionais. Entidades que não sejam o jogador defensor não são alteradas.
- **Preservação da entrada:** `fg:test_guard` continua carregável; os eventos `itemStartUse`, `itemReleaseUse`, `itemStopUse` e `itemCompleteUse` mantêm o acompanhamento de A2. O polling de `player.isSneaking` continua fornecendo D. A guarda termina quando qualquer um dos dois estados deixa de estar ativo.
- **Validação offline:** `node --check` passou nos scripts alterados; 14 testes automatizados locais passaram, incluindo a condição D+A2 e a redução matemática; manifests JSON e arquivos de pacote foram verificados.
- **Validação em jogo:** realizada pelo criador e registrada na subseção 4.18; a condição `D + A2` e a redução qualitativa foram confirmadas, mas o percentual exato não foi medido.
- **Estado:** PoC 0.3.1 validada qualitativamente em jogo. Não representa ainda a defesa final do Warrior Style nem a integração dos golpes às fases de combate/Input Buffer.


## **4.18. Validação em jogo — ativação e redução de dano na PoC 0.3.1**

- **Resultado relatado pelo criador:** no Minecraft, a defesa somente entra em estado ativo quando `D` (agachar) e `A2` (manter `fg:test_guard` em uso) estão simultaneamente ativos.
- **Resultado adicional relatado:** o dano recebido efetivamente diminui enquanto a defesa está ativa.
- **Conclusão:** a condição de entrada `D + A2` foi confirmada em jogo, assim como a eficácia qualitativa da redução de dano implementada na 0.3.1.
- **Limite da medição:** o criador não informou uma comparação numérica da perda de vida. Portanto, o teste confirma que o dano diminui, mas não comprova que o percentual percebido seja precisamente 50%. O percentual continua sendo apenas o parâmetro configurado no código da PoC.
- **Escopo da confirmação:** a 0.3.1 ainda aplicava a redução a qualquer causa de dano recebida enquanto a guarda estava ativa, sem verificar direção ou elegibilidade da fonte.
- **Estado:** condição `D + A2` validada; redução qualitativa validada. O percentual exato ainda não foi medido. A filtragem de direção/categorias mencionada em propostas anteriores deixou de ser requisito pela decisão v52.

## **4.19. PoC 0.3.2 — abordagem de filtragem substituída antes do teste em jogo**

- **Registro histórico:** a versão 0.3.2 foi preparada com uma whitelist inicial de causas de dano e proteção no hemisfério frontal horizontal, inspirada no comportamento do escudo vanilla.
- **Decisão posterior do criador (v52):** a guarda deve continuar reduzindo qualquer tipo de dano recebido enquanto `D + A2` estiverem ativos. A redução não deve depender da causa, da existência de uma entidade causadora ou da direção de chegada.
- **Estado da versão:** a 0.3.2 não foi validada em Minecraft e não deve ser usada como pacote de teste vigente. Sua abordagem foi substituída pela implementação 0.3.3.

## **4.20. PoC 0.3.3 — redução ampla de dano e controlador de fases**

- **Base:** PoC 0.3.1, que o criador já testou em Minecraft quanto à combinação `D + A2` e à redução qualitativa do dano. A 0.3.2 foi empacotada, mas sua filtragem de causa/direção foi abandonada antes de teste em jogo.
- **Bloqueio:** enquanto o jogador estiver com `D` agachado e `A2` mantendo `fg:test_guard`, a rotina ajusta `event.damage` para o valor calculado pela redução provisória de 50%. Não consulta `damageSource.cause`, atacante, projétil, posição ou direção. Assim, a intenção desta versão é cobrir qualquer causa de dano recebida pelo jogador em guarda, inclusive fontes ambientais, mágicas e ataques vindos de qualquer direção. O evento não é cancelado.
- **Escopo individual:** somente o jogador que possui a guarda ativa recebe a alteração; outras entidades e jogadores não são modificados por esta rotina.
- **Controlador individual:** foi adicionado `combat_state.js`, com estados `IDLE`, `STARTUP`, `ACTIVE` e `RECOVERY`, armazenados por jogador. O estado é atualizado dentro do loop global de um tick já existente em `main.js`, utilizando `system.currentTick`; não foi criado um segundo loop global.
- **Tempos implementados:** Disparo de Flecha `2/1/7` ticks; Corte Ascendente `5/2/8` ticks; Avanço Cortante `3/4/9` ticks (Startup/Active/Recovery), conforme §12.4. O Corte Rápido não recebe temporizador próprio. O Bloqueio mantém o comportamento contínuo por `D + A2`, sem Recovery numérico nesta prova.
- **Entradas durante ação:** durante Startup, Active ou Recovery, novas ativações dos itens de teste de ataque são ignoradas e não armazenadas; não há buffering nem execução automática posterior. A movimentação comum não é bloqueada pelo controlador.
- **Limite da janela Active nesta revisão:** o estado Active permanece pelo número aprovado de ticks, mas a função de efeito atual de cada golpe é acionada uma única vez na entrada de Active. O Avanço Cortante ainda usa o impulso único da prova anterior, sem distribuir o deslocamento pelos quatro ticks; o Corte Ascendente ainda não possui sweep vertical. Essa separação permite validar primeiro o controlador temporal e será refinada em incrementos seguintes.
- **Corte Rápido:** o item `fg:test_quick_slash` continua sendo um gatilho de teste direto. A ausência de temporizador customizado no controlador não comprova a cadência vanilla; a integração da animação/recarga de espada será validada na etapa própria.
- **Validação offline:** 20/20 testes Node aprovados; `node --check` aprovado nos cinco módulos JavaScript; manifests e itens JSON validados; integridade do `.mcaddon` e do ZIP-fonte verificada. Os testes automatizados validam a lógica pura e a estrutura, não substituem o teste dentro do Minecraft.
- **Referências técnicas:** Microsoft Learn — `System.currentTick` e `System.runInterval` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/system?view=minecraft-bedrock-stable), além do guia de loops e callbacks (https://learn.microsoft.com/en-us/minecraft/creator/documents/system-run-guide). O loop de um tick já existente em `main.js` foi reutilizado.
- **Validação em jogo (20/12/2026):** o criador relatou que a versão estava funcionando bem. O retorno valida o conjunto testado em Minecraft; não foi anexada medição quantitativa específica dos 50%.
- **Estado:** PoC 0.3.3 testada pelo criador e aceita como base para a 0.3.4. Não representa a integração final dos comandos pelo Input Buffer.


## **4.21. PoC 0.3.4 — sweeps contínuos e avanço distribuído**

- **Base:** PoC 0.3.3 testada pelo criador em Minecraft, com retorno geral positivo. A 0.3.4 mantém a guarda ampla e os tempos Startup/Active/Recovery já aprovados.
- **Mudança no Bloqueio (decisão v53):** ataques de machado deixam de ter qualquer efeito especial de cancelamento/desativação. Não há detecção de machado nem janela de cinco segundos. Enquanto `D + A2` estiverem ativos, dano de machado recebe a mesma redução provisória aplicada a qualquer outra causa/direção.
- **Avanço Cortante:** o impulso horizontal de referência `0.9` é distribuído em quatro aplicações de `0.225`, uma por tick Active. A direção horizontal é capturada no começo de Active. A física do Minecraft controla colisões; o Add-On não teletransporta o jogador. A geometria inicial do sweep usa alcance de 3 blocos, meia-largura de 0.95 bloco e faixa vertical de -1.0 a +1.75 blocos. O candidato válido mais próximo no eixo frontal é tratado como principal; seu knockback de teste é `0.35` horizontal/`0.05` vertical. Secundários usam `0.2`/`0.02`. Os impulsos são provisórios.
- **Corte Ascendente:** implementado sweep vertical à frente do jogador, com alcance de 3 blocos, meia-largura de 1 bloco e faixa vertical inicial de -0.5 a +3.25 blocos em relação à posição do jogador. O candidato válido mais próximo no eixo frontal é tratado como principal. Ele recebe dano especial e impulso vertical de referência 0.4; o jogador recebe impulso vertical 0.25 quando o acerto principal acontece. As componentes horizontais iniciais são 0.18 para o alvo principal e 0.1 para secundários; são provisórias.
- **Alvos secundários:** cada alvo secundário dentro da área recebe 1 ponto de dano, mas somente depois que um alvo principal recebeu o dano especial com sucesso. Cada entidade só pode ser atingida uma vez por execução, inclusive quando o sweep é atualizado em mais de um tick Active. Os valores numéricos de knockback dos alvos secundários são parâmetros de teste e aguardam calibração.
- **Seleção geométrica:** foi criado `sweep_geometry.js`, que projeta posições de entidades em eixos frontal, lateral e vertical, filtra por alcance/largura/altura e ordena candidatos do mais próximo para o mais distante. Esta é uma implementação funcional provisória, não uma reprodução comprovada do algoritmo interno de sweep vanilla.
- **Referências API:** Microsoft Learn — `Dimension.getEntities` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/dimension?view=minecraft-bedrock-stable) para consultar entidades por localização/distância; `Entity.applyImpulse` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable) para aplicar os impulsos. As chamadas ocorrem no loop normal de tick, não no callback restrito de dano.
- **Validação offline:** 26/26 testes Node aprovados; `node --check` aprovado nos seis módulos JavaScript; manifests e JSONs validados; integridade do `.mcaddon` e ZIP-fonte verificada.
- **Validação em jogo (20/12/2026):** o criador testou a 0.3.4 e informou que tudo estava funcionando perfeitamente. A implementação foi aceita como base; o ajuste de alcance para 2 blocos e lançamento vertical aproximado de 2 blocos foi solicitado para a 0.3.5.

## **4.22. PoC 0.3.5 — alcance de 2 blocos e lançamento vertical ajustado (20/12/2026)**

- **Base:** PoC 0.3.4 testada pelo criador no Minecraft e considerada funcionando perfeitamente. Esta revisão altera os parâmetros de alcance e o lançamento vertical solicitados pelo criador.
- **Decisão de alcance:** o Avanço Cortante e o Corte Ascendente passam a usar alcance frontal máximo de **2 blocos**. A meia-largura de cada sweep permanece inalterada (0,95 no Avanço; 1,0 no Corte Ascendente). O avanço físico do jogador continua distribuído pelos quatro ticks Active, com o impulso total de referência `0.9`; esta revisão altera o limite da área de ataque, não a duração nem a distribuição do movimento.
- **Corte Ascendente — volume vertical:** a faixa vertical do sweep permanece com limite inferior de `-0.5` e passa a ter limite superior de **+2.0 blocos**, medidos a partir da posição do jogador.
- **Corte Ascendente — lançamento do alvo:** o impulso vertical de teste muda de `0.4` para **`0.55`**, escolhido como aproximação inicial para uma subida de cerca de **2 blocos** em um modelo simplificado de entidade viva com gravidade `0.08` e arrasto vertical `0.98`. Esse valor não garante exatamente 2 blocos: `Entity.applyImpulse` adiciona impulso à velocidade atual, e criaturas diferentes, velocidade anterior, terreno e colisões podem alterar a altura real. A validação final é em Minecraft.
- **Impulso do jogador:** permanece em `0.25`; o ajuste solicitado para a altura de lançamento aplica-se à criatura atingida, não ao impulso de elevação do atacante.
- **Avanço Cortante:** alcance do sweep reduzido de 3 para **2 blocos**. Impulso de movimento (`0.9` total distribuído por quatro ticks), largura, filtros e regra de alvo principal/secundários permanecem os mesmos.
- **Regra comum dos sweeps:** limite de um acerto por entidade por execução, alvo principal recebe dano especial e alvos secundários recebem 1 ponto somente após acerto principal.
- **Validação offline:** suíte Node ampliada com verificações do alcance exato de 2 blocos, limite vertical e estimativa matemática do impulso; os testes de geometria, estados, guarda e Input Buffer permanecem incluídos.
- **Estado:** preparada e validada offline; precisa de novo teste dentro do Minecraft, principalmente medição do alcance de ambos os golpes e altura real do lançamento para diferentes criaturas.

## **4.23. PoC 0.3.6 — deslocamento de 2 blocos e lançamento vertical normalizado (20/12/2026)**

- **Base:** PoC 0.3.5; mantém sweeps frontais de 2 blocos, faixa vertical do Corte Ascendente de `-0.5` a `+2.0`, guarda ampla e tempos Startup/Active/Recovery.
- **Avanço Cortante — deslocamento do jogador:** a distância-alvo passa a ser **2.0 blocos em quatro ticks Active**. Em cada tick, o código lê `Entity.getVelocity()` e aplica, por `Entity.applyImpulse()`, a correção necessária para alinhar a velocidade horizontal à direção capturada e à referência de `0.5` bloco por tick. Ao entrar em Recovery, a velocidade horizontal residual é removida; o componente vertical não é alterado. O deslocamento real pode ser menor quando há paredes/colisões e deve ser conferido em Minecraft. Não há teleporte nem alteração da duração de Active.
- **Corte Ascendente — lançamento do alvo:** a referência de velocidade vertical inicial permanece `0.55`, mas agora é normalizada: o código lê a velocidade vertical atual da criatura e aplica somente a diferença necessária para estabelecer `0.55` no instante do lançamento. Isso reduz a variação causada por a criatura já estar subindo/caindo. O modelo simplificado estima uma elevação próxima de 2 blocos; a física Bedrock, a entidade e as colisões ainda precisam ser medidas em jogo.
- **Corte Ascendente — altura do sweep:** alcance frontal `2.0`, meia-largura `1.0`, limite inferior `-0.5` e superior `+2.0` blocos relativos à posição do jogador. O impulso vertical do próprio jogador permanece `0.25`, pois o ajuste de altura solicitado refere-se ao volume do golpe e ao lançamento da criatura.
- **Preservado:** redução geral de dano do Bloqueio (50% provisório), ausência de exceção para machados, largura do Avanço `0.95`, dano, alvos principais/secundários, regra de um acerto por entidade, tempos e demais habilidades.
- **Referências da API:** Microsoft Learn — [`Entity.getVelocity()` e `Entity.applyImpulse()`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable). Os métodos permitem consultar e ajustar a velocidade via impulso; não definem por si só a distância/altura final, que depende da física do jogo.
- **Validação offline:** suíte Node, sintaxe dos módulos JavaScript, JSON/manifests e integridade dos pacotes foram validados; relatório específico acompanha a entrega.
- **Estado:** preparada e validada offline; teste dentro do Minecraft pendente. Medir o deslocamento real do jogador e a elevação máxima de diferentes criaturas antes de considerar os valores calibrados.

# **5. Planejamento do Projeto (5 Fases)**

## **Estratégia geral de planejamento, implementação e testes**
  - **Base aprovada primeiro:** preservar as decisões de design das Etapas 1 a 9 que não dependem exclusivamente da implementação Java. Adaptar a camada técnica ao Bedrock sem alterar silenciosamente as mecânicas.
  - **Pesquisa antes do código:** antes de cada sistema, procurar exemplos de código reaproveitáveis, conferir documentação oficial, versão e licença e registrar o que será adaptado.
  - **Implementar em conjuntos coerentes:** não dividir em microtarefas sem necessidade. Criar um bloco funcional completo, com arquivos organizados e comentários didáticos.
  - **Testar assim que possível:** testar cada conjunto assim que estiver carregável no Bedrock. O celular Android deve ser considerado um ambiente real de teste, não apenas um destino posterior.
  - **Refinar por evidências:** quando um teste revelar limitação ou bug, documentar o comportamento observado, pesquisar soluções e discutir qualquer alteração de design antes de adotá-la.
  - **Campanha integrada:** depois dos sistemas principais, executar testes amplos de integração/regressão, sem exigir que todos os casos excepcionais sejam resolvidos antecipadamente.

### **Registro técnico — itens e sprites vanilla (Fase 2.3, Revisão 2)**
  - O Resource Pack contém `FG_Addon_RP/textures/item_texture.json`. O atlas associa as chaves utilizadas pelos itens a caminhos de texturas vanilla, sem redistribuir PNGs do jogo:
      - `fg:warrior_style` → `textures/items/diamond`.
      - `fg:exit_stance` → `textures/items/redstone_dust`.
      - `fg:switch_target` → `textures/items/compass_item`.
      - `fg:warrior_weapon` → `textures/items/iron_sword`.
  - O criador confirmou que os quatro sprites aparecem corretamente no Minecraft Bedrock Beta 1.27.0.22 com a Revisão 2.
  - **Fonte consultada:** Mojang, repositório `bedrock-samples`, arquivo `resource_pack/textures/item_texture.json` — https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/textures/item_texture.json (consulta em 16/12/2026). O arquivo oficial demonstra a estrutura do atlas e os nomes/caminhos das texturas vanilla.
  - **Documentação complementar:** Microsoft Learn, componente `minecraft:icon` — https://learn.microsoft.com/en-us/minecraft/creator/reference/content/itemreference/examples/itemcomponents/minecraft_icon?view=minecraft-bedrock-stable . A documentação descreve as chaves do atlas como referências para o ícone do item.
  - **Observação de compatibilidade:** os JSONs da Revisão 2 usam `minecraft:icon` com a propriedade `texture` apontando para as chaves do atlas; essa forma foi confirmada funcional pelo criador na instalação de teste. A documentação atual marca `texture` como obsoleta e apresenta `textures.default` como forma atual. A migração dessa propriedade deverá ocorrer em teste isolado, preservando a build funcional como referência; não alterar sem validar novamente os quatro ícones.

## **Fase 1 — Alinhamento e Adaptação do Design para Bedrock [CONCLUÍDA]**
  - **Escopo:** consolidar o conceito, a notação, Input Buffer, Dash/Corrida, Postura, três itens temporários, Lock-on/câmera, Warrior Style, combate vanilla e progressão; adaptar as regras à arquitetura Bedrock; definir pesquisa obrigatória de código reaproveitável e reintroduzir touch sem simplificar a notação.
  - **Decisões preservadas:** Etapas 1 a 8 de design da versão anterior, salvo substituição da mecânica Java de equipamento pelo modelo Bedrock de item de estilo + três itens utilitários.
  - **Pontos técnicos a comprovar:** leitura de A1/A2/A3; simultaneidade real; touch; câmera dinâmica; dano/defesas; inventário/hotbar; sprint; autoridade cliente/servidor.
  - **Entregável:** GDD v38 com design adaptado para Bedrock e arquitetura inicial documentada.
  - **Critério de pronto:** o criador aprova a adaptação e a versão Bedrock instalada/API estável são identificadas para preparar os manifests.

## **Fase 2 — Estrutura Base, Ambiente e Diagnóstico de Inputs [CONCLUÍDA]**
  - **Escopo:** criar BP e RP mínimos; configurar manifests; registrar os quatro itens iniciais; implementar ativação/saída da Postura; testar gestão segura dos utilitários; criar diagnóstico visual de entradas e vetores.
  - **Base 0.2.2 validada:** BP/RP importados e carregados; quatro itens registrados; ativação/saída da Postura; substituição e restauração do item de estilo; disponibilização e limpeza dos utilitários; sprites vanilla exibidos corretamente.
  - **Revisão 0.2.3 — Fase 2.4:** diagnóstico visual de `D`, `J`, `A1`, `A2`, modo de entrada e vetor bruto `MV`, exibido na Action Bar durante a Postura.
  - **Revisão 0.2.4 — Fase 2.5:** adicionada a captura de `A1` durante tentativas de quebrar blocos com `fg:warrior_weapon`, cancelando a destruição somente quando a arma pertence à sessão ativa.
  - **Revisão 0.2.5 — Fase 2.6:** adicionada a classificação do vetor em oito direções (`F`, `B`, `L`, `R`, `FL`, `FR`, `BL`, `BR`), além de `N` para ausência de movimento e `UNK` como estado defensivo. O vetor bruto `MV` foi mantido na Action Bar. A classificação usa `MOVEMENT_DEADZONE = 0.25` e `DIAGONAL_RATIO = 2.41421356237`; a deadzone permanece ajustável.
  - **Validação no jogo em 17/12/2026:** o criador confirmou que a revisão 0.2.5 funcionou perfeitamente no Minecraft Bedrock Beta `1.27.0.22` em Android. Foram confirmados os testes de direções cardinais e diagonais, alteração da orientação do jogador/câmera, entrada touch, apresentação do diagnóstico e preservação das funcionalidades anteriores, conforme o checklist executado pelo criador.
  - **Regressão confirmada:** D, J, A1 e A2 continuam sendo apresentados; a Action Bar é limpa ao sair da Postura; A1 continua reconhecido nos cenários já testados contra criaturas e em tentativas de quebra de blocos; a arma não destrói blocos durante a Postura; outras ferramentas continuam minerando normalmente.
  - **Build de referência:** `FightingCraft_Phase2_6_MovementDirection_Source.zip`, versão dos packs/módulos `0.2.5`, dependência `@minecraft/server` `2.12.0`, `min_engine_version` `[1, 27, 0]`. A versão `0.2.4` permanece como revisão anterior funcional e base imediata da alteração.
  - **Limites da validação:** a confirmação é referente ao ambiente Android/Bedrock Beta utilizado pelo criador. Não declarar validação em teclado/mouse ou gamepad sem testes específicos nesses dispositivos. A convenção de sinais observada na revisão 0.2.5 não deve ser automaticamente convertida para coordenadas do mundo sem decisão e teste próprios.
  - **Critério de pronto:** atingido. A Fase 2 está concluída. A build `0.2.5` passa a ser a referência funcional atual e suas funcionalidades devem ser preservadas nas próximas revisões.

## **Fase 3 — Sistemas Fundamentais [EM ANDAMENTO — INPUT BUFFER DIAGNÓSTICO E CAPTURA]**
  - **Objetivo:** transformar os sinais de entrada já investigados em um buffer temporal individual por jogador, mantendo a proveniência de cada captura, e depois integrar mobilidade e combate.
  - **Desenvolvimento paralelo v47:** a PoC 0.3.0 inclui itens de teste do Warrior Style para validar os efeitos das habilidades separadamente do Input Buffer. Essa preparação não encerra a Fase 3 nem significa que o moveset final está integrado.
  - **Primeiro bloco — captura global:** as PoCs 0.2.6–0.2.8 identificaram e testaram sinais de D/J, swing/contato A1, uso A2 e eventos de ciclo de carga. O criador confirmou que a PoC 0.2.8 funcionou perfeitamente no Minecraft e validou `D>D` com janela de 6 ticks e expiração a partir de 7.
  - **Segundo bloco — núcleo temporal diagnóstico (PoC 0.2.9):** amplia o registro para Jump e mantém canais isolados por fonte. Detecta os seis prefixos de postura (`D>D`, `D>J`, `D>D>J`, `J>D`, `J>J`, `D>J>D`) com até 6 ticks entre etapas consecutivas; mantém sinais A1 (swing/contact) e A2 (uso/charge) em categorias separadas. Nenhuma correspondência executa golpe ou efeito. O pacote passou por validações estáticas e testes unitários locais; falta teste no Minecraft.
  - **Diretrizes v43/v44:** (1) substituir `A3` por comandos *charge* via `A2`; (2) manter A1 como golpe de curta distância/contato, sujeito à validação de captura; (3) manter A2 sem restrição de alcance; (4) ativar Bloqueio com `D` mantido + `A2` mantido, terminando ao soltar qualquer um; outros comandos exigem `D` solto. O mapeamento final das seis estruturas permanece em revisão. Comandos simples como `[D] > A2` foram rejeitados para evitar ativações acidentais.
  - **Próximas atividades técnicas:** (1) testar a PoC 0.2.9 no Minecraft, validando `D>J`, `D>D>J`, `J>D`, `J>J` e `D>J>D`; (2) comparar `playerButtonInput` e polling de `InputInfo`, observando `d_held_at_j`; (3) verificar os sinais A1 e eventos de uso/carga A2 nos dispositivos disponíveis; (4) escolher fontes confiáveis e especificar como sinais pontuais e de contato entram no buffer; (5) revisar/remapear as seis estruturas e o moveset antes de reconhecer comandos finais. A recuperação do Bloqueio e demais números de balanceamento ficam para etapa posterior. A Seção 4.9 de animações personalizadas permanece investigação futura e não bloqueia a Fase 3.
  - **Terceiro bloco — completar o motor diagnóstico:** transformar os prefixos e sinais brutos em um buffer temporal individual por jogador, mantendo a proveniência de cada sinal. Não fazer combinações entre fontes incompatíveis nem tratar eventos de contato/uso como estado físico contínuo.
  - **Quarto bloco — validação temporal e mapeamento:** validar a janela sequencial de 6 ticks, rejeição a partir de 7, repetição de D/J, regras de soltura e candidatos de A1/A2. A antiga tolerância de simultaneidade de 1 tick, A3 e a prioridade das estruturas completas permanecem em revisão até o remapeamento aprovado.
  - **Quinto bloco — integração dos sistemas fundamentais restantes:** avançar para Dash, solicitação de Corrida vanilla, Lock-on, seleção/troca/perda de alvo, indicador visual e câmera de combate, em conjuntos coerentes e após pesquisa de APIs e exemplos concretos.
  - **Preservação do design:** as definições de Dash/Corrida/Lock-on permanecem preservadas. As seis estruturas base e o mapeamento de comandos continuam em revisão controlada (v43/v44): A3 foi substituído como diretriz por Charge em A2; A1 permanece restrito a contato como diretriz pendente de validação; o Bloqueio usa D mantido + A2 mantido, e outros comandos exigem soltar D. Não presumir que uma entrada não capturada equivale a um botão pressionado. Não fixar números de balanceamento nesta fase.
  - **Entregáveis:** prova de conceito de captura; reconhecedores temporais e motor de Input Buffer em diagnóstico; testes documentados; integração progressiva dos sistemas fundamentais.
  - **Critério de pronto:** comandos fundamentais reconhecidos de maneira consistente no ambiente Bedrock alvo, com limitações de dispositivos documentadas e sem regressões na Postura, itens, diagnósticos ou inventário.

## **Fase 4 — Moveset, Progressão e Integração com o Combate [PREPARAÇÃO — TESTES ISOLADOS]**
  - **Preparação v47–v48:** a PoC 0.3.0 criou itens de teste que ativam diretamente os efeitos básicos das cinco habilidades do `fg:warrior_style`, independentemente dos Motion Inputs. O criador executou os testes em jogo e relatou resultado geral satisfatório; o Bloqueio permaneceu apenas diagnóstico, conforme planejado. Os efeitos ainda não representam o moveset integrado.
  - **Escopo final da Fase 4:** implementar e integrar *Corte Rápido*, *Bloqueio*, *Disparo de Flecha*, *Corte Ascendente* e *Avanço Cortante*; depois tratar fases Startup/Active/Recovery, hitboxes, sweeps, dano, knockback, projéteis, partículas, sons, progressão por tiers e integração com defesas vanilla.
  - **Limite da PoC 0.3.0:** os itens de teste não constituem o moveset final. O Bloqueio apenas diagnostica D+A2 e não reduz dano; os efeitos das demais habilidades usam alvos/impulsos diretos simplificados; sweeps secundários não estão implementados; valores de teste não são balanceamento aprovado.
  - **Entregáveis:** habilidades validadas isoladamente, regras técnicas documentadas, posterior associação aos comandos aprovados e progressão implementada.
  - **Critério de pronto:** golpes funcionais e integrados no ambiente Bedrock alvo, com diferenças entre o design desejado e o comportamento Bedrock claramente registradas e aprovadas quando exigirem mudança.

## **Fase 5 — Integração, Regressão, Refinamento e Empacotamento [PENDENTE]**
  - **Escopo:** campanha de integração/regressão dos conjuntos: (1) entradas/Input Buffer nos três dispositivos; (2) Postura e itens temporários/hotbar; (3) Dash/Corrida/Lock-on/câmera; (4) moveset/dano/defesa/projéteis; (5) progressão; (6) multiplayer e exceções efetivamente encontradas; (7) regressão, desempenho e instalação Android/Windows.
  - **Entregáveis:** relatório de testes, correções priorizadas, GDD atualizado e pacote `.mcaddon` instalável.
  - **Critério de pronto:** mecânicas principais funcionando no escopo aprovado, falhas relevantes resolvidas ou documentadas e pacote final importável no Bedrock alvo.

# **6. Histórico de Decisões (Changelog)**

**Nota de continuidade:** os registros anteriores a 15/12/2026 documentam a evolução histórica do projeto e incluem decisões específicas da frente Java/Fabric. Eles são preservados para rastreabilidade, mas não são instruções técnicas ativas quando conflitarem com a arquitetura Bedrock. A partir de v37, a única plataforma ativa é Minecraft Bedrock Edition.

### **Registro de atualização — v55 (20/12/2026)**
- O criador pediu que o Avanço Cortante percorra 2 blocos e que o Corte Ascendente tenha subida de 2 blocos, incluindo a altura de lançamento da criatura.
- Corrigida a distinção entre o alcance da área de acerto e o deslocamento físico do Avanço: a meta agora é 2 blocos percorridos ao longo dos quatro ticks Active, com velocidade horizontal-alvo de `0.5` bloco por tick. O código ajusta a velocidade horizontal via `getVelocity()` + `applyImpulse()` e interrompe o movimento horizontal residual ao entrar em Recovery. Colisões podem encurtar a distância; não há teleporte.
- No Corte Ascendente, a velocidade vertical inicial do alvo é normalizada para `0.55` em vez de somada à velocidade vertical pré-existente. O valor continua sendo uma referência estimada para cerca de 2 blocos, sujeita à física real de Bedrock e à confirmação no jogo. O sweep vertical termina em `+2.0` blocos; o impulso do próprio jogador continua `0.25`.
- Acrescentados testes para correção de velocidade horizontal, movimento diagonal, parada ao entrar em Recovery e normalização da velocidade vertical da criatura.
- Criada a PoC 0.3.6; os pacotes e manifests foram incrementados para 0.3.6. Teste no Minecraft pendente.

### **Registro de atualização — v54 (20/12/2026)**
- O criador testou a PoC 0.3.4 no Minecraft e informou que tudo estava funcionando perfeitamente.
- O criador solicitou reduzir o alcance frontal dos dois golpes especiais para **2 blocos**. O `dashSweep.reach` e o `risingSweep.reach` foram alterados de 3.0 para 2.0; as larguras e a mecânica de avanço do jogador foram preservadas.
- O Corte Ascendente passa a limitar a extensão vertical superior do sweep a **2.0 blocos** (a partir da posição do jogador).
- O impulso vertical de lançamento da criatura foi alterado de `0.4` para `0.55`, parâmetro de teste estimado para uma elevação próxima de 2 blocos sob um modelo simplificado. Como `Entity.applyImpulse` soma impulso à velocidade atual, a altura exata depende da entidade e precisa ser medida no Minecraft. O impulso do jogador permanece `0.25`.
- Criados testes para o limite frontal de 2 blocos, limite vertical de 2 blocos e estimativa de subida. A versão da PoC passa a `0.3.5`; manifests, pacotes, README e plano de continuidade foram atualizados.

### **Registro de atualização — v53 (20/12/2026)**
- O criador confirmou que a PoC 0.3.3 estava funcionando bem no Minecraft e autorizou a continuação.
- **Bloqueio:** o criador decidiu abandonar a antiga ideia de machados cancelarem/desativarem a guarda. Ataques de machado não têm efeito especial; enquanto `D + A2` estiverem ativos, seu dano continua sujeito à redução geral. Esta regra substitui a proposta histórica de desativação por cinco segundos.
- **Avanço Cortante:** distribuído o impulso horizontal total de referência `0.9` por quatro ticks Active (`0.225` por tick), com direção capturada ao entrar em Active e colisões deixadas para a física do Minecraft. Implementada seleção geométrica de alvos à frente, alcance de referência 3 blocos e meia-largura 0.95.
- **Corte Ascendente:** implementado sweep vertical à frente, alcance de 3 blocos, meia-largura 1 bloco e faixa vertical provisória de -0.5 a +3.25 blocos. O alvo principal recebe o dano especial, referência de impulso vertical 0.4; o jogador recebe 0.25 após acerto principal.
- **Sweeps secundários:** alvos adicionais recebem 1 ponto somente após o acerto do alvo principal. Um conjunto de IDs por execução impede que a mesma entidade seja atingida mais de uma vez durante a janela Active.
- Criado `sweep_geometry.js` para projetar entidades nos eixos frontal/lateral/vertical e ordenar candidatos por distância frontal. A geometria é provisória e deve ser calibrada no Minecraft; não se declara equivalência exata ao hitbox vanilla.
- A PoC 0.3.4 passou em **26/26 testes Node**; seis módulos JavaScript passaram em `node --check`; manifests e JSONs foram validados e os pacotes `.mcaddon`/ZIP foram verificados. O teste dentro do Minecraft está pendente.

### **Registro de atualização — v52 (19/12/2026)**
- O criador decidiu manter a redução de dano da guarda para **todos os tipos de dano**, em vez de restringi-la a uma whitelist de causas e ao hemisfério frontal. A regra vigente para esta implementação é: com `D + A2` ativos, qualquer dano recebido pelo jogador em guarda é reduzido, independentemente da origem, categoria ou direção. O evento não é cancelado.
- O percentual de 50% permanece um parâmetro provisório do código. O teste em jogo da 0.3.1 confirmou qualitativamente que o dano diminui, mas ainda não mediu o percentual exato.
- A PoC 0.3.2, preparada com filtros de causa/direção, foi substituída antes de validação em Minecraft. A versão 0.3.3 restaura a redução ampla validada qualitativamente na 0.3.1.
- Implementado `combat_state.js` com estados individuais `IDLE`, `STARTUP`, `ACTIVE` e `RECOVERY`. Os tempos seguem a tabela §12.4: Disparo de Flecha 2/1/7, Corte Ascendente 5/2/8 e Avanço Cortante 3/4/9 ticks.
- Durante Startup, Active ou Recovery, novas ativações dos itens de teste de ataque são ignoradas, sem armazenamento ou buffering. O controlador roda no loop de um tick já existente em `main.js`. O Corte Rápido permanece sem temporizador próprio; o Bloqueio mantém duração por `D + A2` e Recovery numérico ainda não definido nesta PoC.
- A fase Active permanece pelo número de ticks configurado, mas o efeito atual de cada habilidade ainda é acionado uma única vez na entrada da fase. O Avanço Cortante ainda não distribui seu deslocamento pelos quatro ticks; o sweep vertical do Corte Ascendente também permanece pendente.
- Resultado offline da 0.3.3: **20/20 testes Node aprovados**; `node --check` aprovado nos cinco módulos JavaScript; manifests e itens JSON validados; integridade do pacote `.mcaddon` e do ZIP-fonte verificada. A validação dentro do Minecraft está pendente.
- Referências de implementação do controlador: documentação Microsoft Learn para `System.currentTick`, `System.runInterval` e o guia de loops/callbacks da Script API. O código reutiliza o loop existente, evitando um novo agendador global.

### **Registro de atualização — v51 (19/12/2026)**
- O criador testou a PoC 0.3.1 no Minecraft e confirmou que a guarda só ativa com `D + A2` simultaneamente mantidos. Também confirmou que o dano recebido diminui; como não forneceu uma medição comparativa precisa, o teste não comprova numericamente os 50% configurados.
- Preparada a PoC `FightingCraft_WarriorStyle_SkillTests_0.3.2`, derivada da 0.3.1. A condição `D + A2` foi preservada e o evento de dano continua sem cancelamento: somente `event.damage` é multiplicado pelo fator provisório.
- Adicionada whitelist inicial de causas inspirada no escudo Java 1.21.1: `entityAttack`, `projectile`, `fireworks`, `thorns`, `entityExplosion` e `blockExplosion`. Causas não listadas, incluindo dano ambiental e mágico, permanecem sem redução.
- Adicionado teste direcional no plano horizontal: o vetor do olhar do defensor é comparado com a posição da entidade/projétil causador. Projéteis usam a posição do próprio projétil quando disponível; fontes sem posição verificável não são bloqueadas.
- O limiar angular implementa um hemisfério frontal de 180 graus, ignorando pitch. A escolha é uma aproximação explícita da referência do escudo Java; comportamento e cobertura reais ainda dependem de teste Bedrock.
- A suíte de lógica foi ampliada para testar a whitelist, ataques frontais/traseiros, limite lateral e vetores ausentes/inválidos. Foram aprovados offline 17/17 testes Node; quatro arquivos JavaScript passaram em `node --check`; 12 JSONs e os arquivos ZIP/.mcaddon passaram na verificação de integridade. Esta revisão ainda não implementa redução de knockback, supressão de efeitos, desativação por machado, animação do escudo ou controlador Startup/Active/Recovery.
- Registradas as referências atuais da Script API: `EntityHurtBeforeEvent`, `EntityDamageSource` e `EntityDamageCause`. A documentação expõe a causa do dano e, quando disponível, as entidades causadora/projétil.
- **Próxima etapa após o teste da 0.3.2:** implementar o controlador de estado por jogador para Startup/Active/Recovery, mantendo ataques de teste isolados e entradas durante Recovery ignoradas, sem buffering.

### **Registro de atualização — v50 (19/12/2026)**
- O criador testou a PoC `FightingCraft_WarriorStyle_SkillTests` 0.3.1 e confirmou que a guarda só ativa quando `D` e `A2` são mantidos simultaneamente; a combinação corresponde à regra aprovada.
- Registrado que somente D ou somente A2 não deve ativar a guarda. O teste confirma a condição de entrada, não uma medição quantitativa da redução provisória de 50%.
- Próxima verificação: comparar dano real sem guarda e com guarda ativa, mantendo constantes as condições do teste; testar separadamente a soltura de D e de A2 para confirmar o encerramento da proteção.
- Nenhum código ou parâmetro de balanceamento foi alterado nesta atualização documental. A PoC 0.3.1 continua sendo o pacote de teste vigente.

### **Registro de atualização — v49 (19/12/2026)**
- O criador decidiu que o Bloqueio deve reduzir o dano recebido, em vez de cancelar completamente o evento de dano, por considerar o cancelamento total desbalanceado.
- Confirmado por documentação estável e pela referência tipada de `@minecraft/server` 2.12.0 que `world.beforeEvents.entityHurt` está disponível e que `EntityHurtBeforeEvent.damage` é gravável.
- Preparada a PoC `FightingCraft_WarriorStyle_SkillTests` versão **0.3.1**, mantendo `@minecraft/server` 2.12.0 e `min_engine_version` `[1, 27, 0]`.
- A guarda de teste agora altera `event.damage` para 50% do valor original quando `D + A2` estão ativos para o jogador atingido. O evento não é cancelado, não há cura posterior e outras entidades não são modificadas.
- O percentual de 50% é um parâmetro técnico provisório para tornar o resultado observável; não constitui decisão final de balanceamento. Nesta PoC, todas as fontes de dano recebidas pelo jogador em guarda são reduzidas; filtros de direção frontal e categorias de dano elegíveis ainda não foram implementados.
- Adicionados testes automatizados para a redução matemática. Resultado local: **14/14 testes aprovados**; `node --check` e validação dos manifests JSON concluídos.
- O teste dentro do Minecraft permanece pendente. A próxima ação é comparar dano sem guarda e com guarda ativa, confirmar o encerramento ao soltar D ou A2 e verificar que outros jogadores/entidades não são afetados.
- **Estado:** PoC 0.3.1 preparada e validada offline; aguarda teste no Minecraft. Fases Startup/Active/Recovery, sweeps, calibração física e animações continuam como próximos incrementos.

### **Registro de atualização — v48 (19/12/2026)**
- O criador informou ter executado os testes em jogo da PoC `FightingCraft_WarriorStyle_SkillTests` 0.3.0. Resultado geral satisfatório, sem falhas específicas relatadas nas quatro ações ofensivas. A versão/build exata do Minecraft e logs detalhados não foram registrados.
- Confirmado o comportamento esperado do `fg:test_guard`: a guarda é apenas diagnosticada por `GUARD INPUT ACTIVE/INACTIVE`; ela não bloqueia nem reduz dano nesta PoC.
- Registrado feedback de que o deslocamento do Avanço Cortante e a elevação do Corte Ascendente parecem pequenos. Não foram alterados os valores de referência; a PoC aplica impulso horizontal único `0.9` no Avanço e impulsos verticais `0.4` (alvo) / `0.25` (jogador) no Ascendente. A distância/altura final deverá ser medida com as habilidades integradas.
- Registrado que Startup/Active/Recovery parecem instantâneos nos itens de teste. Isso decorre do escopo da PoC: os itens chamam diretamente as funções e não executam a máquina de estados nem os temporizadores do combate.
- Registrada a ausência de animações específicas e o interesse do criador, para etapa visual posterior, em animação de levantar/manter o escudo e em animação de preparação/puxada do arco sem introduzir carga mecânica.
- Pesquisa atual da documentação estável da Microsoft identificou `world.beforeEvents.entityHurt` e `EntityHurtBeforeEvent.cancel`. A justificativa anterior que tratava o evento como exclusivamente experimental foi marcada para revisão. A disponibilidade e o funcionamento precisam ser confirmados na dependência `@minecraft/server` 2.12.0 e na build Bedrock do projeto antes da implementação.
- Adicionadas as seções 4.14–4.16 para registrar o teste de campo, a revisão técnica do evento de dano e uma proposta de próximos incrementos. A proposta não equivale à aprovação de mudanças nos parâmetros de balanceamento.
- **Estado:** PoC 0.3.0 testada em jogo pelo criador; a Fase 4 permanece em preparação de testes isolados e ainda não implementa o moveset integrado. A Fase 3/Input Buffer final continua separada.

### **Registro de atualização — v47 (19/12/2026)**
- Preparada a PoC `FightingCraft_WarriorStyle_SkillTests` versão `0.3.0`, baseada na estrutura diagnóstica 0.2.9. Os manifests BP/RP foram atualizados para a versão de pacote `0.3.0`, mantendo a dependência `@minecraft/server` `2.12.0` e `min_engine_version` `[1, 27, 0]`.
- Adicionados cinco itens de teste independentes: `fg:test_quick_slash`, `fg:test_guard`, `fg:test_arrow_shot`, `fg:test_rising_slash` e `fg:test_dash_slash`. Eles são obtidos via Inventário Criativo ou `/give`, não integram os três utilitários temporários da Postura e não dependem de Motion Inputs.
- `fg:test_quick_slash` testa aplicação de dano de referência ao alvo vivo na mira; `fg:test_arrow_shot` cria e dispara uma flecha vanilla; `fg:test_rising_slash` testa dano e impulsos verticais; `fg:test_dash_slash` testa impulso horizontal do jogador e knockback do alvo.
- `fg:test_guard` foi criado para observar a regra de Bloqueio aprovada (`D` agachado + A2 mantido), combinando `player.isSneaking` com eventos do ciclo de uso carregável. O item apenas apresenta `GUARD INPUT ACTIVE/INACTIVE`; não cancela dano nem implementa redução defensiva.
- Os efeitos e valores da PoC 0.3.0 são ferramentas de validação, não novos parâmetros de balanceamento. A execução direta não aciona Startup/Active/Recovery, cooldowns, sweeps secundários, hitboxes em área, Motion Inputs ou o Input Buffer.
- Criado `combat_test.js` para as ações no jogo e `combat_test_logic.js` para definições puras/testáveis. Os testes automatizados locais cobrem IDs dos cinco itens, distinção de ativação direta e guarda mantida, condição D+A2, valores de referência de dano e normalização horizontal.
- Corrigido no atlas o caminho da textura vanilla de escudo (`textures/entity/shield`) para o ícone do item de teste de Bloqueio.
- **Validação offline:** `node --check` passou nos módulos JavaScript; os 12 testes automatizados locais passaram; manifests e arquivos JSON foram validados; dependência BP→RP, IDs de itens e chaves de ícones foram conferidos; ZIP-fonte e `.mcaddon` foram verificados quanto à integridade.
- **Estado:** PoC 0.3.0 preparada e validada offline; aguarda teste no Minecraft. A PoC 0.2.9 continua aguardando validação em jogo dos prefixos temporais D/J. A Fase 3 não está concluída e a Fase 4 não está integrada; esta revisão apenas prepara testes isolados de habilidades.

### **Registro de atualização — v46 (18/12/2026)**
- O criador testou a PoC `0.2.8` no Minecraft e informou que todos os testes funcionaram perfeitamente. O reconhecimento `D>D` com janela inclusiva de 6 ticks, expiração a partir de 7 e fontes independentes passa a constar como validado no ambiente utilizado.
- Criada a PoC `FightingCraft_Phase3_PoC_InputCapture` versão `0.2.9`, a partir da base 0.2.8, preservando a Postura e o gerenciamento dos itens FG.
- Adicionado rastreamento de bordas de subida/soltura de `J` por `playerButtonInput` e polling de `InputInfo`, mantendo os canais separados.
- Adicionado reconhecimento exclusivamente diagnóstico dos seis prefixos temporais de postura derivados das estruturas históricas: `D>D`, `D>J`, `D>D>J`, `J>D`, `J>J` e `D>J>D`. Cada etapa sequencial precisa começar em tick posterior e ocorrer em até 6 ticks da etapa anterior; 7 ticks ou mais rejeitam o prefixo. Quando há correspondência por sufixo, o diagnóstico informa o prefixo mais longo.
- Em `D>J`, o trace registra se D ainda aparecia pressionado no instante em que J foi observado (`d_held_at_j`). Isso coleta evidência para as regras antigas de soltura sem decidir a validade final do comando.
- Acrescentado histórico por jogador de sinais A1/A2, mantendo separados `playerSwingStart:Attack`, `entityHitEntity`, `itemUse` e os eventos de início/soltura/interrupção/conclusão de itens carregáveis. Nenhum desses sinais é promovido automaticamente a estado físico contínuo do botão.
- Criado módulo puro `scripts/input_buffer.js` com funções temporais reutilizáveis e testes automatizados Node para as seis correspondências de prefixos, limites inclusivos de 6/7 ticks, sequências no mesmo tick, seleção do prefixo mais longo e retenção temporal. Os testes locais passaram; o pacote 0.2.9 ainda aguarda validação no Minecraft.
- O Input Buffer continua em modo diagnóstico: não há execução de Bloqueio, Charge, dano, hitboxes, impulsos, Startup, Active, Recovery ou golpes. As seis estruturas completas e o moveset permanecem em revisão para remapeamento e aprovação.
- **Estado:** Fase 3 em andamento — expansão diagnóstica do Input Buffer, aguardando teste em jogo da PoC 0.2.9.

### **Registro de atualização — v45 (18/12/2026)**
- O criador testou a PoC global `0.2.7` e relatou que o diagnóstico estava funcionando. Observou que `D>D` continuava sendo reportado mesmo quando o segundo agachamento ocorria com intervalo maior.
- A inspeção do código 0.2.7 identificou a causa: `DOUBLE_SNEAK_REPORT_WINDOW_TICKS = 12` permitia reportar pares de até 12 ticks (600 ms). `INPUT_BUFFER_REFERENCE_WINDOW_TICKS = 6` apenas marcava `janela_ref_6t=SIM/NAO`, sem rejeitar pares acima de 6. A PoC 0.2.7, portanto, não implementava a janela efetiva nem o Input Buffer.
- Criada a PoC `FightingCraft_Phase3_PoC_InputCapture` versão `0.2.8`, com o primeiro reconhecedor temporal diagnóstico `D>D`. O reconhecedor mantém as três fontes de D independentes; requer bordas de subida separadas por uma soltura observada; aceita a segunda pressão em até 6 ticks (limite inclusivo) e expira o candidato após 6 ticks, rejeitando 7 ou mais.
- O reconhecimento da 0.2.8 é somente diagnóstico: não executa Dash, Bloqueio, Charge, dano ou golpes. O Input Buffer completo e o remapeamento das seis estruturas continuam pendentes. A versão 0.2.8 passou por verificação sintática do JavaScript, validação dos JSONs e integridade dos pacotes ZIP/.mcaddon; o teste dentro do Minecraft ainda aguarda o criador.
- O roteiro imediato passa a validar o limite 6/7 ticks e a confiabilidade das três fontes de D, incluindo comparação com o Add-On externo de agachamento duplo. A expansão do buffer deverá ocorrer após a escolha da fonte de D e a definição das capturas viáveis de J/A1/A2.

### **Registro de atualização — v44 (18/12/2026)**
- Criada a prova de conceito `FightingCraft_Phase3_PoC_InputCapture` versão `0.2.7`, a partir do código-fonte `0.2.6`, preservando a lógica da Postura e dos itens temporários.
- Tornado global o diagnóstico de `playerButtonInput` (`Sneak`/`Jump`), `playerSwingStart`, `entityHitEntity` e eventos de uso de item; a captura não exige mais Postura ativa nem `fg:warrior_weapon` selecionada.
- Acrescentadas leituras independentes de agachamento: eventos `playerButtonInput`, polling de `InputInfo.getButtonState(InputButton.Sneak)` e `player.isSneaking`.
- Acrescentado o diagnóstico de agachamento duplo `D>D`, que informa a fonte e o delta de ticks; não executa comandos nem fixa a janela definitiva.
- Acrescentados traces globais de `itemUse`, `itemStartUse`, `itemReleaseUse`, `itemStopUse`, `itemCompleteUse`, `itemStartUseOn` e `itemStopUseOn` para observar itens vanilla e de Add-Ons externos. O pacote não cancela o uso de itens externos; somente os quatro itens próprios FG continuam sendo interceptados para controlar a Postura.
- **Regra do Bloqueio aprovada pelo criador:** manter `D` pressionado e, enquanto agachado, pressionar/manter `A2`. A guarda permanece ativa enquanto ambos estiverem pressionados; soltar qualquer um encerra a proteção e inicia Recovery. Outros comandos de combate exigem que `D` seja solto. A duração do Recovery e os números de Startup/Recovery ficam para etapa posterior de balanceamento. Esta regra substitui `N+A2` e supersede os antigos valores numéricos de Startup/Recovery.
- **Estado:** pacote `.mcaddon` `0.2.7` e ZIP-fonte preparados e validados estaticamente/offline. O teste no Minecraft ainda está pendente. O Input Buffer completo não foi iniciado.

### **Registro de atualização — v43 (18/12/2026)**
- **Substituição de `A3` por mecânica *charge* (*hold & release*) via `A2`:** para contornar a limitação da Script API Bedrock (que não expõe `Attack`/`Use` em `InputButton` nem permite confirmar sobreposição física de `A1+A2`), `A3` deixa de ser a diretriz ativa e passa a ser substituído por comandos carregados segurando e soltando `A2`, no padrão `[A2] > ... > ]A2[` (ex.: `[A2] > D > D > ]A2[`). Comandos simples como `[D] > A2` foram rejeitados para evitar ativações acidentais.
- **Nova notação de soltura `] [`:** adicionada oficialmente à Seção 3.2 (ex.: `]A2[` representa soltar `A2`), complementando o operador `[ ]` (*Hold* / segurar).
- **Restrição de alcance de `A1` vs `A2`:** golpes com `A1` passam a ser restritos a curta distância (contato direto com criatura/alvo), contornando a ausência de disparo de `playerSwingStart:Attack` ao atacar o ar no touch observada na PoC `0.2.6` (enquanto `entityHitEntity` confirma o contato e `playerBreakBlock` mantém a proteção de blocos). `A2` permanece livre de restrições de alcance, servindo para Bloqueio conforme a regra v44, habilidades à distância e comandos carregados.
- **Revisão das 6 estruturas base e do moveset do `fg:warrior_style`:** os danos-base, sweeps, fases Startup/Active/Recovery e papéis táticos permanecem preservados, mas o mapeamento de comandos está em revisão (especialmente *Avanço Cortante*, que usava `A3`, além da revisão de consistência de *Corte Ascendente* e *Disparo de Flecha*, da convivência entre `N+A2` Bloqueio e cargas `[A2]`, e da definição de tempos mínimos de carga). Nenhum novo comando final foi fechado sem aprovação do criador.
- **Riscos técnicos pendentes antes do Input Buffer:** `world.beforeEvents.itemUse` é pontual (não informa soltura), e `onReleaseUse` consta como *pre-release* na documentação consultada — a viabilidade de captura *hold & release* estável precisa ser validada na versão alvo (`@minecraft/server` `2.12.0` / Bedrock Beta `1.27.0.22`). Permanece também pendente validar o impacto da limitação documentada de `Sneak` (até 1 tick) em interfaces touch.
- **Notas de pesquisa sobre animações personalizadas (Seção 4.9):** registradas apenas como referência para investigação futura (sem constituir dependência aprovada): fluxo Blockbench + `player.playAnimation()` na Script API sem alterar `player.entity.json` (comparado a `animation_controllers` e `attachables`); atenção a licenças (CC0/CC-BY) e compatibilidade de ossos/rig; e pacotes/ferramentas mapeadas (`Wheel of Creation: Combat Update`, `KinemIQ`, `ACCAD`, `Quaternius`, `KayKit` e o conversor `.bvh` `MCMV`).
- **Base funcional e código:** nenhuma alteração de código foi realizada nesta atualização documental. A build **`0.2.5`** (Fase 2.6) permanece como referência funcional da Fase 2 no Android Bedrock Beta `1.27.0.22`, e a prova de conceito **`0.2.6`** permanece como referência diagnóstica testada da Fase 3.
- **Estado:** Fase 3 em andamento — revisão de comandos *charge*, validação técnica de *hold & release* e aprovação dos remapeamentos pendentes antes de iniciar a implementação do Input Buffer completo.

### **Registro de atualização — v42 (17/12/2026)**
- Registrado o teste em jogo da prova de conceito `FightingCraft_Phase3_PoC_InputCapture` (`0.2.6`), realizado pelo criador após executar o checklist do pacote.
- O criador relatou que os demais cenários e regressões do checklist funcionaram, com uma exceção de captura: no controle touch, atacar o ar não gera a entrada A1 esperada por `playerSwingStart:Attack`.
- Registrado que A1 e A2 foram observados em um intervalo temporal próximo em um dos testes. Isso não confirma a sobreposição física exigida pela especificação para A3.
- Esclarecido que a PoC `0.2.6` não implementa nem dispara uma ação A3: ela apenas emite `A3? candidato` quando os ticks registrados de `playerSwingStart:Attack` e `itemUse` diferem em até 1 tick.
- Complementada a investigação da API: `WorldAfterEvents.playerButtonInput` / `PlayerButtonInputAfterEvent` fornece transições para os valores da enumeração `InputButton`, mas a enumeração oficial consultada lista apenas `Jump` e `Sneak`, sem `Attack` ou `Use`. Esse evento, portanto, não é uma solução direta documentada para a captura de A1 no touch.
- O comportamento observado no touch é consistente com o relato comunitário MCPE-241336, que permanece como registro não confirmado para outras versões/dispositivos; o teste do criador é evidência prática apenas para seu ambiente de execução.
- **Estado:** primeiro bloco da Fase 3 testado com resultado parcial. A investigação de captura A1 no touch e a decisão técnica sobre a validação de A3 permanecem pendentes. O Input Buffer completo não foi iniciado e nenhuma regra aprovada foi alterada.

### **Registro de atualização — v41 (17/12/2026)**
- Iniciada a Fase 3 com a preparação da prova de conceito `FightingCraft_Phase3_PoC_InputCapture`, versão `0.2.6`, sobre a build funcional `0.2.5`.
- A prova de conceito adiciona rastreamento no chat para todas as origens de `playerSwingStart` observadas com `fg:warrior_weapon` da sessão ativa, mantendo `EntitySwingSource.Attack` como o sinal candidato a A1.
- Adicionado `world.afterEvents.entityHitEntity` como confirmação independente de que um ataque corpo a corpo atingiu uma entidade. Esse evento não é tratado como captura de entrada quando o ataque erra.
- Mantido o reconhecimento de A1 por `playerBreakBlock` e seu cancelamento, com trace separado que identifica a origem como mineração.
- Mantido `world.beforeEvents.itemUse` como sinal de A2; a prova de conceito registra o tick do evento e agenda o trace/correlação para execução fora do callback restrito.
- Adicionado o marcador `A3? candidato` quando o evento `playerSwingStart:Attack` e o evento `itemUse` acontecem com diferença de até 1 tick. O marcador é explicitamente diagnóstico e não significa que a condição de sobreposição física foi cumprida.
- A documentação oficial consultada descreve `playerSwingStart`, `EntitySwingSource`, `itemUse`, `entityHitEntity` e `InputButton`. A enumeração documentada de `InputButton` contém `Jump` e `Sneak`, sem estados genéricos de Attack/Use; portanto, os eventos pontuais não permitem consultar diretamente a duração/sobreposição física desses botões.
- Registrado o relato não confirmado MCPE-241336 sobre ausência de `playerSwingStart` ao atacar o ar com touch em 26.40 / Script API 2.8.0. O relato é um indício, não evidência de que a mesma falha ocorre na versão testada pelo criador (Bedrock Beta 1.27.0.22 / Script API 2.12.0).
- **Estado:** a prova de conceito 0.2.6 passou por validações offline e foi empacotada; nenhum teste no Minecraft foi realizado nesta revisão. A próxima ação é importar e executar o checklist do `README_Fase3_PoC_InputCapture.md`. O Input Buffer completo permanece pendente.

### **Registro de atualização — v40 (17/12/2026)**
- Atualizado o checkpoint após a conclusão das revisões 2.5 e 2.6. A Fase 2 passa a constar como **CONCLUÍDA**.
- O criador confirmou no jogo que a revisão **0.2.5 — Fase 2.6 (Diagnóstico Direcional do Movimento)** funcionou perfeitamente no Minecraft Bedrock Beta `1.27.0.22`, em Android.
- A revisão 0.2.5 preserva o vetor bruto `MV` e acrescenta `DIR`, classificando o comando de movimento em oito direções (`F`, `B`, `L`, `R`, `FL`, `FR`, `BL`, `BR`), além de `N` e `UNK`.
- A classificação utiliza a função `classifyMovementDirection(movement)`, com `MOVEMENT_DEADZONE = 0.25` e `DIAGONAL_RATIO = 2.41421356237`. O vetor é lido uma única vez por atualização e reaproveitado na apresentação de `MV` e `DIR`. Não há transformação para coordenadas do mundo nem uso da rotação do jogador nesta revisão.
- O criador confirmou o funcionamento dos testes direcionais, incluindo diagonais, mudanças de orientação do jogador/câmera e controle touch, além da legibilidade da Action Bar e preservação das funcionalidades da revisão 0.2.4.
- A regressão confirmou a manutenção do diagnóstico D/J/A1/A2, da limpeza da Action Bar ao sair da Postura, da captura A1 nos cenários previamente testados, da proteção contra quebra de blocos com `fg:warrior_weapon` durante a Postura e da mineração normal com outras ferramentas.
- **Build de referência funcional:** `FightingCraft_Phase2_6_MovementDirection_Source.zip`, versão `0.2.5`, `@minecraft/server` `2.12.0`, `min_engine_version` `[1, 27, 0]`. Os UUIDs e os arquivos de itens/atlas foram preservados em relação à revisão 0.2.4.
- A deadzone `0.25` permanece como parâmetro configurável; o sucesso dos testes atuais não impede futura calibração caso novos dispositivos revelem diferenças.
- **Referências técnicas da classificação:** Microsoft Learn — [`InputInfo.getMovementVector()`](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputinfo?view=minecraft-bedrock-stable), que documenta o retorno `Vector2`; exemplo comunitário [JaylyMC — InputInfo](https://jaylydev.github.io/scriptapi-docs/preview/classes/_minecraft_server.InputInfo.html), utilizado como referência para a convenção dos sinais. O exemplo comunitário não é tratado como garantia oficial de comportamento em todos os dispositivos.
- **Próxima etapa:** iniciar a Fase 3 pela prova de conceito da captura de A1/A2/A3 e, em seguida, pelo Input Buffer em modo diagnóstico. A observação anterior de que A1 apareceu ao atingir criaturas e ao tentar quebrar blocos ainda não comprova que o clique de ataque no ar seja capturado independentemente de acerto; essa questão deverá ser testada antes de depender dela no reconhecedor. A simultaneidade física de A1+A2 para A3 também permanece um ponto técnico a comprovar.

### **Registro de atualização — v39 (16/12/2026)**
- Gerada a revisão candidata **FightingCraft 0.2.3 — Fase 2.4 (Diagnóstico de Inputs)** a partir do ZIP Bedrock enviado pelo criador. A base de ativação/saída da Postura, utilitários por sessão, registros de itens e atlas de sprites foi preservada; não houve reescrita do fluxo de inventário já testado.
- Adicionado diagnóstico temporário na Action Bar, exibido somente durante a Postura ativa: modo de entrada, estados atuais e pulsos de pressionamento de `D`/`J`, vetor bruto `(x,y)` e pulsos recentes de `A1`/`A2`. A Action Bar é limpa após a saída bem-sucedida da Postura.
- `D`/`J`: registrados por `world.afterEvents.playerButtonInput`, com sincronização por `Player.inputInfo.getButtonState`. O vetor de movimento é lido com `Player.inputInfo.getMovementVector`; o modo é lido de `Player.inputInfo.lastInputModeUsed`.
- `A1`: candidato a partir de `world.afterEvents.playerSwingStart`, filtrando `EntitySwingSource.Attack` e exigindo `fg:warrior_weapon` pertencente à sessão ativa. `A2`: candidato a partir de `world.beforeEvents.itemUse`, também exigindo `fg:warrior_weapon` da sessão ativa. A distinção precisa ser confirmada no jogo em teclado/mouse, gamepad e touch. Nenhum golpe ou Input Buffer é executado por este diagnóstico.
- A Action Bar mostra o vetor sem classificá-lo como `F/B/L/R`; deadzone, dominância cardinal e relação com câmera ainda não fazem parte desta revisão. Os pulsos `A1`/`A2` são apenas sinalização recente de evento e não comprovam simultaneidade física para `A3`.
- **Referências técnicas consultadas:** Microsoft Learn — `InputInfo` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputinfo?view=minecraft-bedrock-stable), `InputButton` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputbutton?view=minecraft-bedrock-stable), `InputMode` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/inputmode?view=minecraft-bedrock-stable), `PlayerButtonInputAfterEvent` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerbuttoninputafterevent?view=minecraft-bedrock-stable), `PlayerSwingStartAfterEvent` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/playerswingstartafterevent?view=minecraft-bedrock-stable), `EntitySwingSource` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityswingsource?view=minecraft-bedrock-stable) e `ScreenDisplay.setActionBar` (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/screendisplay?view=minecraft-bedrock-stable). Consultada também a referência comunitária JaylyMC `InputInfo`/`getMovementDirection` (https://jaylydev.github.io/scriptapi-docs/preview/classes/_minecraft_server.InputInfo.html), que contém exemplo concreto de leitura do vetor e exibição na Action Bar. O projeto adaptou o padrão, sem copiar código da fonte comunitária.
- **Observação de versão da API:** a página atual do módulo `@minecraft/server` no Microsoft Learn lista `2.11.0` como versão do módulo para `1.27.0-beta.0` e mostra `2.12.0-rc.1.27.0-preview.20` entre as versões disponíveis (https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/minecraft-server?view=minecraft-bedrock-stable). Como a build-base do criador foi carregada no Bedrock Beta `1.27.0.22` com a dependência declarada `2.12.0`, a revisão 0.2.3 mantém essa dependência para teste comparativo; a diferença documental não foi resolvida nem tratada como autorização para alterar o ambiente.
- **Verificações locais da revisão 0.2.3:** `node --check` sem erro de sintaxe; manifests BP/RP parseados como JSON; ZIP-fonte e `.mcaddon` íntegros, com `manifest.json` na raiz interna de cada `.mcpack`. Nenhum teste de execução no Minecraft foi realizado nesta etapa.
- **Estado da Fase 2:** diagnóstico implementado no pacote candidato, mas ainda não validado dentro do jogo. A Fase 2 permanece **EM ANDAMENTO** até o criador importar e testar os eventos/vetores nos dispositivos disponíveis. O próximo passo não é implementar o Input Buffer, mas validar primeiro este diagnóstico.

### **Registro de atualização — v38 (16/12/2026)**
- A Fase 1 (Alinhamento e Adaptação do Design para Bedrock) foi concluída. A versão de jogo confirmada para os testes atuais é Minecraft Bedrock Beta `1.27.0.22`, em Android.
- O criador confirmou o funcionamento da Fase 2.2: o Add-On foi importado/ativado e a mensagem de inicialização do script apareceu no jogo.
- A Fase 2.3 foi implementada e validada incrementalmente. A build atualmente aprovada pelo teste do criador é `FightingCraft_Phase2_3_Revision_2_VanillaIcons_Source.zip`, com versão `0.2.2` nos manifests e módulos, `min_engine_version` `[1, 27, 0]`, itens com `format_version` `1.21.90` e dependência `@minecraft/server` `2.12.0`.
- O criador confirmou no jogo o registro e funcionamento dos quatro itens, a ativação e a saída da Postura, a substituição/restauração do item de estilo e o aparecimento dos quatro sprites vanilla. A proteção dos itens comuns funcionou nos cenários testados. Isso não equivale a uma campanha completa de regressão de inventário.
- **Decisão de interface aprovada:** não manter um item separado de ativação permanentemente na hotbar durante a Postura. Ao usar `fg:warrior_style`, o script o substitui por `fg:exit_stance` no mesmo slot. Ao usar `fg:exit_stance`, o script restaura `fg:warrior_style` no slot atualmente ocupado pelo item de saída.
- `fg:switch_target` e `fg:warrior_weapon` ocupam dois espaços vazios adicionais da hotbar. A ativação exige, portanto, somente dois espaços vazios além do slot do item de estilo. Não mover nem sobrescrever itens comuns; se os espaços não existirem, a ativação é recusada.
- Os utilitários são marcados com a propriedade dinâmica `fg:session_id`. O estado de Postura do jogador utiliza `fg:stance_active`, `fg:stance_session` e `fg:stance_style`. A limpeza remove somente os IDs de utilitários associados à sessão ativa. O script não utiliza `clearAll()`.
- **Sprites:** a primeira revisão com PNGs próprios não exibiu os ícones no ambiente de teste. A Revisão 2 passou a referenciar texturas vanilla pelo atlas `FG_Addon_RP/textures/item_texture.json`, sem incluir ou redistribuir arquivos PNG do jogo. Mapeamentos testados: diamante (`textures/items/diamond`) para `fg:warrior_style`; redstone (`textures/items/redstone_dust`) para `fg:exit_stance`; bússola (`textures/items/compass_item`) para `fg:switch_target`; espada de ferro (`textures/items/iron_sword`) para `fg:warrior_weapon`.
- **Referência de pesquisa:** Mojang `bedrock-samples`, `resource_pack/textures/item_texture.json` (https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/textures/item_texture.json); Microsoft Learn, `minecraft:icon` (https://learn.microsoft.com/en-us/minecraft/creator/reference/content/itemreference/examples/itemcomponents/minecraft_icon?view=minecraft-bedrock-stable). Consultadas em 16/12/2026. As fontes foram usadas para conferir a estrutura do atlas e as chaves/caminhos; nenhum PNG vanilla foi copiado para o Add-On.
- **Nota de compatibilidade:** os JSONs da Revisão 2 utilizam `minecraft:icon.texture` com as chaves definidas no atlas, e essa implementação foi confirmada funcional no jogo do criador. A documentação atual marca `texture` como obsoleta e documenta `textures.default`; a eventual migração deverá ser feita em teste isolado, sem substituir a build funcional antes de confirmar os sprites.
- **Ponto técnico para a futura progressão:** na saída, o script atual recria um `ItemStack` básico `fg:warrior_style`. Como o item ainda não contém dados de tier, isso não afetou os testes atuais; antes de implementar progressão, a rotina deve preservar propriedades dinâmicas e metadados do item original.
- **Estado da Fase 2:** estrutura, quatro itens, Postura, utilitários e sprites estão validados. A Fase 2 permanece em andamento até implementar/testar o diagnóstico visual de `D`, `J`, `A1`, `A2`, vetor de movimento, modo de entrada e estado da Postura.

### **Registro de atualização — v37 (15/12/2026)**
- O criador decidiu abandonar a implementação Java/Fabric e retomar o FightingCraft exclusivamente como Add-On para Minecraft Bedrock Edition, priorizando a facilidade de testar as mecânicas no jogo.
- A versão Java deixa de ser uma frente ativa. As decisões de design das Etapas 1 a 9 que não dependem da arquitetura Java foram preservadas como objetivos de jogabilidade e adaptadas à camada técnica Bedrock.
- Aprovado o retorno ao modelo Bedrock de Postura de Combate controlada por três itens utilitários temporários na hotbar: `fg:exit_stance` (sair da postura), `fg:switch_target` (adquirir/trocar alvo) e `fg:warrior_weapon` (item principal de combate/entrada do moveset). O item `fg:warrior_style` é usado para ativar a postura.
- Trinkets, slot de acessório no grupo `hand`, keybinds Fabric, Java 21, Gradle, Mixins e dependências Java deixam de fazer parte da arquitetura ativa.
- O criador aprovou reintroduzir controles **touch** no escopo, junto com teclado/mouse e gamepad. Não é necessário simplificar, facilitar ou criar uma notação alternativa para touch; a mesma lógica de comandos deve ser mantida, respeitando as limitações reais de captura da API.
- Adicionada regra obrigatória de pesquisa: antes de implementar cada sistema, procurar fontes com código funcional que possa ser reaproveitado/adaptado; priorizar documentação e exemplos oficiais, depois repositórios open-source e guias comunitários; verificar versão, API, licença e atribuição; registrar as fontes; não copiar código sem licença compatível nem incorporar código proprietário do Minecraft.
- Atualizada a arquitetura para JavaScript + `@minecraft/server` + Behavior Pack + Resource Pack. A versão exata do Bedrock e do módulo Script API permanece pendente de confirmação no dispositivo do criador.
- Registradas APIs Bedrock preliminares para input, eventos de balanço/uso de item, movimento, câmera, busca de entidades, dano, projéteis, knockback e inventário. A existência de uma API não é tratada como prova de equivalência completa; cada mecânica deverá ser validada no Bedrock real.
- Registrada a limitação documentada de `InputButton.Sneak` em touch: o evento pode durar no máximo 1 tick mesmo quando o dedo permanece pressionado. Também foi registrado que a enumeração atual documenta Jump/Sneak, enquanto A1/A2 deverão ser capturados por eventos de balanço/uso de item e testados.
- A simultaneidade física de `A1+A2` e a implementação exata de `A3` continuam sendo risco técnico a comprovar; nenhuma alteração à regra de design será feita sem discussão e aprovação do criador.
- O contorno luminoso de alvo usado como referência no Java não é presumido disponível no Bedrock. Partículas ou indicador customizado são alternativas para pesquisa/protótipo, sem decisão visual definitiva.
- O arquivo `FightingCraft_Phase2_Prototype.zip` encontrado na biblioteca contém uma estrutura Java/Fabric/Trinkets; foi classificado como protótipo legado e não deve ser usado como base do Add-On Bedrock.
- Atualizadas as cinco fases do projeto para o fluxo Bedrock, com Fase 2 dedicada à estrutura BP/RP, quatro itens iniciais, ativação/saída e diagnóstico de inputs, priorizando pacote importável e teste no Android.


  - **12/12/2026 — Aprovação da Etapa 8 e início da Etapa 9:**
      - O criador aprovou a rota principal de tiers do `fg:warrior_style`: Madeira → Pedra → Ferro → Diamante → Netherita. Ouro foi excluído da rota principal do MVP; poderá ser reconsiderado como variante lateral ou conteúdo futuro.
      - Aprovada a obtenção normal dos estilos por descoberta/aquisição no mundo. O mecanismo específico não foi decidido: drops, baús/loot de estruturas, pesca ou outro método permanecem alternativas em aberto. Inventário Criativo e comandos ficam como facilidades de desenvolvimento/teste, não como definição de obtenção normal.
      - Aprovada a Mesa de Ferraria como estação para todas as evoluções de tier.
      - Aprovados os catalisadores principais: Madeira → Pedra (pedra ou material derivado de pedra); Pedra → Ferro (lingote de ferro); Ferro → Diamante (diamante); Diamante → Netherita (lingote de netherita + Molde de Melhoraria de Netherita). Quantidades, custos totais e materiais secundários permanecem por definir.
      - Aprovado que a evolução atualize o mesmo item de estilo para o tier seguinte, preservando sua identidade e dados relevantes. O tier será armazenado no item de estilo, não nos implementos visuais.
      - Aprovado que a evolução por tier altere somente dano/cadência conforme as regras já definidas para os golpes; o Disparo de Flecha permanece com 6 pontos fixos e os demais parâmetros (alcance, fases, knockback, impulsos, Dash e Bloqueio) permanecem constantes no MVP.
      - A Etapa 8 foi marcada como concluída no planejamento. Iniciada a Etapa 9 — Situações excepcionais e multiplayer.
  - **12/12/2026 — Aprovação da Etapa 7 e início da Etapa 8:**
      - O criador aprovou integralmente os oito grupos de decisões da seção 3.9 (Etapa 7 — Integração com o combate vanilla). A Etapa 7 foi marcada como concluída no planejamento.
      - Aprovado o uso do pipeline de dano vanilla (`LivingEntity.damage(...)`) com `DamageSource` adequado e atacante identificado; o FightingCraft define o dano-base e o Minecraft aplica as regras defensivas e de dano final compatíveis.
      - Aprovada a preservação de armadura, toughness, encantamentos defensivos, Resistência, Absorção, imunidades, escudos físicos dos alvos, desgaste vanilla dos equipamentos físicos dos alvos e invulnerabilidade temporária do Minecraft.
      - Aprovado que encantamentos ofensivos de itens reais segurados pelo jogador não afetem habilidades virtuais. O Corte Rápido pode reproduzir críticos vanilla; Avanço Cortante e Corte Ascendente não recebem crítico vanilla no MVP; Disparo de Flecha permanece com 6 pontos fixos e sem crítico aleatório.
      - Aprovado que Força e Fraqueza afetem ataques corpo a corpo do estilo de forma equivalente à espada vanilla; os 6 pontos fixos do Disparo de Flecha não são alterados por esses efeitos no MVP.
      - Aprovado que ataques elegíveis de machado desativem o Bloqueio virtual por 5 segundos, acompanhando a regra do escudo vanilla. O Bloqueio continua virtual, frontal, sem durabilidade, parry ou contra-ataque automático.
      - Aprovado que modelos virtuais de espada, escudo e arco não possuam durabilidade; armaduras e escudos físicos dos alvos seguem desgaste vanilla aplicável.
      - Aprovada a atribuição de dano/projéteis ao jogador atacante para aggro, estatísticas, crédito de abate, loot e regras de PvP conforme o pipeline vanilla. Equipes e friendly fire serão especificados na Etapa 9.
      - Iniciada a Etapa 8 — Progressão e Evolução do `fg:warrior_style`. A rota sugerida Madeira → Pedra → Ferro → Diamante → Netherita, a exclusão do Ouro da rota principal, a obtenção do item inicial, a estação de evolução e os catalisadores foram apresentados como propostas e ainda não foram aprovados.
  - **04/12/2026:**
      - Criação e consolidação da documentação técnica oficial e GDD do projeto.
      - Definição do modelo de ativação condicional por item empunhado na mão principal, namespace `fg:` em inglês (`snake_case`) e roteiro em 5 fases.
      - Definida a diretriz *Vanilla-First* e o conceito de mecânica alternativa de combate integrada ao Minecraft normal.
      - Definido iniciar com 1 estilo equilibrado (`fg:warrior_style`, arquétipo Ryu, Espada da Madeira até Netherita via Crafting/Forja + Arco e Flecha como especial + Bloqueio em `N+A2`).
      - Definido o catálogo conceitual de 10 estilos futuros, balanceamento assimétrico por tiers, obtenção futura (instrutores, baús, pesca) e ferramentas contra alvos voadores/bosses.
  - **08/12/2026:**
      - Redefinido o sistema de *motion inputs* para usar apenas combinações de **Agachar (`D`)**, **Pulo (`J`)** e **Ataques (`A1`, `A2` e `A3`)**, reservando os direcionais apenas para movimentação/mobilidade.
      - Aprovados os **itens temporários de teste** (`fg:test_arrow_shot`, `fg:test_rising_slash`, `fg:test_dash_slash`) obtidos via inventário/comando.
      - Aprovada a mecânica de **Toque Duplo (`Dir > Dir` — Dash)** e **Toque Duplo + Segurar (`Dir > [Dir]` — Corrida)** nas 4 direções, além das **6 estruturas base de comando**.
  - **09/12/2026:**
      - Descartados os controles sensíveis ao toque (*touch*): o design passa a focar exclusivamente em **Gamepad** e **Teclado + Mouse**.
      - Definida a arquitetura dupla no planejamento: manter tanto o **Addon Bedrock** quanto o **Mod Java (Fabric 1.21.1)** documentados em alto nível, deixando os detalhes técnicos específicos de cada arquitetura para quando a respectiva frente for iniciada.
      - Definido que no **Mod Java** serão utilizados **atalhos diretos** de teclado/gamepad para postura e Lock-on, mantendo apenas o estilo equipado.
      - Aprovada a **Opção 1** para o mapeamento dos golpes especiais do `fg:warrior_style`: **Disparo de Flecha** (`D > D+A2`), **Corte Ascendente** (`D > J+A1`) e **Avanço Cortante** (`D > D > J+A3`).
      - Registrada a previsão futura dos **Supers** como sequências encadeadas de comandos e golpes (a detalhar em versão futura).
  - **11/12/2026:**
      - Definido o título provisório **FightingCraft** para o projeto.
      - Adicionada a experiência prévia do criador em **Python** e **C/C++** no perfil técnico da Seção 1.1.
      - Adicionada a **câmera em terceira pessoa** (estilo jogo de luta 3D) ao ativar a Postura de Combate nos Pilares de Design e na Seção 3.1.
      - Alterado o *Storm Style* para **Copper Style (`fg:copper_style`)**, alinhado à temática de cobre e para-raios do Minecraft.
      - Organizados os 3 tópicos de refinamento como próximos passos sequenciais na Seção 1.3 e Fase 1.
      - Aprovada a **Opção B (Notação Compacta — Padrão FGC)** com siglas (`N`, `D`, `J`, `F/B/L/R`, `A1/A2/A3`) e operadores (`>`, `+`, `[ ]`, `~`, `xx`), atualizando todas as referências de golpes e estruturas do documento.
      - Ampliada a lista de próximos passos da Fase 1 para incluir a especificação do Input Buffer, Dash/Corrida, relação entre equipamento e Postura de Combate, regras do Lock-on, parâmetros dos golpes, integração com o combate vanilla, progressão por tier, tratamento de exceções/multiplayer e compatibilidade das duas frentes.
      - Aprovada a interpretação de `N` como ausência de entradas de postura (`D` e `J`), sem bloquear a movimentação direcional.
      - Aprovada a base inicial do Input Buffer para validação: janela máxima de 6 ticks entre entradas sequenciais, tolerância de simultaneidade de 1 tick, leitura de `D`/`J` por borda de subida, repetição somente após soltar e pressionar novamente, buffer individual por jogador e limpeza após reconhecimento, expiração ou saída da postura.
      - Esclarecido que, no comando `D > J+A1` do Corte Ascendente, o jogador deve soltar `D` antes de pressionar `J`; `A1` deve ocorrer junto de `J` ou dentro da tolerância de simultaneidade.
      - Aprovada a regra de precedência para estruturas sobrepostas: quando mais de uma estrutura completa puder corresponder à mesma sequência de entradas, prevalece a estrutura completa mais longa/específica; assim, `D > J > D+A1` tem prioridade sobre `J > D+A1` quando ambas puderem ser reconhecidas a partir do mesmo conjunto de entradas.
      - Definido que cada item numerado dos próximos passos da Fase 1 corresponde a uma etapa completa de trabalho; assuntos relacionados serão discutidos e validados em conjunto antes de avançar para a etapa seguinte.
      - Aprovada a especificação detalhada do Input Buffer: leitura por borda de subida também para `A1`/`A2`; exigência de sobreposição real em combinações simultâneas; espera de até 1 tick para distinguir `A1`/`A2` individuais de `A3`; regra de soltura de `D` específica para `D > J+A1` e regra própria para a estrutura 6; rejeição de `D+J` no mesmo tick; cancelamento e reavaliação de entradas incompatíveis; expiração individual e condições de limpeza do buffer.
      - Mantidos como provisórios, até validação prática no Minecraft, os valores de 6 ticks para sequências, 1 tick para simultaneidade e a latência de até 1 tick para distinguir entradas individuais de `A3`. A especificação da Etapa 2 foi concluída; a validação prática foi transferida para a campanha integrada de testes posterior ao planejamento completo.
      - Alterado o fluxo de trabalho a pedido do criador: concluir primeiro todas as etapas de planejamento, incluindo um plano integrado de testes, antes de iniciar a campanha prática de validação de jogabilidade. Os testes serão executados depois da implementação dos componentes necessários e agrupados por conjuntos de mecânicas relacionadas.
      - Adicionada a Etapa 12 da Fase 1 para elaborar e aprovar o plano integrado de testes, com pré-condições, ambientes, dispositivos, passos, resultados esperados, critérios de aprovação e evidências.
      - Reorganizadas as Fases 2 a 5 para separar preparação do ambiente, implementação dos sistemas, implementação do moveset/progressão e campanha integrada de testes/refinamento/empacotamento.
      - Elaborada a proposta detalhada da Etapa 3 (**Dash e Corrida**) na Seção 3.5, incluindo reconhecimento do toque duplo, parâmetros iniciais do Dash, transição para Corrida, restrições, interrupções, Lock-on, diagonais e cenários para a campanha integrada de testes.
      - Aprovado pelo criador que a transição Dash→Corrida será solicitada ao manter a segunda entrada durante a fase inicial; que não haverá Dash aéreo no MVP; e que a Corrida utilizará o sprint nativo do Minecraft, sem multiplicador próprio. O Dash continua previsto nas quatro direções; o sprint não será artificialmente estendido a direções/estados que o Minecraft não suporte. Esta decisão substitui a proposta anterior de garantir Corrida acelerada em F/B/L/R.
      - Registrado que os parâmetros numéricos do Dash, o tempo exato da transição e a integração técnica com o sprint vanilla permanecem pendentes de aprovação/calibração e verificação por plataforma. Referência de controles: [Minecraft Controls — Mojang](https://www.minecraft.net/en-us/article/minecraft-controls), que documenta os controles padrão de sprint para teclado e gamepad.
      - Criada a Subseção 3.5.13 com uma proposta consolidada para a Etapa 3: janela do toque duplo de 5 ticks, Dash com duração de 3 ticks, deslocamento de referência de 1,5 bloco, cooldown compartilhado de 10 ticks, regras de interrupção, restrições, diagonais e integração com Lock-on. Todos esses parâmetros permanecem como propostas até aprovação do criador.
      - Corrigida a especificação de Dash após esclarecimento do criador: o reconhecimento exige um novo padrão pressionar–soltar–pressionar na mesma direção. Se o jogador já estiver segurando a direção para se movimentar, precisa soltá-la primeiro para rearmar o reconhecimento; a pressão que já estava ativa não conta como primeiro toque.
      - Definido que o Dash não pode ser cancelado voluntariamente pelo jogador: soltar/trocar direção ou pressionar comandos de postura/ataque não encerra nem encurta o impulso. Interrupções ficam limitadas a colisões impeditivas, controles externos/knockback e invalidação do estado de combate/jogador. O tratamento das entradas de ataque durante o Dash será detalhado nas etapas de moveset e integração com combate.
      - Corrigida a integração da Corrida: `Dir > [Dir]` deve solicitar automaticamente o sprint nativo do Minecraft, sem exigir Ctrl ou clique do analógico esquerdo como segunda ação e sem velocidade customizada. A viabilidade de solicitar o estado nativo será investigada por plataforma; nenhuma alternativa será adotada sem aprovação.
      - Esclarecida a câmera da Postura de Combate: será uma câmera dinâmica de terceira pessoa, inspirada em jogos de luta 3D como Tekken e Soulcalibur. O jogador não poderá controlar manualmente a câmera durante a postura; o sistema controlará enquadramento e acompanhamento. Os detalhes serão especificados na Etapa 5 (Lock-on).
      - Registrada uma proposta técnica inicial sobre a diferença entre manter a direção pressionada e acionar o sprint nativo, baseada nos controles padrão documentados pelo Minecraft. Essa proposta foi posteriormente corrigida pelo criador: a sequência `Dir > [Dir]` deve solicitar o sprint nativo automaticamente, sem exigir Ctrl/manete esquerdo adicional. A investigação agora se limita a verificar como implementar essa solicitação em cada API/plataforma, sem substituir a mecânica por velocidade customizada.
      - Aprovados pelo criador os parâmetros numéricos da Etapa 3: janela do toque duplo de 5 ticks (250 ms), duração do Dash de 3 ticks (150 ms), deslocamento de referência de aproximadamente 1,5 bloco, cooldown compartilhado de 10 ticks (500 ms) e manutenção da segunda direção por 3 ticks para solicitar a Corrida nativa. Os valores são parâmetros-alvo de projeto e serão calibrados na campanha integrada de testes.
      - Encerrado o planejamento da Etapa 3 (**Dash e Corrida**). A investigação técnica do pedido de sprint nativo em Bedrock/Java foi remetida à etapa de compatibilidade; a câmera e o Lock-on à Etapa 5; o tratamento de entradas de combate durante o Dash às Etapas 6 e 7; as restrições de estados excepcionais à Etapa 9; e a calibração de gamepad à Etapa 10/campanha integrada.
      - Iniciada a Etapa 4 (**Equipamento e Postura de Combate**) com proposta detalhada para requisito do item-base, mão principal, estilo ativo individual, ativação por plataforma, fluxo de saída, três utilitários temporários do Bedrock, proteção/restauração da hotbar e preservação de itens de teste. As propostas permanecem pendentes de aprovação do criador.
  - **11/12/2026 — Redefinição do escopo e Etapa 4:**
      - A pedido do criador, o desenvolvimento ativo passa a focar exclusivamente no **Minecraft Java Edition 1.21.1**, com **Java 21** e **Fabric**. A versão Bedrock fica suspensa, fora do escopo de implementação e testes deste ciclo, podendo ser reconsiderada futuramente.
      - A seleção de estilo deixa de depender de item na mão principal: foi aprovada a criação de um **slot equipável dedicado** para itens de estilo, com capacidade para **um único item**, limitando o jogador a um estilo equipado por vez.
      - Os itens utilitários de hotbar (`fg:exit_stance`, `fg:switch_target` e `fg:warrior_weapon`) e as rotinas de proteção/restauração da hotbar são específicos do plano Bedrock e ficam fora do escopo Java atual.
      - A saída da Postura de Combate **não interrompe um Dash já iniciado**. O impulso termina seus ticks restantes com vetor e cooldown originais; a saída limpa os reconhecedores e impede novos Dashes enquanto a postura estiver inativa.
      - A pesquisa preliminar identificou Accessories e Trinkets como APIs candidatas para slots equipáveis em Fabric 1.21.1. Nenhuma biblioteca/dependência foi escolhida; a decisão será tomada na Etapa 10 após avaliar interface, validação, manutenção, sincronização, licença e impacto na instalação.

      - Concluído o planejamento da Etapa 4 (**Equipamento e Postura de Combate**): durante a Postura, os comandos gerais de jogo que não sejam movimentação, agachamento, pulo ou ataques serão bloqueados. Atalhos próprios do FightingCraft necessários para gerenciar a Postura e o Lock-on são exceções. A restrição impede abrir o inventário ou manipular normalmente o slot de estilo durante a postura; alterações externas serão tratadas na Etapa 9.
      - A Etapa 4 foi encerrada no planejamento. A definição técnica e visual do slot equipável, seleção da biblioteca/dependência e mapeamento exato dos comandos bloqueados foram remetidos à Etapa 10.
      - Iniciada a Etapa 5 (**Lock-on e Câmera Dinâmica**), com proposta detalhada para elegibilidade e aquisição de alvos, alcance de 16 blocos, cone frontal de 120 graus, prioridade angular/distância, troca cíclica manual, alcance de manutenção de 20 blocos, perda/substituição de alvo, movimentação relativa e enquadramento automático da câmera. Esses parâmetros e regras permanecem pendentes de aprovação do criador.
  - **11/12/2026 — Aprovação da Etapa 5 e início da Etapa 6:**
      - Aprovadas integralmente as regras propostas para o Lock-on e a câmera dinâmica: Lock-on opcional durante a Postura; seleção de um alvo prioritário por jogador; elegibilidade de entidades vivas (incluindo jogadores, criaturas e chefes, excluindo entidades não vivas, mortas, removidas e espectadores); sem filtro obrigatório de hostilidade/equipe no MVP; aquisição até 16 blocos dentro de cone frontal de 120°; prioridade por menor diferença angular e depois distância, com desempate estável; linha de visão exigida na aquisição; troca manual por atalho separado, determinística e cíclica; manutenção até 20 blocos; tolerância a obstruções temporárias; substituição automática quando o alvo se torna inválido; movimentação relativa (`F` aproxima, `B` recua, `L/R` orbitam, diagonais combinam vetores); um único alvo prioritário em combates com múltiplos oponentes.
      - Aprovado o comportamento da câmera durante toda a Postura: terceira pessoa dinâmica, sem controle manual. Sem Lock-on, acompanha o jogador; com Lock-on, enquadra jogador e alvo usando o ponto médio como referência, ajustando distância, altura e ângulo. Transições devem ser suaves, com prevenção de clipping e tratamento de alvos voadores/grandes.
      - Encerrado o planejamento da Etapa 5. Detalhes técnicos de keybinds, algoritmos, parâmetros numéricos da câmera, prevenção de clipping e sincronização ficam remetidos à Etapa 10; os cenários de validação ficam reservados à Etapa 12.
      - Iniciada a Etapa 6 (**Parâmetros dos golpes do `fg:warrior_style`**) com uma proposta de dano-base, alcance/área, duração, cooldown, knockback, impulsos e projétil. Os valores propostos usam a referência do tier de Espada de Madeira e não alteram as decisões futuras sobre escalonamento (Etapa 8) ou integração vanilla (Etapa 7).
      - Definida pelo criador a diretriz de dano-base do **Corte Rápido (`N+A1`)**: o dano por acerto deve ser igual ao dano de ataque-base da espada vanilla do mesmo material/tier do item de estilo. Referências de Java Edition: Madeira 4, Pedra 5, Ferro 6, Ouro 4, Diamante 7 e Netherita 8 pontos de dano. A ordem/seleção dos tiers permanece para a Etapa 8; aplicação de críticos, encantamentos e outros modificadores permanece para a Etapa 7. A equivalência é por acerto e não determina igualdade de DPS.

      - Corrigida a interpretação da equivalência do **Corte Rápido (`N+A1`)** após esclarecimento do criador: 'ataque normal de espada' significa reproduzir tanto o dano-base quanto a velocidade/cadência de ataque da espada vanilla do mesmo material/tier. Assim, a velocidade de ataque será 1,6, com recuperação nominal de 0,625 s, respeitando a recarga nativa. Foi removida a proposta anterior de cooldown próprio de 8 ticks. Modificadores como críticos e encantamentos continuam remetidos à Etapa 7. Alcance, área/janela ativa e knockback continuam como parâmetros próprios ainda sujeitos à aprovação.
  - **11/12/2026 — Proposta de Bloqueio com escudo vanilla:**
      - A partir da sugestão do criador, foi elaborada uma proposta para substituir a mecânica defensiva customizada do Bloqueio (`N+A2`) pelo comportamento nativo de `minecraft:shield`.
      - A proposta utiliza o escudo na mão secundária e `A2` como comando de uso, preservando o atraso de ativação, arco de proteção, lista de ataques bloqueáveis, durabilidade, efeitos e desativação por machados do Minecraft Java 1.21.1.
      - Foram removidos da proposta os parâmetros customizados anteriores de 8 ticks de duração, redução de 50% e cooldown de 12 ticks. A proposta ainda aguarda aprovação, especialmente quanto à exigência de escudo na mão secundária e ao comportamento de `A2` quando não houver escudo.

      - **11/12/2026 — Revisão do equipamento virtual e do Bloqueio/Disparo de Flecha:** o criador esclareceu que cada estilo fornece virtualmente todos os equipamentos necessários enquanto a Postura de Combate estiver ativa. O jogador não precisa possuir os itens físicos correspondentes no inventário ou na mão secundária para executar as habilidades. Os implementos do estilo são representações de habilidades e não possuem durabilidade.
      - Corrigida a proposta do Bloqueio (`N+A2`): deixa de exigir um escudo físico (`minecraft:shield`) na mão secundária. O Warrior Style disponibiliza um escudo virtual; seu comportamento é inspirado no escudo vanilla, mas pode ser adaptado às regras do FightingCraft. O escudo virtual não possui durabilidade. A proposta anterior de exigir um escudo real e aplicar desgaste foi superada.
      - Definido que ataques e movimentos dos estilos podem se basear em armas, itens, entidades, projéteis e comportamentos vanilla, mas não ficam obrigatoriamente limitados às regras originais do Minecraft.
      - Definido que o Disparo de Flecha (`D > D+A2`) utilizará o arco normal como referência, em vez da besta. O arco virtual e a flecha são fornecidos pelo estilo durante a Postura; não se exige arco/flecha física no inventário. A Espada de Ferro foi sugerida como associação temática plausível para o arco normal, mas não existe correspondência de tier no Minecraft e a relação de dano/progressão permanece em aberto.
      - Adicionada como proposta para o Disparo de Flecha a possibilidade de iniciar a carga ao reconhecer `D > D+A2`, manter `A2` pressionado para carregar e disparar ao soltar. O dano de referência depende da carga do arco normal; o valor fixo anterior de 4 pontos foi retirado como decisão presumida até a escolha do modelo de carga e do escalonamento.


  - **11/12/2026 — Revisão do Disparo de Flecha:**
      - O criador rejeitou a proposta de carregar o arco mantendo `A2` e disparar ao soltar, por considerar que a espera tornaria o combate menos dinâmico. A mecânica de carga do arco vanilla não fará parte do Disparo de Flecha do FightingCraft.
      - Nova proposta para avaliação: reconhecer `D > D+A2` e disparar a flecha imediatamente, sem exigir manter ou soltar `A2` após o reconhecimento. O projétil terá velocidade inicial e dano fixos por disparo, ainda a definir; o cooldown proposto de 24 ticks permanece pendente de aprovação. O arco normal continua como referência de identidade, não como limitação obrigatória de funcionamento.


  - **12/12/2026 — Proposta de dano dos golpes especiais com referência em espada encantada:**
      - O criador propôs que as outras habilidades ofensivas tenham dano superior ao Corte Rápido, considerando a maior dificuldade de execução das sequências especiais.
      - Recomendada Afiação V (Sharpness V) como referência universal, por aumentar o dano contra qualquer entidade. Na Java Edition, o bônus de Afiação é `0,5 × (nível + 1)`; no nível V, acrescenta 3 pontos de dano.
      - Adicionada uma tabela de referência por tier: Madeira 7, Pedra 8, Ferro 9, Ouro 7, Diamante 10 e Netherita 11 pontos, considerando espada base + Afiação V.
      - Proposto que Corte Ascendente e Avanço Cortante usem o valor da espada do mesmo tier com Afiação V como referência, substituindo os valores provisórios anteriores (5 e 6 pontos) caso seja aprovado. O Corte Rápido permanece com dano e cadência de espada vanilla sem bônus de Afiação presumido.
      - Para o Disparo de Flecha, registrada a alternativa de usar 9 pontos como referência fixa (Espada de Ferro + Afiação V), coerente com a associação temática sugerida pelo criador, ou fazer o dano acompanhar o tier do Warrior Style. A escolha permanece pendente.
      - Esclarecido que a tabela serve como referência de balanceamento; não implica itens físicos, durabilidade ou aplicação literal do encantamento aos implementos virtuais. Modificadores vanilla reais continuam remetidos à Etapa 7.


  - **11/12/2026 — Revisão do dano dos golpes especiais após feedback do criador:**
      - O criador considerou Afiação V excessiva porque as habilidades já oferecem vantagens próprias além do dano. A referência de Afiação V foi retirada como proposta de balanceamento.
      - Nova proposta moderada: Avanço Cortante utiliza dano-base da espada do mesmo tier +1 ponto (equivalente ao bônus de Afiação I); Corte Ascendente utiliza dano-base +1,5 ponto (equivalente a Afiação II), ficando 0,5 ponto acima do Avanço Cortante devido à maior dificuldade de execução e à função antiaérea.
      - Para o Disparo de Flecha, o criador pediu somente o dano padrão como referência inicial de teste. Foi proposta a aplicação fixa de 6 pontos por flecha, equivalente ao disparo de arco vanilla em carga normal máxima não crítica, sem encantamentos. O FightingCraft mantém o disparo instantâneo, sem reproduzir a carga do arco; os 6 pontos são apenas uma referência de dano.
      - Os novos valores são propostas para aprovação e calibração na campanha integrada de testes; não foram marcados como decisões finais de balanceamento.
  - **11/12/2026 — Aprovação dos danos-base dos golpes especiais (Etapa 6):**
      - O criador aprovou a tabela de dano-base para o planejamento do `fg:warrior_style`: Corte Rápido reproduz o ataque normal da espada vanilla do mesmo material/tier, incluindo dano-base e cadência/recarga nativa; Avanço Cortante utiliza dano-base da espada do tier +1 ponto; Corte Ascendente utiliza dano-base +1,5 ponto; Disparo de Flecha utiliza 6 pontos fixos como referência inicial de teste, sem carga e sem escalonamento por tier.
      - Os bônus equivalentes a Afiação I e Afiação II são apenas referências matemáticas de balanceamento; não implicam aplicação literal dos encantamentos aos golpes.
      - A tabela de referência aprovada é: Madeira — Corte Rápido 4, Avanço 5, Corte Ascendente 5,5; Pedra — 5, 6, 6,5; Ferro — 6, 7, 7,5; Ouro — 4, 5, 5,5; Diamante — 7, 8, 8,5; Netherita — 8, 9, 9,5 pontos de dano. A seleção e ordem dos tiers usados na progressão continuam reservadas à Etapa 8.
      - O valor de 6 pontos do Disparo de Flecha foi aprovado somente como referência inicial para testes; não constitui decisão imutável de balanceamento final. O disparo imediato por `D > D+A2`, sem carga, permanece como comportamento aprovado para o planejamento; velocidade e trajetória do projétil ainda serão especificadas.
      - A aprovação cobre os danos-base mencionados, não encerra toda a Etapa 6. Alcance, área, duração/janela ativa, cooldowns, knockback, impulsos, regras detalhadas do Bloqueio e parâmetros físicos do projétil continuam pendentes de definição e calibração na campanha integrada de testes.

## **6.1. Registro complementar — 12/12/2026**
  - **12/12/2026 — Revisão integrada dos parâmetros da Etapa 6:**
      - Registrada a proposta do criador de usar o alcance de uma espada vanilla como referência para golpes corpo a corpo e o arco vanilla como referência para o Disparo de Flecha.
      - Definido como diretriz visual que a espada permaneça na mão principal na maior parte da Postura; durante o Bloqueio, um escudo virtual aparece na mão esquerda; durante o Disparo de Flecha, o arco substitui visualmente a espada. Essas representações não alteram o inventário real.
      - Registrada a proposta de usar sweep horizontal no Avanço Cortante e sweep vertical customizado no Corte Ascendente; o Corte Rápido não utiliza sweep.
      - Adicionadas propostas de startup, active, recovery e cooldown por golpe, ainda pendentes de aprovação.
      - Esclarecida a distinção entre flecha de arco totalmente carregado normal (6 pontos) e carga crítica (dano variável de 6 a 11); recomendada a referência não crítica para preservar os 6 pontos fixos aprovados.


  - **12/12/2026 — Revisão dos tempos dos golpes e metodologia de inspeção do código vanilla:**
      - O criador decidiu que os golpes do moveset não terão cooldown separado: a disponibilidade será controlada integralmente pelas fases **Startup, Active e Recovery**. O término do Recovery libera a próxima execução; não haverá um segundo temporizador adicional. A recarga nativa do Corte Rápido permanece porque faz parte do ataque normal de espada vanilla, e o cooldown próprio do Dash permanece porque é uma regra independente de mobilidade.
      - A tabela de tempos da Etapa 6 foi revisada para remover as colunas e valores de cooldown dos golpes especiais. Os tempos propostos de Startup/Active/Recovery permanecem sugestões pendentes de aprovação e calibração na campanha integrada.
      - O criador solicitou que o desenvolvimento do mod Java utilize a inspeção do código vanilla correspondente à versão exata Minecraft 1.21.1. Foi adicionada à arquitetura a diretriz de gerar/consultar fontes decompiladas e mapeadas via Fabric Loom, estudar os métodos relevantes e só então decidir entre API, reutilização direta ou Mixin.
      - Registrada a observação técnica de que Minecraft Java Edition não é licenciado como software open-source, mas o ambiente de modding permite gerar e ler localmente fontes decompiladas/mapeadas. Essas fontes serão utilizadas para estudo; o repositório FightingCraft conterá apenas o código próprio do mod.
      - Para o sweep, ficou estabelecido como plano técnico investigar `PlayerEntity.attack(Entity)` e `PlayerEntity.spawnSweepAttackParticles()` em 1.21.1. O sweep vertical não será presumido como uma simples troca de eixo: se o comportamento vanilla não oferecer um ponto de extensão adequado, será criado um controlador próprio com hitbox vertical e vetor de knockback para cima, reaproveitando apenas as partes vanilla compatíveis.


  - **12/12/2026 — Aprovação dos tempos de combate e método de consulta ao código vanilla:**
      - O criador aprovou os tempos iniciais de Startup/Active/Recovery propostos para Bloqueio, Disparo de Flecha, Corte Ascendente e Avanço Cortante, conforme tabela 12.4. Esses tempos substituem qualquer cooldown separado para os golpes; a disponibilidade é determinada pelo término do Recovery.
      - Permanecem distintos a recarga nativa do ataque de espada no Corte Rápido e o cooldown independente do Dash.
      - A calibração prática dos tempos, alcance, hitboxes, trajetória e knockback será feita na campanha integrada de testes.
      - Aprovada como diretriz de desenvolvimento a consulta ao código Minecraft Java 1.21.1 gerado/decompilado e mapeado pelo Fabric Loom antes de definir a implementação de cada mecânica. O repositório FightingCraft conterá apenas o código próprio do mod, não fontes proprietárias do Minecraft.
      - Para o sweep vertical, a implementação deverá primeiro inspecionar a lógica vanilla e reutilizar as partes compatíveis; se o sweep vanilla não oferecer orientação vertical configurável, será criado um controlador/hitbox vertical própria, reaproveitando seleção de alvos, filtros, dano, knockback e feedback onde tecnicamente adequado.

  - **12/12/2026 — Política de entradas durante Recovery (Etapa 6):**
      - O criador decidiu que entradas destinadas a iniciar novos golpes durante o Recovery serão simplesmente ignoradas. Não haverá armazenamento do próximo golpe, preservação de sequências parciais nem execução automática quando o Recovery terminar.
      - Após o Recovery, o jogador deverá iniciar uma nova sequência válida de comandos para executar outro golpe. A movimentação normal permanece independente; a regra se aplica ao reconhecimento e ao acionamento de novos ataques.

  - **12/12/2026 — Pesquisa preliminar de reaproveitamento do código vanilla (Java 1.21.1):**
      - Pesquisados os mapeamentos/documentação Yarn `1.21.1+build.1`, documentação Fabric Loom e EULA. Confirmado que o Minecraft não é open-source, mas o Fabric Loom permite gerar fontes decompiladas/mapeadas localmente para estudo; as fontes da Mojang não devem ser publicadas nem incluídas no repositório.
      - Identificado `PlayerEntity.attack(Entity)` como principal candidato para reproduzir o Corte Rápido vanilla, junto dos métodos de progresso da recarga. A leitura do fonte gerado deverá confirmar como a arma ativa é obtida, pois o FightingCraft usa uma arma virtual e não deve desgastar o item real da mão do jogador.
      - Identificados `ArrowEntity` e `PersistentProjectileEntity` como base para o Disparo de Flecha: dano e velocidade configuráveis, física e colisão vanilla, atribuição de dono e configuração de recolhimento. O arco pode ser disparado instantaneamente sem simular o tempo de carga; a velocidade será calibrada a partir da referência de arco totalmente carregado.
      - Identificados `LivingEntity.isBlocking()`, `blockedByShield(DamageSource)`, `damageShield(float)` e `takeShieldHit(LivingEntity)` como pontos relevantes para o escudo virtual. Reutilização parcial via estado de guarda e, se necessário, Mixin; o escudo virtual não terá durabilidade.
      - Identificado `PlayerEntity.spawnSweepAttackParticles()` como método público de partículas do sweep. A documentação não expõe um método público isolado que execute todo o dano/varredura do sweep; a lógica interna de `PlayerEntity.attack(Entity)` precisa ser inspecionada antes de escolher Mixin ou controlador próprio.
      - Concluído que o sweep vertical não tem orientação configurável identificada na API consultada. A proposta técnica é uma hitbox vertical própria, reutilizando `Entity.damage(...)`, efeitos e filtros compatíveis; o componente vertical do impulso exigirá controle de velocidade, pois `LivingEntity.takeKnockback(...)` recebe apenas componentes X/Z.
      - Identificados `Entity.damage(DamageSource, float)` e métodos de knockback/velocidade como meios para manter o pipeline de dano do Minecraft nos golpes especiais, evitando alterar a vida diretamente.
      - Input Buffer, Startup/Active/Recovery, Dash, Lock-on, câmera de luta e representação de equipamento virtual continuam sendo sistemas próprios do FightingCraft, ainda que possam aproveitar APIs, eventos, matemática, renderização e sincronização do jogo.
      - Registrada a regra de implementação: primeiro gerar e ler as fontes exatas de 1.21.1 com Loom; depois decidir chamadas diretas, Mixins mínimos e código próprio. Esta é uma avaliação preliminar baseada em documentação/mapeamentos; a confirmação dos corpos dos métodos ocorrerá quando o workspace de desenvolvimento for criado na Etapa 10.



  - **12/12/2026 — Esclarecimento sobre equipamentos visuais e avanço da Etapa 6:**
      - O criador reforçou que espada, escudo e arco exibidos durante a Postura são exclusivamente modelos visuais renderizados pelo FightingCraft. Não são `ItemStack` funcionais, não ocupam realmente mão principal/secundária, não alteram o inventário e não possuem durabilidade. O único item real de equipamento é o item de estilo no slot dedicado.
      - Corrigida a orientação técnica: o tier e os parâmetros de combate vêm dos dados do estilo equipado; nenhum golpe deve depender do item real que o jogador segura. Métodos vanilla que consultam o `ItemStack` ativo precisarão de adaptação ou reutilização parcial, a definir após inspeção do fonte 1.21.1.
      - A renderização exibirá a espada como modelo padrão, escudo visual durante o Bloqueio e arco visual durante o Disparo de Flecha, sem substituir itens nas mãos do jogador.
      - Preparadas propostas para concluir a Etapa 6: dano dos alvos secundários de sweep, condição de acerto do alvo principal, geometria vertical do Corte Ascendente, knockback dos dois sweeps, tratamento do Startup do Bloqueio, categorias de ataques bloqueáveis, movimentação durante a guarda e velocidade da flecha equivalente ao arco totalmente carregado. Todas permanecem pendentes de aprovação.


  - **12/12/2026 — Aprovação final dos parâmetros de design da Etapa 6:**
      - O criador aprovou o conjunto de decisões da subseção 12.10: dano secundário de 1 ponto para alvos adicionais nos sweeps; sweep secundário condicionado ao acerto de um alvo principal; no máximo um acerto por entidade por execução.
      - Aprovado o Avanço Cortante como sweep horizontal inspirado no vanilla, com avanço de referência de 2 blocos e busca de alvos secundários baseada na região/filtros do sweep horizontal, sem executar um segundo ataque básico.
      - Aprovado o Corte Ascendente como sweep vertical à frente do jogador, com alcance frontal de referência de aproximadamente 3 blocos, largura comparável ao sweep horizontal e extensão vertical para alcançar alvos acima.
      - Aprovados os knockbacks: Avanço Cortante predominantemente horizontal e moderado; Corte Ascendente predominantemente vertical, com referências iniciais de 0,4 para o alvo e 0,25 para o impulso do jogador.
      - Aprovado o Bloqueio virtual: Startup de 5 ticks; soltar A2 antes de concluir Startup impede a ativação e conduz ao Recovery; após Startup, a guarda permanece enquanto A2 estiver pressionado; ao soltar, encerra imediatamente e inicia Recovery de 2 ticks.
      - Aprovada a reutilização da elegibilidade de fontes de dano e do teste direcional do escudo vanilla 1.21.1, sem ItemStack, desgaste, parry ou contra-ataque automático. A guarda permite locomoção com redução de velocidade inspirada no escudo vanilla e impede ataques, Dash e Corrida enquanto estiver ativa. O multiplicador exato será confirmado no código 1.21.1 e calibrado nos testes.
      - Aprovado o Disparo de Flecha usando `ArrowEntity` com velocidade de referência equivalente a arco vanilla totalmente carregado (potência 3.0), 6 pontos fixos de dano, execução instantânea, sem crítico aleatório, homing ou recolhimento. A potência exata será confirmada no corpo de `BowItem` 1.21.1 durante a Etapa 10.
      - A Etapa 6 foi concluída no planejamento. As medições de hitboxes, tempos, trajetória e knockback ficam para a campanha integrada; interações com encantamentos, armaduras, resistência, efeitos, machados e demais regras do combate vanilla seguem para a Etapa 7; confirmação dos métodos e parâmetros internos segue para a Etapa 10.


  - **12/12/2026 — Conclusão da Etapa 6 e início da Etapa 7:**
      - O criador aprovou todo o conjunto de propostas da subseção 12.10 do GDD v29. A Etapa 6 (Parâmetros dos golpes do `fg:warrior_style`) foi marcada como concluída no planejamento.
      - Confirmados para o moveset: sweep secundário de 1 ponto por alvo adicional, condicionado a acerto do alvo principal, sem atingir a mesma entidade mais de uma vez por execução; Avanço Cortante horizontal com avanço de referência de 2 blocos; Corte Ascendente vertical com alcance frontal de referência de 3 blocos; knockback horizontal moderado para Avanço Cortante e vertical para Corte Ascendente (referências iniciais de 0,4 para alvo e 0,25 para jogador).
      - Confirmado o Bloqueio virtual: Startup 5 ticks, Active enquanto A2 estiver pressionado após preparação, encerra imediatamente ao soltar A2 e entra em Recovery de 2 ticks; reutiliza fontes bloqueáveis e teste direcional vanilla; sem desgaste, parry ou contra-ataque; permite locomoção reduzida e impede ataques, Dash e Corrida durante a guarda.
      - Confirmado o Disparo de Flecha: velocidade de referência equivalente a arco vanilla totalmente carregado (potência 3.0), disparo instantâneo, dano fixo de 6 pontos, sem carga, crítico aleatório, homing ou recolhimento.
      - Iniciada a Etapa 7 (Integração com o combate vanilla), com propostas para pipeline de dano, armadura, encantamentos, críticos, Força/Fraqueza, escudos, durabilidade, invulnerabilidade temporária e atribuição de dano/PvP. As propostas da Etapa 7 ainda não estão aprovadas.


---

### **Registro de atualização — v35**
- Alterado o fluxo de trabalho: não é mais necessário concluir todo o planejamento nem uma matriz completa de testes antes de iniciar a implementação. A prioridade passa a ser aprovar a base das mecânicas principais, implementar em conjuntos coerentes e testar cada conjunto assim que estiver funcional.
- Reduzido o escopo da Etapa 9. Somente a diretriz de trabalhar com a base necessária ao protótipo foi aprovada; as propostas específicas sobre morte, desconexão, mudança de dimensão, veículos, PvP avançado, equipes/friendly fire e conflitos com outros mods não foram aprovadas como regras.
- As situações adicionais serão discutidas e documentadas quando os testes mostrarem um problema ou uma necessidade concreta. As decisões já aprovadas nas Etapas 1 a 8 permanecem inalteradas.
- Reorganizadas as Fases 2 a 5 para permitir testes iniciais durante a implementação e uma campanha posterior de integração/regressão, sem fazer dessa campanha um pré-requisito para o primeiro protótipo.

### **Registro de atualização — v34**
- Aprovada a diretriz de que o item de estilo inicial deve ser encontrado/adquirido durante a exploração normal do mundo. O método exato continua em aberto: drops, baús/loot, pesca ou outra alternativa.
- Aprovado o uso de espadas físicas vanilla como catalisadores na Mesa de Ferraria. A tabela desta revisão interpreta o catalisador como a espada correspondente ao tier de destino (pedra, ferro, diamante ou netherita).
- Permanecem em aberto as quantidades/custos, materiais secundários, tratamento de encantamentos e nomes personalizados nas espadas-catalisadoras e a necessidade de molde na última evolução.
- As demais decisões da Etapa 8 foram mantidas: rota Madeira → Pedra → Ferro → Diamante → Netherita; Ouro fora da rota principal do MVP; atributos escaláveis e dano fixo do Disparo de Flecha conforme especificado.
