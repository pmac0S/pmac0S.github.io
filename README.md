# Portfólio — Pedro Ataide

Portfólio pessoal e acadêmico de Pedro Ataide, estudante de Ciência da Computação na CESAR School. O projeto reúne minha trajetória, interesses, certificações e projetos, combinando tecnologia, arte e cultura em uma interface minimalista e interativa.

[![Portfólio](https://img.shields.io/badge/Portfólio-Visitar-5865F2?style=flat-square)](https://pmac0s.github.io/)
[![GitHub Pages](https://img.shields.io/badge/Hospedagem-GitHub%20Pages-181717?style=flat-square&logo=github)](https://pmac0s.github.io/)

[**Acessar o portfólio**](https://pmac0s.github.io/)

![Vista do Recife Antigo, imagem de compartilhamento do portfólio](img/social-preview.jpg)

## Tecnologias

[![HTML, CSS e JavaScript](https://skillicons.dev/icons?i=html,css,js)](https://developer.mozilla.org/)

- **HTML5:** estrutura das páginas, conteúdo e metadados.
- **CSS3:** identidade visual, temas, responsividade, transições e animações.
- **JavaScript:** interações, tradução, preferências locais e gerenciamento de áudio.
- **Git e GitHub:** versionamento, branches e pull requests.
- **GitHub Pages:** publicação do site estático.

O portfólio não exige framework, backend ou instalação de dependências. Python e Flask fazem parte dos projetos apresentados, não da execução do portfólio.

## Funcionalidades

- Temas claro e escuro e alternância entre português e inglês, com preferências salvas em `localStorage`.
- Cartão de boas-vindas exibido diretamente em toda visita ou atualização da página inicial, com respeito à preferência por movimento reduzido.
- Pré-visualizações de fotografias, referências culturais e equipes Pokémon.
- Galeria acadêmica e seção de tecnologias com ícones e tooltips.
- Efeitos sonoros sintetizados pela Web Audio API, músicas regionais em MP3 e controle de áudio.
- Navegação por teclado, indicadores de foco e atributos ARIA em controles selecionados.
- Layout responsivo e página 404 personalizada inspirada em Pokémon.
- Metadados de SEO, Open Graph, Twitter Cards, JSON-LD na página inicial, sitemap e robots.txt.

## Projetos apresentados

| Projeto | Descrição | Links |
| --- | --- | --- |
| SentinelaOnline | Versão web do SentinelaLog, integrando uma interface web ao sistema Python original. | [Demonstração](https://sentinelaonline.onrender.com/) · [Código](https://github.com/pmac0S/SentinelaOnline) |
| SentinelaLog | Projeto acadêmico em equipe para monitoramento de acessos. | [Código](https://github.com/yuk1407/Projeto-de-FP) |
| A Última Roda | Experiência narrativa desenvolvida com Bitsy Tuxedo. | [Jogar](https://urso-grande.itch.io/a-ultima-roda) |

## Estrutura do repositório

```text
portfolio/
├── index.html          # Apresentação pessoal e tecnologias
├── cesar.html          # Formação acadêmica e galeria
├── projetos.html       # Projetos acadêmicos e pessoais
├── estudos.html        # Certificações e eventos
├── sobre.html          # Interesses pessoais
├── contato.html        # Contatos e redes sociais
├── 404.html            # Página de erro personalizada
├── css/
│   └── style.css       # Estilos compartilhados
├── js/
│   ├── script.js       # Temas, idiomas e interações
│   └── sounds.js       # Efeitos sonoros e músicas
├── img/                # Fotografias, ícones e recursos visuais
├── audio/              # Músicas das regiões Pokémon
├── certificados/       # Documentos de certificações
├── sitemap.xml         # Mapa das páginas públicas
├── robots.txt          # Orientações para rastreadores
└── README.md           # Documentação
```

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/pmac0S/pmac0S.github.io.git
cd pmac0S.github.io
```

Com Python 3 instalado, inicie um servidor HTTP local:

```bash
python3 -m http.server 8000
```

Acesse [localhost:8000](http://localhost:8000/). Para encerrar o servidor, pressione `Ctrl+C` no terminal. No Windows, também é possível usar `py -m http.server 8000`.

A página 404 pode ser visualizada localmente em `/404.html`; o tratamento automático de endereços inexistentes deve ser testado no GitHub Pages. Alguns ícones e sprites externos dependem de conexão com a internet. A reprodução de áudio pode depender de interação prévia, conforme as políticas do navegador.

## Histórico de melhorias

| PR | Alteração |
| --- | --- |
| #1 | Seção de linguagens e ferramentas |
| #2 | Tooltips personalizados |
| #3 | Navegação por teclado e acessibilidade |
| #4 | Responsividade para dispositivos móveis |
| #5 | SEO e metadados de compartilhamento |
| #6 | Compressão de imagens e melhorias no carregamento |
| #7 | Carregamento de áudio sob demanda e liberação de recursos |
| #8 | Página de erro 404 personalizada |
| #9 | Apresentação dos projetos e tecnologias |
| #10 | Ampliação da documentação do README |

## Verificações recomendadas

Antes de publicar novas alterações:

- Conferir o layout em telas pequenas e grandes, nos dois temas e idiomas.
- Testar navegação por teclado, links, tooltips, galeria e controles sonoros.
- Validar o HTML com o [W3C Markup Validation Service](https://validator.w3.org/).
- Avaliar desempenho e acessibilidade com Lighthouse.
- Conferir a publicação e a página 404 no GitHub Pages.

Essas verificações são recomendações de manutenção, não uma declaração de conformidade ou de resultados de auditoria.

## Recursos e referências

- [Skill Icons](https://skillicons.dev/) — ícones de tecnologias.
- [Pokémon](https://www.pokemon.com/) — referências culturais, personagens e músicas.
- [CESAR School](https://www.cesar.school/) — formação acadêmica.
- [MDN Web Docs](https://developer.mozilla.org/) — referência para tecnologias web.

Os recursos de terceiros pertencem aos respectivos titulares. A presença de um recurso neste repositório não implica autorização para sua redistribuição.

## Autor

**Pedro Ataide** — estudante de Ciência da Computação na CESAR School.

[Portfólio](https://pmac0s.github.io/) · [GitHub](https://github.com/pmac0S) · [LinkedIn](https://www.linkedin.com/in/pedro-ataide-costa/)
