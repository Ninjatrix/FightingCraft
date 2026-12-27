# FightingCraft — PoC 0.3.6: deslocamento de 2 blocos e lançamento vertical normalizado

**Base:** PoC 0.3.5. A versão 0.3.4 foi testada pelo criador e considerada funcionando perfeitamente.
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).
**Script API:** `@minecraft/server` 2.12.0.

## O que mudou nesta versão

### Avanço Cortante

- Meta de deslocamento físico: **2 blocos** em quatro ticks Active (`0.5` bloco por tick em terreno plano e sem obstruções).
- A cada tick, o Add-On consulta a velocidade atual e corrige apenas os componentes horizontais para manter a velocidade na direção capturada.
- Ao entrar em Recovery, o movimento horizontal residual é interrompido. A velocidade vertical não é alterada.
- A física do Minecraft continua controlando colisões: uma parede pode reduzir o deslocamento. Não há teleporte.
- O sweep horizontal mantém alcance frontal de 2 blocos e meia-largura de 0,95 bloco.

### Corte Ascendente

- Sweep vertical com alcance frontal de 2 blocos, meia-largura de 1 bloco e faixa entre `-0.5` e `+2.0` blocos relativamente à posição do jogador.
- A velocidade vertical inicial da criatura atingida é normalizada para `0.55`: o script lê a velocidade vertical atual e aplica somente a diferença necessária, evitando somar o impulso integral a uma criatura já subindo ou caindo.
- `0.55` é uma referência estimada para uma subida próxima de 2 blocos; o resultado real ainda depende da física Bedrock, da criatura e das colisões. Deve ser medido no Minecraft.
- O impulso vertical do jogador permanece `0.25`; a altura de 2 blocos refere-se ao volume do golpe e à elevação-alvo da criatura.

## O que foi preservado

- Bloqueio reduz qualquer tipo de dano enquanto `D + A2` estiverem ativos; machados não cancelam nem desativam a guarda.
- Redução de 50% ainda é parâmetro provisório.
- Tempos de Startup/Active/Recovery permanecem: Disparo de Flecha `2/1/7`, Corte Ascendente `5/2/8`, Avanço Cortante `3/4/9` ticks.
- Alvo principal recebe o dano especial; secundários recebem 1 ponto após o acerto principal; cada entidade só pode ser atingida uma vez por execução.
- Entradas durante ações de combate continuam sendo ignoradas, sem buffering.

## Parâmetros de referência

| Parâmetro | Valor |
|---|---:|
| Deslocamento-alvo do Avanço Cortante | 2 blocos |
| Duração de Active do Avanço | 4 ticks |
| Velocidade horizontal-alvo por tick | 0,5 bloco/tick |
| Alcance frontal do sweep do Avanço | 2 blocos |
| Meia-largura do sweep do Avanço | 0,95 bloco |
| Alcance frontal do Corte Ascendente | 2 blocos |
| Limite vertical superior do Corte Ascendente | +2 blocos |
| Velocidade vertical inicial-alvo da criatura | 0,55 |
| Impulso vertical do jogador | 0,25 |

## Como importar

Importe `FightingCraft_WarriorStyle_SkillTests_0.3.6.mcaddon` e ative o Behavior Pack e o Resource Pack no mundo de teste. Se a versão 0.3.5 estiver instalada, o pacote mantém os UUIDs e incrementa a versão dos manifests.

Obtenha os itens:

```mcfunction
/give @s fg:test_guard
/give @s fg:test_quick_slash
/give @s fg:test_arrow_shot
/give @s fg:test_rising_slash
/give @s fg:test_dash_slash
```

## Checklist no Minecraft

1. Confirme que BP e RP carregam sem erro.
2. Em terreno plano, execute o Avanço Cortante partindo parado e observe o deslocamento do início de Active até Recovery. A meta é aproximadamente 2 blocos.
3. Leia a mensagem enviada ao entrar em Recovery: ela informa o deslocamento projetado observado e a referência de 2 blocos.
4. Repita o Avanço contra uma parede. O deslocamento deve ser menor, sem atravessar o bloco; confirme que não há movimento horizontal residual depois de entrar em Recovery.
5. Teste o Avanço em diagonal e começando com movimento horizontal prévio. A direção do golpe deve ser a direção capturada no início de Active.
6. No Corte Ascendente, use criaturas paradas no chão e meça a elevação máxima; compare zumbi, esqueleto e uma criatura de porte diferente.
7. Repita com uma criatura que esteja caindo/subindo antes do golpe: a velocidade vertical inicial deve ser normalizada, e não somada ao movimento anterior.
8. Teste criaturas a 1, 2 e mais de 2 blocos à frente, além de diferentes alturas até +2 blocos.
9. Confirme dano principal/secundário e limite de um acerto por entidade.
10. Reconfirme Bloqueio (inclusive contra machados), Startup/Active/Recovery e rejeição de entradas durante as fases ocupadas.

## Validação offline

- Testes Node: `fc_test_results_036.txt`.
- Sintaxe JS, manifests e JSONs: `fc_validation_report_036.txt`.
- Integridade dos pacotes `.mcaddon` e ZIP-fonte: `fc_addon_integrity_036.txt` e `fc_sha256_036.txt`.
- Teste em Minecraft da 0.3.6: pendente. A meta de 2 blocos ainda não deve ser considerada calibração confirmada até a medição em jogo.
