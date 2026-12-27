> **PLANO SUPERADO.** A PoC 0.3.2 não foi testada em Minecraft e sua whitelist/direção foi substituída pela decisão v52 e pela implementação 0.3.3. Use o plano `FightingCraft_Plano_Continuidade_Apos_PoC_0.3.3.md` para o teste vigente.

# FightingCraft — Plano de continuidade após a PoC 0.3.2

**Estado:** PoC 0.3.1 validada em jogo quanto à entrada `D + A2` e à redução qualitativa do dano; PoC 0.3.2 preparada e validada offline, aguardando teste em Minecraft.  
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.2.zip` e GDD v51.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisão de design vigente

O Bloqueio reduz o dano recebido; não cancela completamente o evento. A redução de 50% continua provisória e não foi medida quantitativamente no teste 0.3.1.

A condição de guarda `D` agachado + `A2` mantido foi confirmada pelo criador em jogo. Soltar qualquer uma das entradas encerra a guarda.

## 2. O que a PoC 0.3.2 implementa

- Preserva os cinco itens isolados de teste e o diagnóstico global D/J + A1/A2.
- Mantém a guarda individual por jogador e o acionador `fg:test_guard`.
- Reduz `event.damage` em 50% (parâmetro provisório), sem cancelar `entityHurt`.
- Só considera inicialmente elegíveis `entityAttack`, `projectile`, `fireworks`, `thorns`, `entityExplosion` e `blockExplosion`.
- Exige entidade/projétil causador com posição verificável.
- Aplica proteção somente no hemisfério frontal horizontal de 180 graus, ignorando pitch.
- Para projéteis, usa primeiro a posição do projétil, não apenas a posição de quem o lançou.
- Causas fora da whitelist ou fontes sem posição verificável não recebem redução.

A lista é uma aproximação inspirada no escudo Java 1.21.1, não uma declaração de paridade com o escudo Bedrock. Em particular, algumas explosões podem não ser reduzidas caso o evento não exponha origem posicional.

## 3. Teste obrigatório da 0.3.2

1. **Importação e entrada:** confirmar que o pack carrega e que a guarda continua exigindo `D + A2`.
2. **Melee frontal:** comparar dano de uma criatura posicionada à frente com e sem guarda.
3. **Melee traseiro:** repetir com a criatura atrás do defensor; a guarda não deve reduzir o dano.
4. **Projétil frontal/traseiro:** comparar um projétil elegível vindo da frente e depois de trás.
5. **Dano ambiental:** queda, afogamento ou fogo contínuo não devem receber redução.
6. **Soltura das entradas:** soltar D mantendo A2 e depois soltar A2 mantendo D; a guarda deve terminar.
7. **Limitações de origem:** registrar casos de explosão/projétil em que o jogo não forneça entidade ou posição reconhecível.

Manter iguais armadura, efeitos, dificuldade e fonte/intensidade. Aguardar a invulnerabilidade de dano entre comparações. Não é necessário provar exatamente 50% nesta rodada; o foco é verificar elegibilidade e direção.

## 4. Próxima etapa após a validação

Implementar um controlador de combate independente por jogador, sem integrar ainda o moveset ao Input Buffer final:

- Estado de execução: `IDLE`, `STARTUP`, `ACTIVE` e `RECOVERY`.
- Timings iniciais dos golpes: Disparo de Flecha 2/1/7 ticks; Corte Ascendente 5/2/8; Avanço Cortante 3/4/9, conforme tabela 12.4 do GDD.
- Corte Rápido continua utilizando a cadência/recarga vanilla e não recebe temporizador customizado.
- Bloqueio continua com duração de Recovery pendente; não reintroduzir os antigos 5/2 ticks que foram supersedidos.
- Durante Recovery, novas entradas ofensivas são ignoradas; não há armazenamento nem buffering.
- Testes diretos `fg:test_*` continuam separados dos comandos finais.

Após o controlador, seguir com Avanço Cortante (deslocamento distribuído em 4 ticks Active; alvo de referência ~2 blocos) e Corte Ascendente (sweep vertical à frente; alcance frontal ~3 blocos), calibrando no Minecraft sem aumentar números aprovados sem nova decisão.

## 5. Animações e itens fora desta entrega

- Investigar animação visual de escudo durante a guarda.
- Investigar preparação visual do arco, sem carga mecânica.
- Não adicionar redução de knockback, efeitos secundários, parry, contra-ataque, durabilidade ou desativação por machado nesta etapa.
- Não integrar comandos finais nem alterar o mapeamento de Motion Inputs.

## 6. Validação offline da 0.3.2

- `node --check` nos quatro módulos JavaScript: aprovado.
- Testes automatizados Node: **17/17 aprovados**.
- Manifests e itens: **11 arquivos JSON válidos**.
- ZIP-fonte e `.mcaddon`: integridade verificada.
- Teste dentro do Minecraft: pendente até o criador importar e testar o pacote.
