# FightingCraft — PoC 0.3.5: sweeps de 2 blocos e lançamento ajustado

**Base:** PoC 0.3.4 testada pelo criador no Minecraft e considerada funcionando perfeitamente.
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).
**Script API:** `@minecraft/server` 2.12.0.

## O que mudou nesta versão

- Avanço Cortante: alcance do sweep reduzido para **2 blocos**. O impulso horizontal do jogador (`0.9` total em quatro parcelas de `0.225`) e as colisões físicas permanecem inalterados.
- Corte Ascendente: alcance frontal reduzido para **2 blocos**; meia-largura permanece 1 bloco. A faixa vertical agora vai de `-0.5` a `+2.0` blocos relativamente à posição do jogador.
- Lançamento do alvo no Corte Ascendente: impulso vertical inicial alterado de `0.4` para **`0.55`**, parâmetro de teste estimado para uma subida próxima de 2 blocos. O impulso vertical do jogador permanece `0.25`.
- Alvos principais/secundários, valores de dano, tempos das fases e regra de um acerto por entidade foram preservados.
- O Bloqueio continua reduzindo qualquer tipo de dano enquanto `D + A2` estiverem ativos. Machados não cancelam nem desativam a guarda.

## Por que 0.55?

`Entity.applyImpulse` aplica um impulso à velocidade atual da entidade; não define diretamente uma altura-alvo. O valor `0.55` foi adotado como ponto inicial de calibração para aproximadamente 2 blocos em um modelo simplificado com gravidade `0.08` e arrasto vertical `0.98`. Isso não é garantia de altura exata para todas as criaturas Bedrock, especialmente se já estiverem em movimento vertical. A confirmação exige medição dentro do Minecraft.

## Parâmetros atuais

| Parâmetro | Valor |
|---|---:|
| Alcance do Avanço Cortante | 2 blocos |
| Meia-largura do Avanço Cortante | 0,95 bloco |
| Impulso total do Avanço Cortante | 0,9 |
| Alcance do Corte Ascendente | 2 blocos |
| Meia-largura do Corte Ascendente | 1 bloco |
| Limite vertical superior do sweep | +2 blocos |
| Impulso vertical inicial do alvo | 0,55 |
| Impulso vertical do jogador | 0,25 |

## Como importar

Importe `FightingCraft_WarriorStyle_SkillTests_0.3.5.mcaddon` e ative o Behavior Pack e o Resource Pack no mundo de teste. Se a versão 0.3.4 estiver instalada, o pacote usa os mesmos UUIDs e incrementa a versão para permitir atualização do pack.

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
2. Teste o Avanço contra alvos a 1, 2 e mais de 2 blocos.
3. Teste o Corte Ascendente a 1, 2 e mais de 2 blocos, e em alturas diferentes até o limite de 2 blocos.
4. Meça a altura máxima do lançamento do alvo; use criaturas diferentes e sem velocidade vertical prévia para comparação. O objetivo é aproximadamente 2 blocos.
5. Teste alvos múltiplos para confirmar dano principal/secundário e ausência de acertos repetidos.
6. Confirme que o movimento do Avanço ainda respeita paredes e colisões, sem teleporte.
7. Reconfirme Bloqueio, incluindo ataques com machado, tempos e rejeição de entradas durante Startup/Active/Recovery.

## Validação offline

- Testes Node: consultar `fc_test_results_035.txt`.
- Sintaxe JS, manifests e JSONs: consultar `fc_validation_report_035.txt`.
- Pacotes `.mcaddon` e ZIP-fonte: integridade conferida após empacotamento.
- Teste em Minecraft da 0.3.5: pendente.
