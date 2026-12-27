# FightingCraft — PoC 0.3.4: sweeps contínuos e guarda ampla

**Base:** PoC 0.3.3 testada pelo criador no Minecraft; o retorno foi de que as funcionalidades testadas estavam funcionando bem.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).  
**Script API:** `@minecraft/server` 2.12.0.  
**Objetivo desta revisão:** manter o Bloqueio reduzindo todos os tipos de dano e implementar o movimento distribuído do Avanço Cortante e o sweep vertical do Corte Ascendente.

## Mudança de regra do Bloqueio

- A guarda continua exigindo `D` (agachar) + `A2` (manter `fg:test_guard` em uso) simultaneamente.
- Soltar qualquer uma das entradas encerra a guarda.
- Enquanto ativa, a redução configurada continua se aplicando a qualquer causa e direção de dano recebida.
- **Ataques de machado não cancelam nem desativam o Bloqueio.** Um ataque de machado é tratado como qualquer outra fonte de dano e continua sujeito à redução da guarda.
- O evento de dano não é cancelado; o código ajusta `event.damage`.
- A redução de 50% continua sendo um parâmetro provisório. Não foi medida numericamente no teste em jogo anterior.

## Habilidades temporizadas

| Golpe | Startup | Active | Recovery |
|---|---:|---:|---:|
| Disparo de Flecha | 2 ticks | 1 tick | 7 ticks |
| Corte Ascendente | 5 ticks | 2 ticks | 8 ticks |
| Avanço Cortante | 3 ticks | 4 ticks | 9 ticks |
| Corte Rápido | Sem temporizador próprio | Cadência vanilla a integrar depois | Recarga vanilla a integrar depois |

Entradas de ataque durante Startup, Active ou Recovery são ignoradas, sem buffering.

## O que foi implementado nesta revisão

### Avanço Cortante

- O impulso horizontal total de referência (`0.9`) é dividido pelos quatro ticks de Active (`0.225` por tick).
- A direção horizontal é capturada no início de Active e permanece fixa durante o avanço.
- A física e as colisões continuam sob controle do Minecraft; o Add-On não teletransporta o jogador nem atravessa blocos.
- O sweep horizontal consulta uma área à frente do jogador, com alcance de referência de 3 blocos e meia-largura de 0,95 bloco.
- O candidato válido mais próximo no eixo frontal torna-se o alvo principal e recebe o dano especial; depois que ele recebe o dano, alvos adicionais na área podem receber 1 ponto cada.

### Corte Ascendente

- A hitbox de teste é um sweep vertical à frente do jogador, com alcance de referência de 3 blocos, meia-largura de 1 bloco e extensão vertical de `-0.5` a `+3.25` blocos em relação à posição do jogador.
- O alvo principal recebe o dano especial e impulso vertical de referência `0.4`.
- O jogador recebe impulso vertical de referência `0.25` quando o alvo principal recebe o golpe.
- Alvos adicionais dentro do sweep podem receber 1 ponto cada, após o acerto do alvo principal. O alvo principal recebe componente horizontal inicial de 0.18; secundários, 0.1. Esses componentes horizontais são provisórios.

### Regra comum dos sweeps

- A direção é capturada no começo da janela Active.
- Cada entidade só pode receber um acerto por execução, mesmo quando a janela Active dura mais de um tick. O primeiro alvo principal recebe knockback horizontal de referência 0.35/vertical 0.05; os secundários usam 0.2/0.02. Esses valores são provisórios e requerem calibração.
- Alvos secundários só recebem dano se um alvo principal tiver recebido o dano especial com sucesso.
- A geometria é uma primeira implementação funcional para calibrar no Minecraft; não é uma alegação de reprodução exata do hitbox interno vanilla.

## Como importar e testar

Importe `FightingCraft_WarriorStyle_SkillTests_0.3.4.mcaddon` e ative os dois packs no mundo de teste. Obtenha os itens:

```mcfunction
/give @s fg:test_guard
/give @s fg:test_quick_slash
/give @s fg:test_arrow_shot
/give @s fg:test_rising_slash
/give @s fg:test_dash_slash
```

### Checklist no Minecraft

1. Confirme que o BP e o RP carregam sem erro.
2. **Bloqueio:** segure `fg:test_guard` e agache; confirme a guarda. Faça um teste com atacante usando machado e confirme que a guarda continua ativa e reduz o dano, sem ser desativada.
3. **Avanço Cortante — deslocamento:** use em terreno plano e meça aproximadamente quanto o jogador percorre durante os quatro ticks Active. Repita contra uma parede/bloco para conferir a colisão.
4. **Avanço Cortante — alvos:** coloque uma criatura à frente e depois duas ou mais próximas entre si. Confirme dano especial no primeiro alvo e 1 ponto em cada alvo secundário, sem acertos repetidos.
5. **Corte Ascendente — altura:** teste alvos no chão, em plataformas e suspensos em alturas diferentes. Registre a altura máxima alcançada e se o sweep atinge apenas a faixa à frente.
6. **Corte Ascendente — alvos múltiplos:** confirme que o alvo principal recebe o dano especial, os secundários recebem 1 ponto e cada entidade só é atingida uma vez.
7. Confirme que as fases temporizadas continuam `3/4/9` para Avanço Cortante e `5/2/8` para Corte Ascendente.
8. Teste novas entradas durante Startup, Active e Recovery; devem ser ignoradas e não executadas depois.
9. Confirme que Disparo de Flecha continua `2/1/7` e Corte Rápido permanece sem temporizador customizado.

Para avaliar dano, mantenha constantes armadura, efeitos, dificuldade e janela de invulnerabilidade do Minecraft. As mensagens de teste informam o dano solicitado, não substituem a medição da barra de vida.

## Limites desta revisão

- Os itens ainda são acionadores isolados; o moveset não está integrado ao Input Buffer final.
- Os valores de largura/altura do sweep e o deslocamento real do Dash precisam ser calibrados no jogo.
- O sweep usa projeção geométrica sobre posições de entidades, não o hitbox interno do ataque de espada vanilla.
- O Bloqueio ainda não reduz knockback nem suprime efeitos secundários; não há parry, contra-ataque, durabilidade ou desativação por machado.
- Animações visuais de escudo e arco continuam pendentes.

## Validação offline

- Testes automatizados Node: **26/26 aprovados**.
- `node --check` nos seis módulos JavaScript: aprovado.
- Todos os manifests e JSONs de itens/texturas: válidos.
- Integridade do `.mcaddon` e do ZIP-fonte: verificada após o empacotamento.
- **Validação dentro do Minecraft:** pendente para a 0.3.4.

## Referências técnicas

- Microsoft Learn — [Dimension.getEntities](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/dimension?view=minecraft-bedrock-stable): consulta de entidades usando opções de localização e distância.
- Microsoft Learn — [Entity.applyImpulse](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable): aplicação de impulso à velocidade atual da entidade.
- Microsoft Learn — [System](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/system?view=minecraft-bedrock-stable): `currentTick` e `runInterval`.
- Microsoft Learn — [EntityHurtBeforeEvent](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entityhurtbeforeevent?view=minecraft-bedrock-stable): evento de dano e valor `damage`.

## Versão

- PoC: `0.3.4`.
- Dependência: `@minecraft/server` `2.12.0`.
- `min_engine_version`: `[1, 27, 0]`.
- Status: preparada e validada offline; teste em Minecraft pendente.
