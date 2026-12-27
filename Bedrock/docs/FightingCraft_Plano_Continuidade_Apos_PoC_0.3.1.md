# FightingCraft — Plano de continuidade após a PoC 0.3.1

**Estado:** PoC 0.3.1 implementada e validada offline; validação no Minecraft pendente.  
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.1.zip` e GDD v49.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisão de design que orienta esta revisão

O criador decidiu que o Bloqueio deve **reduzir o dano recebido**, e não cancelar completamente o evento de dano. O cancelamento total foi considerado forte demais.

A PoC 0.3.1 implementa uma redução provisória de 50% para permitir uma comparação clara no jogo. O jogador recebe metade do valor numérico de dano registrado pelo evento quando a guarda de teste está ativa. O percentual é um parâmetro de prova técnica, não um valor final de balanceamento.

## 2. O que foi implementado na 0.3.1

- Preservado o item carregável `fg:test_guard` e o diagnóstico de estado `D + A2`.
- Adicionada uma inscrição em `world.beforeEvents.entityHurt`.
- Quando a entidade que receberia o dano é um jogador e seu estado individual de guarda está ativo, o código substitui `event.damage` pelo resultado de `calculateGuardDamage(event.damage)`.
- A redução configurada é de 50%, controlada pela constante `GUARD_DAMAGE_REDUCTION_PERCENT` em `combat_test_logic.js`.
- O evento não é cancelado. Não há cura posterior, invulnerabilidade artificial ou ajuste de vida.
- Outros jogadores e criaturas não são afetados pela guarda de teste de outro jogador.
- Nesta prova, não são filtradas a direção nem as categorias de dano. Qualquer fonte que gere `entityHurt` é reduzida enquanto a guarda estiver ativa.

## 3. Validação no Minecraft — próxima ação

Importar `FightingCraft_WarriorStyle_SkillTests_0.3.1.mcaddon` e testar em condições comparáveis:

1. Sem guarda: receber dano e observar a perda de vida.
2. Com `fg:test_guard` em uso, mas sem agachar: a guarda não deve ativar e o dano deve permanecer normal.
3. Mantendo A2 e agachando: deve aparecer `GUARD INPUT ACTIVE`; receber o mesmo tipo de dano e comparar a perda de vida, que deve ficar aproximadamente pela metade.
4. Soltar D sem soltar A2: a guarda deve encerrar e o dano seguinte voltar ao normal.
5. Agachar novamente e soltar A2: a guarda deve encerrar e o dano seguinte voltar ao normal.
6. Confirmar que outros jogadores/entidades não recebem redução indevida.
7. Opcionalmente testar projétil, fogo e queda. Nesta PoC, todos os eventos de dano recebidos pelo jogador em guarda são ajustados; os resultados não definem a lista final de fontes bloqueáveis.

Manter iguais armadura, efeitos de status, dificuldade e fonte de dano. Aguardar a janela de invulnerabilidade do Minecraft entre os acertos. O teste deve observar a barra de vida real, não apenas mensagens de diagnóstico.

## 4. Limites conhecidos

- O percentual de 50% é provisório; deverá ser calibrado somente após teste real e aprovação do criador.
- A guarda de teste não implementa a proteção predominantemente frontal nem os filtros de fontes bloqueáveis inspirados no escudo vanilla.
- Não reduz knockback nem impede efeitos adicionais do ataque; só ajusta `event.damage`.
- Não implementa parry, contra-ataque, durabilidade ou consumo de escudo.
- Não implementa Startup ou Recovery próprios do Bloqueio. A captura de D e A2 segue a regra de entrada já existente; a duração final do Recovery continua indefinida.
- A compatibilidade de captura contínua de D em touch permanece sujeita a teste.

## 5. Próximas entregas após a validação

1. Refinar fontes de dano elegíveis e direção frontal conforme a referência do escudo vanilla, sem cancelar o dano por completo.
2. Implementar o controlador de estados por jogador e as fases Startup, Active e Recovery dos golpes. Entradas durante Recovery permanecem ignoradas; não haverá buffering.
3. Implementar o Avanço Cortante distribuindo o deslocamento ao longo dos 4 ticks de Active e medir a meta de aproximadamente 2 blocos, respeitando colisões.
4. Implementar o sweep vertical do Corte Ascendente e medir a elevação com os impulsos inicialmente aprovados. Qualquer mudança numérica exige comparação e aprovação.
5. Investigar as animações do escudo e do arco como uma etapa visual posterior. A preparação do arco será visual, sem carga mecânica.

O moveset ainda não deve ser integrado ao Input Buffer final nesta etapa. O diagnóstico de entradas D/J e sinais A1/A2 continua separado dos acionadores `fg:test_*`.

## 6. Validação offline da 0.3.1

- `node --check` nos scripts JavaScript: aprovado.
- Testes automatizados locais: **14/14 aprovados**.
- JSON dos manifests: válido.
- Integridade do ZIP-fonte e do `.mcaddon`: verificada.
- Teste dentro do Minecraft: **pendente**. Os testes offline não comprovam, por si só, o resultado do evento de dano no jogo.
