# Nexus Brasil · site público

**Ideias para o Brasil. Evidências para avançar.**

[Acessar o portal](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/) · [Propostas](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/propostas.html) · [Método](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/metodologia.html)

O Nexus Brasil é um laboratório cívico em construção. Organiza problemas públicos, fontes e propostas para discussão responsável. É independente, apartidário e não eleitoral.

## O que você encontra

| Conteúdo | Como utilizar |
|---|---|
| 40 propostas em sete áreas | Pesquise por tema e filtre pelo estágio de estudo |
| Cinco análises documentais preliminares | Leia resultado, limitações e próxima etapa de cada proposta |
| 14 observações nacionais históricas | Consulte unidades, datas e fontes; baixe CSV e JSON |
| Manifesto, método e transparência | Entenda compromissos, regras e responsabilidades ainda em formação |

**Ideia não é política implementada.** N1 significa ideia estruturada; N2 indica análise documental preliminar, sem revisão científica independente. O observatório apresenta um recorte histórico, sem atualização em tempo real.

## Como o projeto funciona

Problema → evidência → proposta → custo → riscos → métricas → revisão.

A intenção é tornar as escolhas compreensíveis e revisáveis antes de propor aplicações reais. Financiamento, responsáveis e benefícios não comprovados devem permanecer identificados como pendentes.

## Este repositório

Esta é a **distribuição pública gerada** do portal mantido no NEXUS-COSMOS. O acervo privado permanece separado. O portal NEXUS-BRASIL em outro repositório possui ciclo de manutenção próprio.

```text
site/                       12 páginas e arquivos públicos compilados
scripts/verify_publication.py verificação HTTP e da versão publicada
.github/workflows/pages.yml   publicação exclusiva da pasta site/
CONTRIBUTING.md               como relatar um problema
```

Não edite o HTML compilado como fonte principal. As correções devem ser aplicadas à fonte mantida pelo responsável e gerar nova distribuição. `site/build.json` registra a versão, o commit de origem e os hashes de todos os arquivos publicados.

Para consultar localmente, com Python 3.10 ou superior:

```sh
python3 -B -m http.server 8080 --directory site
```

Abra `http://localhost:8080/`. Os caminhos de recuperação da página 404 são configurados para a hospedagem pública.

## Acessibilidade e privacidade

O conteúdo permanece disponível sem JavaScript. Os filtros funcionam no navegador; há navegação por teclado, foco visível, rótulos nos controles e adaptação para telas pequenas. Melhorias não equivalem a uma certificação de acessibilidade.

O código não possui cadastro, formulários, cookies ou rastreamento. A infraestrutura de hospedagem pode manter logs técnicos. Não publique dados pessoais ou clínicos em issues.

## Próximas etapas

1. Revisão científica e jurídica independente.
2. Formalização de responsáveis e canal institucional de contato.
3. Atualização documentada dos dados e desenvolvimento gradual das propostas.

[Histórico de versões](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/versoes.html) · [Privacidade](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/privacidade.html) · [Termos](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/termos.html)
