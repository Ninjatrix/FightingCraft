# FightingCraft — Plano de continuidade após a PoC 0.3.3

**Estado:** PoC 0.3.3 preparada e validada offline; teste dentro do Minecraft pendente. A PoC 0.3.1 foi validada pelo criador em jogo quanto à ativação `D + A2` e à redução qualitativa do dano. A 0.3.2 foi substituída antes de teste.  
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.3.zip` e GDD v52.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisões vigentes

- O Bloqueio reduz o dano, não cancela o evento.
- Enquanto `D` (agachar) e `A2` (manter `fg:test_guard` em uso) estiverem ativos, a redução se aplica a **qualquer tipo de dano recebido**, independentemente da causa, fonte, atacante, projétil ou direção.
- A redução de 50% é provisória. O teste 0.3.1 confirmou qualitativamente que o dano diminui, mas não mediu precisamente o percentual.
- Soltar D ou A2 encerra a guarda. O Recovery numérico do Bloqueio continua indefinido nesta PoC.
- As fases e os tempos dos três golpes temporizados seguem o GDD §12.4. Durante Startup, Active ou Recovery, novas entradas de ataque são ignoradas, sem buffering.

## 2. O que a PoC 0.3.3 implementa

- Mantém os cinco itens isolados de teste e o diagnóstico global D/J + A1/A2.
- Restaura a redução ampla de dano da PoC 0.3.1: `event.damage` é ajustado antes da aplicação, sem cancelamento e sem filtros de causa/direção.
- Implementa um controlador independente por jogador com `IDLE`, `STARTUP`, `ACTIVE` e `RECOVERY`.
- Disparo de Flecha: 2/1/7 ticks (Startup/Active/Recovery).
- Corte Ascendente: 5/2/8 ticks.
- Avanço Cortante: 3/4/9 ticks.
- Corte Rápido não recebe temporizador customizado.
- Entradas de ataque recebidas enquanto outro golpe está em Startup, Active ou Recovery são ignoradas; não são guardadas para execução posterior.
- O loop global já existente em `main.js` atualiza o estado de cada jogador; o código não cria um segundo loop permanente.

## 3. Limitações conhecidas desta revisão

- O teste não é a integração final ao Input Buffer nem aos comandos de combate.
- A duração Active é controlada corretamente, mas o efeito atual de cada golpe é chamado uma única vez na entrada de Active. Ainda não existe hitbox contínua ao longo de toda a janela.
- Avanço Cortante ainda aplica o impulso horizontal de teste em um único momento; o deslocamento não está distribuído pelos quatro ticks Active.
- Corte Ascendente ainda não tem sweep vertical; permanece como dano/impulso simplificado em um alvo na mira.
- Corte Rápido é acionado pelo item de teste, portanto esta PoC não comprova a cadência/recarga vanilla da espada.
- Animação visual de escudo e preparação do arco continuam pendentes.
- O Bloqueio não reduz knockback nem suprime efeitos secundários, e não implementa parry, contra-ataque, durabilidade ou desativação por machado.

## 4. Testes obrigatórios no Minecraft

1. Importe `FightingCraft_WarriorStyle_SkillTests_0.3.3.mcaddon`; ative BP e RP e confirme que não há erros de carregamento.
2. **Guarda:** mantenha `fg:test_guard` em uso e agache. Confirme `GUARD INPUT ACTIVE`; solte D e A2 separadamente em testes diferentes e confirme que a proteção termina.
3. **Tipos de dano:** compare dano com e sem guarda para, pelo menos, ataque de criatura, projétil e dano ambiental (por exemplo queda ou fogo). A redução deve ocorrer enquanto `D + A2` estiverem ativos, sem depender da direção. A comparação precisa controlar armadura, efeitos, dificuldade e janela de invulnerabilidade.
4. **Disparo de Flecha:** confirme Startup 2 ticks, Active 1 tick, criação do projétil na entrada de Active e Recovery 7 ticks.
5. **Corte Ascendente:** confirme Startup 5, Active 2 e Recovery 8 ticks; o efeito de dano/impulso atual ocorre uma vez no início de Active.
6. **Avanço Cortante:** confirme Startup 3, Active 4 e Recovery 9 ticks; o impulso atual continua sendo aplicado uma vez no início de Active.
7. **Entradas durante as fases:** tente ativar o mesmo golpe e outro golpe durante Startup, Active e Recovery. Todas as novas entradas devem ser ignoradas, sem execução atrasada depois do Recovery.
8. **Corte Rápido:** confirmar que continua executando o efeito simples de teste e não mostra fases customizadas.
9. Verificar que as mensagens e as ações são individuais por jogador, sem um jogador bloquear o estado de combate de outro.

Não é necessário medir exatamente os 50% nesta rodada. O objetivo é confirmar a abrangência por tipos de dano e o comportamento das fases/entradas.

## 5. Próximos incrementos após os testes

1. **Avanço Cortante:** distribuir o deslocamento pelos quatro ticks Active, ajustar colisão e hit detection durante o avanço e calibrar a referência de aproximadamente 2 blocos, preservando no máximo um acerto por alvo por execução.
2. **Corte Ascendente:** implementar o sweep vertical à frente, com alcance de referência de aproximadamente 3 blocos e marcação de alvos já atingidos.
3. **Bloqueio visual:** investigar representação/animação de levantar e manter o escudo durante a guarda.
4. **Disparo de Flecha visual:** investigar preparação/empunhadura do arco sem adicionar mecânica de carga.
5. Só depois integrar os golpes aos comandos/Input Buffer finais, sem alterar o mapeamento ainda em revisão.

## 6. Validação offline da 0.3.3

- `node --check` nos cinco módulos JavaScript: aprovado.
- Testes automatizados Node: **20/20 aprovados**.
- Manifests e itens JSON: **12 arquivos válidos**.
- Integridade do ZIP-fonte e `.mcaddon`: verificada após o empacotamento.
- Teste dentro do Minecraft: pendente até o criador importar e testar o pacote.
