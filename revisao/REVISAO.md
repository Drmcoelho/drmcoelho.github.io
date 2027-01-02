# Revisão OCTO · 02/01/2027

Cada pasta tem só os arquivos alterados, no mesmo caminho do repositório.

## Corrigido
- Respira 6–10: injeção do refinador fecha o `<script>` antes de inserir outro; `<base>` herdada, para as fotos abrirem pela rota `modules/`.
- Respira 1: estertor "velcro" em congestão trocado por estertores finos e úmidos; "Aquecamento".
- Respira 4 (interativo e questão 5): pCO₂ "normal-baixa" trocada por 26, coerente com pH 7,28 e HCO₃⁻ 12.
- Perfunde 4, ato 4: responsividade atribuída à inclinação da curva cardíaca, não ao gradiente Pmsf − PVC.
- Perfunde 1 e 18: links para o Respira.
- Filtra 11: reposição de K na CAD com K < 5,0; abaixo de 3,5, repor antes e adiar insulina (4 trechos).
- HEX-G004-033: curva de pressão pleural de −5 a −8 cmH₂O na inspiração.
- Quizzes: 1.777 questões com a posição da resposta redistribuída. Texto das alternativas e gabaritos inalterados.
- Portal: versão da prévia.

- Perfunde 28/28H/30: diluição por ampola com volume FINAL (nora: 4 ampolas + SG 5% 234 mL = 250 mL); tabelas em cartões no celular.
- Perfunde 28/28H: leitura inversa (mL/h → dose), links diretos `#calculadora`, `#diluicoes`, `#farmacologia`; QR codes em `qr/`.
- Perfunde 28/28H: faixa usual da noradrenalina 0,01–0,5 (acima: dose alta); ajuste renal da milrinona; aviso base × sal (8 mg de hemitartarato = 4 mg de base).
- Perfunde 28/29/30: milrinona sem alegação de "menos arritmia" (DOREMI); noradrenalina no cardiogênico hipotenso (ressalva, gabarito intacto); M16 e M3 com nota de limite do modelo; textos de bastidor retirados (28C, 29).
- Filtra/Dialisa: leitura completa dos 40 módulos. Correções objetivas em M0, M1, M3, M7, M9, M13, M18, M24, M26, M28, M37, M39 e no hub. Lista em `FILTRA-achados.md`.

- **Ventila (fix7)**: curvas de pressão do V5 que não desenhavam; driving do caso do V5 (27 → 24); TracMan no V13 (dois terços → ≈55%); gabarito de V17–V29 redistribuído por A–D; contagens do índice. Detalhe em `VENTILA-achados.md`.

- **Perfunde 0–27 (fix8)**: conta do caso do M10 (PA real 112/78 → 102/68) e do M9 (RVS 1500 → 1600); Adair → Gordon-Huxley-Julian no M6; 'prop/propõe a MAP' → 'escora'; rótulos e arquivos de bastidor removidos. Detalhe em `PERFUNDE-achados.md`.

- **Decisões do autor (fix9)**: índice do Choca lista 28A–28H; "Hexápode" sai do texto visível de Respira, Choca e Filtra (vira OCTO; ficam as chaves internas, os IDs [HEX-…] das pranchas e o nome do repositório do acervo); siglas do Perfunde em português (MAP→PAM, SBP→PAS, DBP→PAD, CVP→PVC, PVR→RVP, SVR→RVS, CO→DC, SV→VS, EF→FE, IVC→VCI, JVD→turgência jugular); pontes do Perfunde ao Respira viram links.

## Como reproduzir
`scripts/fix.py` (faz `git checkout` dos três clones) e depois `fix2.py` … `fix9.py`, nessa ordem (`fix9.py` usa `sig.py`).

## Cobertura da leitura
`cobertura.json`: um registro por arquivo (lido ou não, e os achados). Hoje: 116 de 166 (Filtra · Dialisa, Ventila e Perfunde · Choca completos).

## Em aberto
- Alternativa certa é a mais longa: Respira 90%, Filtra/Dialisa 85%, Perfunde 64%. Posição da resposta está equilibrada em todos.
- Filtra/Dialisa: pendências que dependem do autor (motor do M3, 1ª sessão M25×M34, refilling, gabaritos do M9, fronteira SaMD dos Labs) em `FILTRA-achados.md`.
- Perfunde e Ventila: pendências em `ACHADOS-2.md`.
- CAD, tratado: os 236 gabaritos das lâminas são "A".
- CAD, `canon/policy.json`: limiar de HHS 320 aplicado à osmolalidade efetiva; conferir com a Figura 2 do consenso de 2024.
- Ventila 17–29: retorno do quiz usa a mesma frase final em todas as questões.
