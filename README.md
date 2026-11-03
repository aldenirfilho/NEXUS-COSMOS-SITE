# 360 X Brasil · Plano D

**Ideias conectadas. Futuro em construção.**

[Abrir o portal](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/) · [Explorar ideias](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/propostas.html) · [Desenvolver uma contribuição](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/participar.html)

360 X e Plano D são nomes da mesma iniciativa cívica, anteriormente chamada NEXUS. O projeto conecta pessoas, conhecimento e método para desenvolver propostas compreensíveis, testáveis e abertas à revisão. É independente, apartidário e não eleitoral.

## Comece por uma pergunta

| Quero… | Onde encontrar |
|---|---|
| Entender o propósito | [Manifesto](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/manifesto.html) |
| Explorar um tema | [40 ideias em sete áreas](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/propostas.html) |
| Ver como uma ideia pode avançar | [Três desenhos de projeto](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/projetos.html) |
| Conferir fontes e limites | [Evidências](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/evidencias.html) e [observatório](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/observatorio.html) |
| Contribuir | [Oficina de ideias](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/participar.html#oficina) |

## Da ideia a um projeto

1. **Compreender:** delimitar o problema e o contexto.
2. **Fundamentar:** explicitar fontes, alternativas e incertezas.
3. **Desenhar:** definir um recorte, recursos, riscos e responsáveis.
4. **Reavaliar:** medir o que foi definido e decidir se vale continuar.

Três desenhos ilustram o método: **Cuidado contínuo**, **Aprender de novo** e **Orçamento legível**. São propostas editoriais em discussão; não representam pilotos executados, financiamento confirmado ou resultados medidos. Cada plano apresenta hipótese, etapas, indicadores propostos, recursos e condições para avançar.

## O que funciona na versão 4.1

- 15 páginas com navegação responsiva e conteúdo disponível sem JavaScript.
- Catálogo com pesquisa sem distinção de acentos, filtros por área e estágio e links para cada ideia.
- Oficina local: escolha um projeto ou ideia, adapte os campos, revise, copie ou baixe o rascunho em Markdown.
- Cinco análises documentais preliminares e 14 observações nacionais históricas, com fontes, unidades e datas preservadas.
- Metodologia, governança proposta, privacidade, termos e histórico de versões.

**O que ainda precisa de trabalho:** revisão científica e jurídica independente, responsáveis institucionais, orçamento, canal de direitos e avaliação dos projetos. N1 é uma ideia inicial; N2 é uma análise preliminar de fonte, não uma autorização para implementar.

## Cuidado contínuo — plano para revisão

[Revisar o plano UTI → enfermaria](https://aldenirfilho.github.io/NEXUS-COSMOS-SITE/cuidado-continuo.html). A minuta inclui oito semanas propostas, recursos, seis indicadores, regras de pausa e fontes. O arquivo editável é gerado da mesma fonte da página. Não representa autorização, recrutamento ou execução de piloto.

## Privacidade da oficina

Os campos ficam somente na memória da aba. Não há cadastro, envio automático ou armazenamento persistente. Copiar e baixar são ações do visitante. Abrir uma issue no GitHub não transmite o rascunho; revise e compartilhe manualmente apenas informações públicas. A hospedagem pode manter logs técnicos.

## Como este repositório funciona

Esta é uma **distribuição pública gerada**. A fonte de manutenção permanece no NEXUS-COSMOS privado, separada de seu núcleo de conhecimento. Os nomes do repositório e as URLs foram preservados para manter compatibilidade.

```text
site/                         páginas e arquivos públicos compilados
scripts/verify_publication.py  verificação do conteúdo publicado
.github/workflows/pages.yml   deploy exclusivo da pasta site/
CONTRIBUTING.md                orientação para contribuições
```

Para abrir localmente, com Python 3.10+:

```sh
python3 -B -m http.server 8080 --directory site
```

Abra `http://localhost:8080/`. Para corrigir o produto, altere a fonte mantida pelo responsável e gere nova distribuição. Evite tratar o HTML compilado como uma segunda fonte editável.

`site/build.json` registra versão, commit de origem e hashes. Cada deploy só é aprovado depois da conferência por HTTP do conteúdo esperado e da página 404. O marcador vazio `.nojekyll` é conferido no pacote, pois não é uma rota servida pelo Pages.

A atualização visual de 31/10/2026 **não representa nova coleta de indicadores ou revisão científica**. As datas históricas permanecem visíveis. Testes técnicos não equivalem a uma certificação de acessibilidade.
