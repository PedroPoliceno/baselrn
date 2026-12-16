# BaseLRN — Sistema para organizar estudos

Plataforma estática (HTML, CSS, JS puro) para organizar matérias, transformar Markdowns em páginas estáticas com vídeos e quizzes interativos por módulo.

## Estrutura das pastas

```text
baselrn/
├── index.html                        # Página principal
├── README.md                         # Guia rápido de uso e expansão
├── skills/
│   └── modulo-html.md                # Skill para criar novos módulos com IA
├── assets/
│   ├── css/
│   │   └── style.css                 # Estilos da aplicação
│   └── js/
│       └── app.js                    # Engine do quiz, progresso no localStorage e tema
└── courses/
	├── courses.json                  # Metadados dos cursos exibidos na página principal
	├── http/
	│   ├── modulo-01.html
	│   ├── modulo-02.html
	│   ├── modulo-03.html
	│   └── modulo-04.html
	└── fundamentos-computacao/
		├── modulo-01.html
		├── modulo-02.html
		├── modulo-03.html
		├── modulo-04.html
		├── modulo-05.html
		└── modulo-06.html
```

## Como usar

1. Clone o repositório localmente na sua máquina:
```bash
git clone https://github.com/PedroPoliceno/baselrn.git
cd baselrn
```

2. Suba um servidor HTTP localmente usando python:
```bash
python -m http.server 8000
```

Acesse http://localhost:8000 no navegador para visualizar os cursos disponíveis.

## Como adicionar novas matérias
1. Forneça [skill de criação de módulos](./skills/modulo-html.md) para a IA de sua preferência.

2. Peça para dividir o conteúdo em módulos detalhados e gerar uma página HTML para cada módulo seguindo o padrão da skill.

3. Crie uma nova pasta dentro de courses/ com o slug/nome da matéria e salve os arquivos modulo-XX.html.

4. Adicione os metadados da nova matéria em courses/courses.json para que ela apareça na página principal.
