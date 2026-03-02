# Cadastro de Usuários - Testes Web (FrontEnd)

Suíte de testes automatizados para validação da funcionalidade de **Cadastro de Usuários** do sistema [ServeRest](https://serverest.dev/), desenvolvida com foco em qualidade, manutenibilidade e boas práticas de automação de testes.

---

## Documento - Estratégia e Cenários BDD (Testes WEB e API):
https://docs.google.com/document/d/1kIhzwVqWpsVe6nAWmb3MmuIyx9Ve910WFOy-YHC-SiI/edit?usp=sharing

## 📋 Sumário

- [Introdução](#introdução)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Padrões de Projeto e Decisões Técnicas](#padrões-de-projeto-e-decisões-técnicas)
- [Regras de Negócio](#regras-de-negócio)
- [Cenários de Teste](#cenários-de-teste)
- [Geração de Relatórios](#geração-de-relatórios)
- [Boas Práticas Implementadas](#boas-práticas-implementadas)
- [Documentação Complementar](#documentação-complementar)
- [Autor](#autor)

---

## Introdução

Este projeto implementa uma **suíte abrangente de testes automatizados** para validar o módulo de Cadastro de Usuários, abrangendo:

- ✅ **Testes de Fluxo Positivo** - Cadastro de usuário comum e administrador
- 📋 **Validação de Regras de Negócio** - Nome e email únicos (RN01/RN02)
- 🔍 **Validação de Campos** - Campos obrigatórios, formatos e limites de caracteres
- 📊 **Relatório HTML Interativo** - Visualização com gráficos via Mochawesome

**Total de Cenários:** 16 testes automatizados (CT01-CT16)  

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** - [Download](https://nodejs.org/pt-br)
- **Npm** - [Documentação](https://www.npmjs.com/)
- **Git** - [Download](https://git-scm.com/)

### Verificar instalação:

```bash
node --version
npm --version
```

---

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/rafael-isidro/frontend-cypress-serverest.git
cd frontend-cypress-serverest
```

### 2. Instalar dependências

```bash
npm install
```

**Dependências instaladas:**
- **cypress** - Framework de testes E2E
- **@faker-js/faker** - Geração de dados dinâmicos
- **mochawesome** - Relatório de testes
- **mochawesome-merge** - Agregador de relatórios
- **mochawesome-report-generator** - Gerador de relatórios HTML

---

## Como Executar

### Executar todos os testes em modo headless

```bash
npm test
```

### Abrir Cypress em modo interativo

```bash
npm run cy:open
```

### Executar testes com interface visível (headed)

```bash
npm run test:headed
```

### Executar testes em navegador específico

```bash
npm run test:chrome   # Chrome
npm run test:firefox  # Firefox
npm run test:edge     # Edge
```

### Gerar e visualizar relatório HTML

```bash
npm run test          # Executa testes e gera relatório
npm run report:open   # Abre o relatório no navegador
```

---

## Estrutura do Projeto

```
├── cypress/
│   ├── e2e/
│   │   └── registerTest.cy.js
│   ├── support/
│   │   ├── pages/
│   │   │   ├── RegisterPage.js
│   │   │   └── HomePage.js
│   │   ├── commands.js
│   │   └── e2e.js
│   ├── data/
│   │   ├── factory/
│   │   │   └── userDataFactory.js
│   │   └── constants/
│   │       └── validationData.js
│   └── reports/
│       └── mochawesome/
│           └── mochawesome.html
├── cypress.config.js
├── package.json
└── .gitignore
```

---

## Padrões de Projeto e Decisões Técnicas

### 1. **Cypress como Framework de Testes**

**Por que Cypress?**

- Excelente suporte a testes E2E e integração  
- Configuração simplificada e rápida implementação  
- Ferramenta nativa de debug com DevTools integrado  
- Visualização em tempo real da execução
- Sintaxe intuitiva baseada em JavaScript

**Alternativa considerada:** Selenium WebDriver

---

### 2. **Page Object Model (POM)**

- **Centralização:** Seletores, interações e validações organizados por página  
- **Separação de responsabilidades:** Lógica de teste separada da interação com UI  
- **Manutenibilidade:** Mudança na UI = alteração em um único lugar  
- **Legibilidade:** Testes mais limpos  
- **Reutilização:** Métodos compartilhados entre múltiplos testes  
- **Escalabilidade:** Fácil adição de novas páginas e funcionalidades

**Implementação:**
```
cypress/support/pages/
  ├── RegisterPage.js
  └── HomePage.js
```

---

### 3. **Factory Pattern para Geração de Dados (userDataFactory.js)**

- Evita dados "chumbados" que causam falhas repetidas (ex: email duplicado)
- Facilita criação de cenários com variações específicas
- Centraliza lógica de geração em um único lugar
- Simplifica manutenção e atualização de dados de teste

**Implementação:**
```
 data/
 └── factory/
     └── userDataFactory.js

```

---

### 4. **Faker.js para Dados Dinâmicos**


- Gera dados de diferentes tipos (nomes, emails, senhas)
- Evita conflitos de dados duplicados entre execuções
- Cada execução usa dados únicos e variados
- Reduz manutenção manual de massa de dados

---

### 5. **Mochawesome para Relatórios HTML**

- Gera relatórios HTML visuais e profissionais
- Inclui gráficos e estatísticas de execução dos testes
- Mostra tempo de execução de cada teste
- Captura screenshots automaticamente em falhas, se configurado
- Fácil compartilhamento com stakeholders 

---

### 6. **Constantes Centralizadas (validationData.js )**

- Facilita manutenção quando mensagens mudam
- Evita duplicação de strings nos testes
- Melhora legibilidade do código

---

## Regras de Negócio

### RN01 - O sistema não deve permitir o cadastro de clientes com apelido já existente na base de dados.

**Validação:** CT03 - Tentar cadastrar usuário com nome já cadastrado

---

### RN02 - E-mail válido e único: O sistema deve validar se o e-mail informado possui formato válido (ex.: usuario@email.com) e não deve permitir cadastro com email já existente na base de dados.

**Validações:**
- CT04 - Tentar cadastrar usuário com email já cadastrado
- CT05 - Tentar cadastrar usuário com email inválido

---

## Cenários de Teste

### **Cenários Positivos (Fluxo Principal)**

| ID | Descrição |
|---|---|
| CT01 | Cadastrar usuário comum com dados válidos |
| CT02 | Cadastrar usuário administrador com dados válidos |

### **Validação de Regras de Negócio**

| ID | Descrição | Regra de Negócio |
|---|---|---|
| CT03 | Tentar cadastrar com nome já existente | RN01 |
| CT04 | Tentar cadastrar com email já existente | RN02 |
| CT05 | Tentar cadastrar com email inválido | RN02 |


### **Validação de Campos**

| ID | Descrição |
|---|---|
| CT06 | Tentar cadastrar com Nome em branco |
| CT07 | Tentar cadastrar com Nome inválido (caracteres especiais) |
| CT08 | Tentar cadastrar com Email em branco |
| CT09 | Tentar cadastrar com Senha em branco |
| CT10 | Tentar cadastrar com Todos os campos em branco |
| CT11 | Validar que Mensagem de erro desaparece ao preencher campo |
| CT12 | Validar que Campo de senha apresenta máscara |
| CT13 | Tentar cadastrar com Senha fraca |

### **Validação de Limites de Caracteres**

| ID | Descrição |
|---|---|
| CT14 | Tentar cadastrar com Nome com menos de 3 caracteres |
| CT15 | Tentar cadastrar com Nome com mais de 120 caracteres |
| CT16 | Tentar cadastrar com Senha com mais de 100 caracteres |

**Total de testes:** 16 cenários automatizados

---

## Geração de Relatórios

### Executar e Visualizar Relatório

Após executar os testes, um relatório HTML é gerado automaticamente:

```bash
npm run test
npm run report:open
```

**Localização:** `cypress/reports/mochawesome/mochawesome.html`

### Conteúdo do Relatório

- ✅ Testes que passaram
- ❌ Testes que falharam
- ⏱️ Tempo de execução de cada teste
- 📊 Gráficos de pizza e estatísticas
- 📸 Screenshots de testes (se habilitado)
- 📝 Stack trace detalhado de erros
---

## Boas Práticas Implementadas

### Independência dos Testes
- Cada teste é independente
- Não utiliza dados de testes anteriores
- Podem ser executados em qualquer ordem

### Massa de Dados Dinâmica
- Utiliza Faker.js para gerar dados
- Emails com timestamp para evitar duplicidade ocasional
- Nomes e senhas variáveis

### Código Limpo e Legível
- Nomes descritivos
- Métodos pequenos e focados
- Documentação clara

### Manutenibilidade
- Seletores centralizados (Page Object)
- Constantes em um arquivo dedicado
- Factory para geração de dados

### Escalabilidade
- Estrutura permite adicionar novos testes facilmente
- Novos métodos na Page Object reutilizáveis
- Factory extensível para novos cenários

---

## Documentação Complementar

Documentação adicional reunindo bugs encontrados durante a automação:

- **[BUGS.md](./BUGS.md)**

---

## Autor

**Rafael Isidro**  
*Analista de Testes de Software*

📅 **Data:** 01 de Março de 2026  
🔗 **GitHub:** [rafael-isidro](https://github.com/rafael-isidro/)
