# FightingCraft — Plano de continuidade após a PoC 0.3.4

**Estado:** PoC 0.3.3 testada pelo criador no Minecraft, com retorno geral positivo. PoC 0.3.4 preparada e validada offline; teste dentro do Minecraft pendente.  
**Base:** `FightingCraft_WarriorStyle_SkillTests_Source_v0.3.4.zip` e GDD v53.  
**Plataforma:** Minecraft Bedrock Edition — Add-On (Behavior Pack + Resource Pack).

## 1. Decisões vigentes

- O Bloqueio requer `D` (agachar) + `A2` (manter `fg:test_guard` em uso) simultaneamente.
- Soltar qualquer um encerra a guarda.
- Enquanto ativa, a guarda reduz qualquer tipo de dano recebido, sem filtro de causa, atacante, projétil ou direção. O evento não é cancelado.
- **Machados não cancelam nem desativam a guarda.** Não existe exceção de machado na regra atual; o dano de um ataque de machado continua sujeito à redução geral.
- Os 50% são um parâmetro provisório, não uma porcentagem final já medida.
- Os tempos permanecem: Disparo de Flecha `2/1/7`, Corte Ascendente `5/2/8`, Avanço Cortante `3/4/9` ticks. Corte Rápido não tem temporizador customizado.
- Entradas durante Startup, Active ou Recovery são ignoradas, sem buffering.

## 2. O que a PoC 0.3.4 implementa

### Avanço Cortante

- Distribui o impulso horizontal total de referência `0.9` em quatro aplicações de `0.225`, uma por tick Active.
- Captura a direção horizontal no início da fase Active.
- Consulta um sweep horizontal à frente do jogador, com alcance de 3 blocos e meia-largura de 0.95 bloco.
- O candidato válido mais próximo no eixo frontal torna-se o alvo principal; só depois que ele recebe o dano especial os demais alvos da área podem receber 1 ponto cada.
- A física do Minecraft resolve colisões; não há teleporte.

### Corte Ascendente

- Implementa uma área de sweep vertical à frente do jogador, com alcance de 3 blocos, meia-largura de 1 bloco e faixa vertical de -0.5 a +3.25 blocos relativa à posição do jogador.
- O primeiro alvo válido que recebe o dano especial torna-se o principal.
- O alvo principal recebe impulso vertical de referência 0.4; o jogador recebe impulso vertical 0.25 quando o acerto principal acontece. Os componentes horizontais de knockback (`0.18` no alvo principal e `0.1` nos secundários) são parâmetros provisórios.
- Alvos adicionais dentro da área recebem 1 ponto cada, apenas depois do acerto principal.

### Limite de acertos

- Cada entidade recebe no máximo um acerto por execução, mesmo com Active de 4 ticks (Avanço) ou 2 ticks (Corte Ascendente).
- A geometria é uma aproximação funcional para calibração no Bedrock, não uma cópia comprovada dos hitboxes internos vanilla. No Avanço, os componentes de knockback do alvo principal são `0.35` horizontal/`0.05` vertical; os secundários usam `0.2`/`0.02`. Esses valores são provisórios.

## 3. Testes obrigatórios no Minecraft

1. Importar `FightingCraft_WarriorStyle_SkillTests_0.3.4.mcaddon`, ativando BP e RP.
2. Verificar o Bloqueio contra ataque de machado: a guarda deve permanecer ativa e reduzir o dano; não deve existir desativação especial.
3. Medir a distância real do Avanço Cortante durante os quatro ticks Active em terreno plano.
4. Repetir o Avanço contra parede/bloco e confirmar que a colisão do Minecraft impede atravessar obstáculos.
5. Testar Avanço em um alvo principal e múltiplos alvos secundários, verificando dano especial/1 ponto e ausência de acertos repetidos.
6. Testar Corte Ascendente com alvos no chão, plataformas e alturas crescentes; registrar o alcance vertical efetivo.
7. Testar Corte Ascendente com múltiplos alvos e verificar dano principal/secundário e limite de um acerto por entidade.
8. Confirmar os tempos `3/4/9` e `5/2/8` e a rejeição de entradas durante todas as fases.
9. Confirmar que Disparo de Flecha continua `2/1/7`, Corte Rápido permanece sem temporizador próprio e guarda segue `D + A2`.

## 4. Pendências conhecidas

- O displacement real do Avanço Cortante ainda depende de medição; o impulso total 0.9 foi repartido em quatro aplicações, mas isso não garante por si só exatamente 2 blocos.
- Altura, alcance e largura dos sweeps ainda precisam de calibração em jogo.
- A busca de alvos utiliza projeção geométrica sobre posições das entidades; não reproduz exatamente o algoritmo interno de sweep da espada vanilla.
- O sistema ainda não aplica redução de knockback nem supressão de efeitos secundários durante Bloqueio.
- Animação do escudo e preparação visual do arco permanecem pendentes.
- O moveset permanece separado do Input Buffer final.

## 5. Próxima sequência após os testes

1. Ajustar deslocamento/colisão do Avanço e a geometria horizontal do sweep com base nas medições do jogo.
2. Ajustar a extensão vertical do Corte Ascendente com base nos alvos realmente alcançados.
3. Verificar se a regra de dano secundário e o limite de um acerto por entidade se comportam como planejado em multiplayer e em entidades com tamanhos diferentes.
4. Avançar para feedback visual (escudo e arco) depois de estabilizar a execução dos golpes.
5. Planejar a integração ao Input Buffer apenas quando a captura de entradas e o comportamento das habilidades estiverem suficientemente estáveis.

## 6. Validação offline da 0.3.4

- Testes automatizados Node: **26/26 aprovados**.
- `node --check` nos seis módulos JavaScript: aprovado.
- Manifests e JSONs: válidos.
- Integridade dos pacotes `.mcaddon` e ZIP-fonte: verificada.
- Teste dentro do Minecraft: pendente até o criador importar e testar esta revisão.
