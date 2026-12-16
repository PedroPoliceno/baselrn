---
name: modulo-html
description: Gera páginas de módulos HTML estáticos para o catálogo BaseLRN seguindo exatamente o mesmo padrão visual e estrutural (classes, IDs, atributos de progresso, bloco de vídeo, artigo com headings/tabelas/blocos de código, quiz de 10 questões e scripts), sem depender de builder.py. Use quando o usuário pedir para criar, atualizar ou gerar páginas de módulos estáticos no padrão BaseLRN ou manter a estrutura exata da plataforma.
---

# modulo-html

## Summary

Gera páginas HTML estáticas autossuficientes para módulos de curso no padrão exato do **BaseLRN**, preservando estrutura DOM, classes, navegação, bloco de vídeo, artigo técnico, quiz de 10 questões e scripts sem depender de `builder.py` e evitando divergências visuais ou estruturais entre módulos e cursos.

## When to Use

- Gerar páginas `modulo-XX.html` para novos módulos de cursos estáticos no mesmo padrão.
- Replicar exatamente a estrutura HTML, classes (`topbar`, `topbar-left`, `menu-toggle`, `brand`, `brand-badge`, `topbar-nav`, `topbar-link`, `theme-btn`, `layout`, `sidebar`, `sidebar-section-title`, `sidebar-list`, `sidebar-item`, `status-dot`, `toc-list`, `main`, `container`, `nav-buttons`, `btn`, `btn-outline`, `btn-primary`, `video-card`, `video-header`, `video-title`, `video-tag`, `video-description`, `video-wrapper`, `video-note`, `lesson-card`, `table-responsive`, `code-block-wrapper`, `code-block-header`, `copy-btn`, `quiz-section`, `quiz-header`, `quiz-badge`, `quiz-actions`, `quiz-result`), scripts (`../../assets/js/app.js` e `window.QUIZ_DATA`) e navegação dos módulos existentes.
- Atualizar ou gerar módulos estáticos sem rodar `builder.py` nem quebrar o layout, o tema ou o rastreamento de progresso da plataforma.

## Steps

### 1. Preservar o esqueleto HTML e os caminhos relativos
- Abra com:
  ```html
  <!DOCTYPE html>
  <html lang="pt-BR">
  <head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>... — <Nome do Curso></title>
	<link rel="stylesheet" href="../../assets/css/style.css" />
  </head>
  ```
- Mantenha `<header class="topbar">` com:
  - `.topbar-left`: `<button id="menu-toggle" class="menu-toggle" type="button" aria-label="Menu">☰</button>`, link `../../index.html` com `class="brand"`, `<span>BaseLRN</span>` e `<span class="brand-badge">...</span>`.
  - `.topbar-nav`: `<a href="../../index.html" class="topbar-link">Catálogo</a>` e `<button id="theme-toggle" class="theme-btn" type="button">🌙 Escuro</button>`.
- Mantenha `<div class="layout">` com `<aside id="sidebar" class="sidebar">` e `<main class="main"><div class="container">...</div></main>`.

### 2. Montar a sidebar e o sumário (TOC)
- Use `<div class="sidebar-section-title">` nos títulos da sidebar (nunca use `.sidebar-title` nem `style` inline).
- Em `<ul class="sidebar-list">`, liste os módulos usando `<li class="sidebar-item">` em cada item e `<a href="modulo-XX.html" class="active">` no módulo atual (e `class=""` nos demais), cada um contendo:
  ```html
  <span>XX. Título Curto</span>
  <span class="status-dot" data-progress-key="<curso>:modulo-XX"></span>
  ```
- Em `<ul class="toc-list">`, espelhe os títulos `<h2>` do módulo com links `#id` correspondentes e termine com:
  ```html
  <li><a href="#quiz-section">Quiz de Fixação (10 questões)</a></li>
  ```

### 3. Montar a navegação, o bloco de vídeo e o artigo
- Use `<div class="nav-buttons">` no topo e no rodapé de `.container` com links `.btn.btn-outline` e `.btn.btn-primary` (`← Catálogo`, `← Anterior: Módulo XX`, `Próximo: Módulo XX →` ou `Concluir Curso ✓`).
- Inclua `<section class="video-card">` com:
  - `.video-header`: `<h2 class="video-title">🎬 Resumo em Vídeo — Módulo XX</h2>` e `<span class="video-tag">NotebookLM Overview</span>`
  - `<p class="video-description">...</p>`
  - `.video-wrapper` com `<video controls preload="metadata" poster=""><source src="videos/modulo-XX.mp4" type="video/mp4" />Seu navegador não suporta reprodução de vídeo HTML5.</video>`
  - `<p class="video-note">...</p>` explicando como salvar o arquivo em `videos/modulo-XX.mp4` sem depender de `builder.py`.
