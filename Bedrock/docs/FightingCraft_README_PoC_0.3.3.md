# FightingCraft — PoC 0.3.3: redução ampla de dano e fases de combate

**Base:** PoC 0.3.1 validada qualitativamente em jogo; a 0.3.2 foi substituída antes de teste.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).  
**Script API:** `@minecraft/server` 2.12.0.  
**Objetivo:** manter a guarda reduzindo qualquer tipo de dano enquanto `D + A2` estiverem ativos e introduzir o controlador de Startup/Active/Recovery nos golpes temporizados.

## O que mudou

### Bloqueio

- A guarda só fica ativa com `D` (agachar) + `A2` (manter `fg:test_guard` em uso) simultaneamente.
- Soltar qualquer entrada encerra a guarda.
- Enquanto ativa, a redução se aplica a **qualquer causa de dano recebida pelo jogador**: ataques, projéteis, dano ambiental, dano mágico e fontes vindas de qualquer direção.
- O evento de dano não é cancelado. O código altera `event.damage`.
- O multiplicador configurado ainda representa uma redução provisória de 50%. O teste anterior do criador comprovou redução qualitativa, não a porcentagem exata.

### Estados de combate

A máquina é individual por jogador e usa os tempos aprovados no GDD (§12.4):

| Golpe | Startup | Active | Recovery |
|---|---:|---:|---:|
| Disparo de Flecha | 2 ticks | 1 tick | 7 ticks |
| Corte Ascendente | 5 ticks | 2 ticks | 8 ticks |
| Avanço Cortante | 3 ticks | 4 ticks | 9 ticks |
| Corte Rápido | Sem temporizador próprio | Herda a lógica vanilla na implementação final | Herda a recarga vanilla na implementação final |

Uma nova ativação durante Startup, Active ou Recovery é ignorada e não é armazenada. O jogador precisa iniciar outra ação depois do fim do Recovery.

**Limite importante:** nesta revisão, o efeito atual de cada golpe temporizado é executado uma vez quando Active começa. A janela Active permanece pelo número de ticks configurado, mas ainda não tem hitbox contínua. O impulso do Avanço Cortante ainda não está distribuído pelos quatro ticks, e o Corte Ascendente ainda não tem sweep vertical.

## Como importar e testar

Importe `FightingCraft_WarriorStyle_SkillTests_0.3.3.mcaddon` e ative os dois packs no mundo de teste. Obtenha os itens:

```mcfunction
/give @s fg:test_guard
/give @s fg:test_quick_slash
/give @s fg:test_arrow_shot
/give @s fg:test_rising_slash
/give @s fg:test_dash_slash
```

### Checklist

1. **Guarda:** mantenha `fg:test_guard` em uso e agache; confirme `GUARD INPUT ACTIVE`.
2. **Soltura:** solte D mantendo A2; depois repita soltando A2 mantendo D. Em ambos os casos, a guarda deve terminar.
3. **Tipos de dano:** compare, com e sem guarda, ataque corpo a corpo, projétil e pelo menos uma fonte ambiental. Não é necessário testar todas as causas nesta rodada, mas a regra no código não contém whitelist nem filtro direcional.
4. **Disparo de Flecha:** confirme 2 ticks Startup, 1 Active e 7 Recovery.
5. **Corte Ascendente:** confirme 5/2/8 ticks.
6. **Avanço Cortante:** confirme 3/4/9 ticks.
7. **Entradas ocupadas:** tente iniciar o mesmo golpe e outro golpe durante Startup, Active e Recovery. Devem ser ignorados e não podem ser executados ao fim do Recovery.
8. **Corte Rápido:** deve continuar sem mensagens de Startup/Active/Recovery próprias.

Mantenha iguais armadura, efeitos, dificuldade e intensidade da fonte ao comparar dano. Aguarde a invulnerabilidade de dano do Minecraft entre impactos. Observe a barra de vida; as mensagens de teste não medem o percentual real.

## Limites desta revisão

- Os itens continuam acionadores de teste, independentes do Input Buffer final.
- Active é um estado temporizado, mas o efeito é acionado uma única vez na entrada da fase nesta revisão.
- Avanço Cortante ainda usa impulso único; sweep secundário e deslocamento distribuído estão pendentes.
- Corte Ascendente ainda não possui sweep vertical.
- Corte Rápido é um item de teste direto; a cadência vanilla final ainda não está comprovada por esta PoC.
- O Bloqueio não reduz knockback nem suprime efeitos secundários; não há parry, contra-ataque, durabilidade ou desativação por machado.
- Animações visuais de escudo e arco permanecem pendentes.

## Validação offline

- `node --check` nos cinco módulos JavaScript: aprovado.
- Testes automatizados Node: **20/20 aprovados**.
- Manifests e itens JSON: 12 arquivos válidos.
- Integridade do `.mcaddon` e do ZIP-fonte: verificada após o empacotamento.
- **Validação dentro do Minecraft:** pendente.

## Referências técnicas

- Microsoft Learn — [System](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/system?view=minecraft-bedrock-stable): `currentTick` e `runInterval`.
- Microsoft Learn — [Game Loops and Timed Callbacks](https://learn.microsoft.com/en-us/minecraft/creator/documents/system-run-guide): comportamento dos callbacks por tick.
- Microsoft Learn — [EntityHurtBeforeEvent](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityhurtbeforeevent?view=minecraft-bedrock-stable): evento anterior à aplicação do dano e valor `damage`.

## Versão

- PoC: `0.3.3`.
- Dependência: `@minecraft/server` `2.12.0`.
- `min_engine_version`: `[1, 27, 0]`.
- Status: pacote preparado e validado offline; teste em Minecraft pendente.
