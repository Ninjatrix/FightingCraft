# FightingCraft — Plano de continuidade após a PoC 0.3.5

**Estado:** PoC 0.3.4 testada pelo criador no Minecraft e considerada funcionando perfeitamente. PoC 0.3.5 preparada e validada offline; teste em Minecraft pendente.
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.5.zip` e GDD v54.
**Plataforma do protótipo:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisões vigentes

- O Bloqueio exige `D` + `A2`; enquanto ambos estiverem ativos, reduz qualquer tipo de dano recebido. Ataques de machado não cancelam nem desativam a guarda.
- Os 50% de redução continuam sendo parâmetro provisório.
- Tempos: Disparo de Flecha `2/1/7`, Corte Ascendente `5/2/8`, Avanço Cortante `3/4/9` ticks (Startup/Active/Recovery).
- Entradas durante Startup, Active ou Recovery são ignoradas, sem buffering.
- Ambos os sweeps têm alcance frontal máximo de **2 blocos**.
- A largura permanece 0,95 bloco (meia-largura) no Avanço Cortante e 1,0 bloco no Corte Ascendente.
- A faixa vertical do Corte Ascendente vai de `-0.5` a `+2.0` blocos em relação à posição do jogador.
- O lançamento vertical da criatura usa impulso inicial de teste `0.55`, com objetivo aproximado de 2 blocos de elevação. A altura real não é garantida pelo valor do impulso e depende da entidade, da velocidade vertical já existente e das colisões.
- O impulso vertical do jogador continua `0.25`. O Avanço Cortante mantém impulso horizontal de referência `0.9` distribuído por quatro ticks Active.

## 2. O que a PoC 0.3.5 implementa

### Avanço Cortante
- Sweep horizontal com alcance frontal de **2 blocos** e meia-largura 0,95.
- Impulso horizontal total de referência `0.9`, aplicado em quatro parcelas de `0.225`.
- Colisões continuam sob controle da física do Minecraft; sem teleporte.
- Alvo principal recebe o dano especial; alvos secundários recebem 1 ponto cada após o acerto principal. Cada entidade só pode ser atingida uma vez por execução.

### Corte Ascendente
- Sweep vertical com alcance frontal de **2 blocos**, meia-largura 1,0 e faixa vertical de `-0.5` a `+2.0` blocos.
- Impulso vertical de teste no alvo `0.55`, estimado para se aproximar de uma elevação de 2 blocos em um modelo simplificado.
- Impulso vertical do jogador permanece `0.25`. Componentes horizontais de knockback permanecem como estavam na 0.3.4.
- Mesma regra de alvo principal/secundários e limite de um acerto por entidade.

## 3. Testes obrigatórios no Minecraft

1. Importar `FightingCraft_WarriorStyle_SkillTests_0.3.5.mcaddon`, ativando BP e RP.
2. Confirmar que o Bloqueio continua funcionando, inclusive contra machados.
3. Testar o Avanço Cortante com alvos posicionados a 1, 2 e mais de 2 blocos. O alvo a 2 deve estar dentro; acima de 2, fora do alcance.
4. Medir o deslocamento do jogador no Avanço em terreno plano e contra uma parede; esta revisão não altera o impulso de movimento.
5. Testar o Corte Ascendente com alvos à frente a 1, 2 e mais de 2 blocos.
6. Testar alvos em alturas diferentes; o sweep não deve selecionar posições acima de 2 blocos relativas ao jogador.
7. Medir a altura máxima real do lançamento para pelo menos zumbi, esqueleto e uma criatura de tamanho diferente, sempre sem velocidade vertical prévia para comparação. Registrar se a subida fica próxima de 2 blocos.
8. Confirmar que alvo principal, secundários, dano e limite de um acerto continuam corretos.
9. Reconfirmar Startup/Active/Recovery e que entradas durante essas fases são ignoradas.

## 4. Limites e observações

- `0.55` é um parâmetro de impulso, não uma garantia física de altura. `Entity.applyImpulse` adiciona impulso à velocidade atual da entidade; uma criatura já subindo ou descendo pode alcançar uma altura diferente.
- O modelo de estimativa usa gravidade `0.08` e arrasto vertical `0.98` como referência simplificada para o teste matemático, não como garantia de física idêntica em todas as entidades Bedrock.
- A geometria dos sweeps usa posições das entidades e não reproduz exatamente o hitbox interno vanilla.
- O alcance de `2` é o máximo da seleção do sweep, não o deslocamento máximo do jogador. O deslocamento do Avanço permanece controlado pelo impulso `0.9` e pela colisão física.
- O moveset ainda utiliza itens de teste separados e não está integrado ao Input Buffer final.

## 5. Próxima sequência após a validação

1. Ajustar `0.55` se a altura real do lançamento ficar claramente abaixo ou acima de 2 blocos.
2. Se o alcance de ambos os golpes estiver correto, avançar para o feedback visual pendente (escudo no Bloqueio e preparação visual do arco no Disparo de Flecha).
3. Depois, avaliar integração das habilidades ao Input Buffer e executar testes de regressão/multiplayer relevantes.

## 6. Validação offline da 0.3.5

- Testes automatizados Node: conferir o relatório `fc_test_results_035.txt`.
- `node --check` nos módulos JavaScript.
- Manifests e JSONs de itens/texturas validados.
- Integridade dos pacotes `.mcaddon` e ZIP-fonte verificada.
- Teste dentro do Minecraft: pendente.