- Coloque o conteúdo principal dentro de `<article class="lesson-card">` com:
  - Headings: `<h1 id="...">`, seções `<h2 id="...">`, subseções `<h3 id="...">`
  - Textos e listas: parágrafos `<p>`, listas `<ul>` / `<ol>`
  - Citações: `<blockquote><p><strong>Resumo da seção:</strong> ...</p></blockquote>`
  - Tabelas: `<div class="table-responsive"><table><thead><tr>...</tr></thead><tbody>...</tbody></table></div>`
  - Blocos de código:
	```html
	<div class="code-block-wrapper">
	  <div class="code-block-header">
		<span><linguagem></span>
		<button type="button" class="copy-btn">Copiar</button>
	  </div>
	  <pre><code>...</code></pre>
	</div>
	```
- Escreva todo o conteúdo em HTML válido (`<strong>`, `<em>`, `<code>`, etc.): nunca deixe sintaxe Markdown bruta (como `**` ou `*` soltos) dentro do HTML.

### 4. Incluir o quiz de 10 questões e os scripts finais
- Renderize `<section id="quiz-section" class="quiz-section">` com:
  - `.quiz-header`: `<h2>🧠 Quiz de Fixação — Módulo XX</h2>` e `<span class="quiz-badge">10 Perguntas</span>`
  - `<div id="quiz-container" data-course-id="<curso>" data-module-id="modulo-XX"></div>`
  - `.quiz-actions`: `<button id="submit-quiz" class="btn btn-primary" type="button">Verificar Respostas</button>` e `<button id="reset-quiz" class="btn btn-outline" type="button">Refazer Quiz</button>`
  - `<div id="quiz-result" class="quiz-result"></div>`
- Antes de `</body>`, inclua:
  ```html
  <script>
	window.QUIZ_DATA = {
	  "module_id": "modulo-XX",
	  "questions": [
		// 10 objetos contendo: question, options (4 alternativas), answer (índice 0 a 3) e explanation
	  ]
	};
  </script>
  <script src="../../assets/js/app.js"></script>
  ```

### 5. Validar estrutura antes de entregar
- Confira se as classes padrão (`menu-toggle`, `theme-btn`, `topbar-link`, `sidebar-section-title`, `sidebar-item`, `video-description`, `video-note`) estão presentes e sem `style` inline ou classes alternativas (`icon-btn`, `sidebar-title`, `small-note`).
- Confira se não há asteriscos (`**` ou `*`) de Markdown soltos no HTML e se a indentação é limpa e consistente.
- Confira se todos os `id` da `.toc-list` batem com os `<h2>` no artigo e `#quiz-section`.
- Confira se `data-progress-key`, `data-course-id`, `data-module-id`, `window.QUIZ_DATA.module_id` e os caminhos `videos/modulo-XX.mp4` e `../../assets/js/app.js` estão consistentes.

## Gotchas

- **Nomes e atributos críticos:** Nunca altere nomes de classes, IDs ou atributos `data-*` usados pela plataforma (`#menu-toggle`, `#theme-toggle`, `.menu-toggle`, `.theme-btn`, `.topbar-link`, `.sidebar-section-title`, `.sidebar-item`, `.status-dot`, `data-progress-key`, `.video-description`, `.video-note`, `#quiz-container`, `data-course-id`, `data-module-id`, `#submit-quiz`, `#reset-quiz`, `#quiz-result`, `.copy-btn`), pois isso quebra o estilo ou o script `app.js` e causa divergências visuais entre páginas.
- **Wrappers obrigatórios:** Nunca omita o wrapper `<div class="table-responsive">` ao redor de `<table>` nem o `<div class="code-block-wrapper">` ao redor de `<pre><code>`.
- **Formatação limpa:** Nunca insira sintaxe Markdown literal (`**negrito**`, `*itálico*`) dentro de tags HTML nem adicione estilos inline desnecessários.
- **Regra do Quiz:** Mantenha exatamente **10 perguntas** em `window.QUIZ_DATA.questions` com `answer` dentro do índice de `options` (`0` a `3`).
