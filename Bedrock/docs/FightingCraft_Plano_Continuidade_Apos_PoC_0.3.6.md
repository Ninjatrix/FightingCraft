# FightingCraft — Plano de continuidade após a PoC 0.3.6

**Estado:** PoC 0.3.4 foi testada pelo criador no Minecraft e considerada funcionando perfeitamente. PoC 0.3.6 preparada e validada offline; teste dentro do Minecraft pendente.
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.6.zip` e GDD v55.
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisões vigentes

- Bloqueio: manter `D + A2` para reduzir qualquer tipo de dano. Machados não cancelam nem desativam a guarda. A redução de 50% é provisória.
- Tempos Startup/Active/Recovery: Disparo de Flecha `2/1/7`, Corte Ascendente `5/2/8`, Avanço Cortante `3/4/9` ticks.
- Avanço Cortante: deslocamento-alvo de 2 blocos durante quatro ticks Active (0,5 bloco/tick), usando correção de velocidade horizontal; ao entrar em Recovery, remove-se a velocidade horizontal residual. Sem teleporte; colisões podem encurtar o percurso.
- Sweep do Avanço: alcance frontal 2 blocos, meia-largura 0,95.
- Corte Ascendente: alcance frontal 2 blocos, meia-largura 1,0, faixa vertical de `-0.5` a `+2.0` blocos.
- Lançamento do alvo: velocidade vertical inicial normalizada para `0.55`, estimada para elevação próxima de 2 blocos. A altura exata depende da física Bedrock, entidade e colisões. O impulso vertical do jogador permanece `0.25`.
- Regra dos sweeps: alvo principal recebe dano especial; secundários recebem 1 ponto somente após o principal ser atingido; um acerto máximo por entidade por execução.

## 2. O que a PoC 0.3.6 implementa

### Avanço Cortante

O jogador tem velocidade horizontal ajustada para `0.5` na direção capturada durante cada tick de Active. Como são quatro ticks, a referência em terreno plano é 2 blocos. O ajuste usa `Entity.getVelocity()` para calcular a diferença e `Entity.applyImpulse()` para aplicá-la. Ao iniciar Recovery, a velocidade horizontal restante é cancelada. O movimento vertical não é zerado. O ambiente continua resolvendo colisões, por isso paredes e obstáculos podem reduzir a distância. O código informa a projeção do deslocamento observada ao entrar em Recovery.

### Corte Ascendente

O volume de ataque seleciona entidades até 2 blocos à frente e até +2 blocos na vertical. Ao lançar a criatura, o código consulta sua velocidade atual e ajusta a componente Y para a referência `0.55`, em vez de somar `0.55` a uma velocidade vertical pré-existente. O objetivo de projeto é uma subida próxima de 2 blocos; medir no jogo para diferentes entidades. O próprio jogador continua recebendo o impulso `0.25`.

## 3. Testes obrigatórios no Minecraft

1. Importar `FightingCraft_WarriorStyle_SkillTests_0.3.6.mcaddon` e ativar BP + RP.
2. Executar Avanço em terreno plano, partindo parado; comparar deslocamento observado com 2 blocos.
3. Testar avanço em diagonal, começando com movimento prévio e contra parede; confirmar direção, parada no Recovery e colisões.
4. Medir a elevação da criatura lançada por Corte Ascendente, testando diferentes espécies e velocidades verticais iniciais.
5. Confirmar o limite do sweep em 2 blocos à frente e +2 blocos na vertical.
6. Testar alvos múltiplos, dano primário/secundário e limite de um acerto por entidade.
7. Fazer regressão de guarda (todos os danos, inclusive machados), tempos e rejeição de entradas durante ações.

## 4. Limites conhecidos

- O deslocamento de 2 blocos é uma meta em terreno livre, não uma garantia diante de colisões, lag ou movimento externo.
- O script corrige velocidade horizontal nos quatro ticks Active; o deslocamento final precisa ser medido no Minecraft.
- `0.55` é velocidade vertical inicial, não uma altura diretamente definida. A elevação real depende da física da versão Bedrock, criatura, velocidade subsequente e colisões.
- A faixa de sweep usa posição dos centros/localizações das entidades e não reproduz exatamente a hitbox interna vanilla.
- A PoC continua acionada por itens de teste; não representa ainda a integração final ao Input Buffer.

## 5. Próximos passos após a validação

1. Ajustar a velocidade horizontal (se necessário) até o deslocamento médio em terreno plano se aproximar de 2 blocos.
2. Ajustar `0.55` se a altura observada do lançamento ficar claramente abaixo ou acima de 2 blocos.
3. Se deslocamento e lançamento forem aceitos, seguir para o feedback visual pendente (escudo no Bloqueio e preparação visual do arco no Disparo de Flecha).
4. Depois, integrar as habilidades ao Input Buffer e executar regressão/multiplayer.

## 6. Validação offline

- Testes automatizados Node e `node --check` dos módulos JavaScript.
- Manifests e JSONs validados.
- Integridade dos pacotes `.mcaddon` e ZIP-fonte verificada.
- Teste em Minecraft da 0.3.6: pendente.
