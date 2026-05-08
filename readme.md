# 🎮 GameDev-Pro – Página de Venda

**GameDev-Pro** é uma landing page moderna, escura (dark mode) e projetada para alta conversão, focada na venda de um curso de criação de jogos do zero. O projeto apresenta uma estrutura limpa e direta, contendo chamadas para ação (CTAs), apresentação de benefícios, módulos do curso, prova social e seção de perguntas frequentes (FAQ).

Este projeto faz parte do desenvolvimento da disciplina de Sistemas Inteligentes.

## 🛠 Tecnologias Utilizadas

* **HTML5:** Estrutura semântica das seções (Hero, Benefícios, Conteúdo, etc).
* **CSS3:** Estilização baseada em design moderno, layout responsivo e uso de cores vibrantes (roxo, azul, neon) contrastando com o fundo escuro.
* **JavaScript:** Lógica simples e interações dinâmicas da página.

## 🚀 Como Executar o Projeto

Como o projeto é construído em tecnologias front-end puras (Vanilla HTML, CSS e JS), ele não exige a instalação de dependências pesadas, mas você pode usar alguns comandos para rodá-lo localmente com facilidade.

### Opção 1: Usando Live Server (Recomendado)
Se você utiliza o **VS Code** ou o **Cursor**, a forma mais rápida é usar a extensão *Live Server*.
1. Instale a extensão **Live Server** na sua IDE.
2. Abra a pasta do projeto.
3. Clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"**.
4. O navegador abrirá automaticamente a página.

### Opção 2: Servidor Python
Caso você tenha o Python instalado, você pode levantar um servidor local rapidamente usando o terminal. Abra o terminal na pasta raiz do projeto e execute:
```bash
python -m http.server 8000

```

Em seguida, abra o seu navegador e acesse: `http://localhost:8000`

### Opção 3: Usando Taskfile

O projeto conta com um arquivo `Taskfile.yml`. Se você possui o [Task](https://taskfile.dev/) instalado globalmente na sua máquina, você pode gerenciar a execução usando o comando:

```bash
task

```

*(Verifique no arquivo `Taskfile.yml` os comandos e fluxos configurados para a build/execução).*

---

## 🤖 Experiência de Desenvolvimento: Cursor IDE e OpenSpace

O desenvolvimento do **GameDev-Pro** serviu também como um laboratório prático para testar o uso de Inteligência Artificial no fluxo de engenharia de software, utilizando a IDE **Cursor** em conjunto com a ferramenta **OpenSpace** (agente de IA autônomo).

### O Uso Inicial nas Tasks

No início do projeto, delegamos várias *tasks* (tarefas) ao OpenSpace para acelerar o desenvolvimento. A ferramenta ajudou a montar o esqueleto inicial da landing page, separar as seções de venda (Hero, Oferta, FAQ) e aplicar a base da estilização escura. A capacidade da IA de compreender o contexto das tarefas e gerar a estrutura rapidamente foi muito produtiva.

### O Desafio e a Remoção do OpenSpace (Limitação de Tokens)

Entretanto, durante o progresso do desenvolvimento, enfrentamos um gargalo técnico severo relacionado aos limites da plataforma. Foi constatado que **as ações automatizadas executadas pelo OpenSpace consumiam uma quantidade massiva de tokens**.

O agente de IA acabava "puxando" muito mais tokens para ler, planejar e modificar arquivos de forma autônoma do que se o trabalho fosse feito codificando manualmente (usando apenas o autocomplete ou o chat padrão do Cursor). Devido à **limitação de tokens do Cursor**, o custo da operação se tornou insustentável, esgotando a cota rapidamente.

Como solução de contorno para conseguir finalizar a landing page do GameDev-Pro, **foi necessário remover o OpenSpace do fluxo de trabalho**. O restante do desenvolvimento (refinamentos de CSS, ajustes de layout e estrutura) foi feito de maneira tradicional e mais econômica, garantindo a entrega da página sem o bloqueio por falta de tokens.

```

```
