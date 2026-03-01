# Cadastro de Usuários - Testes Web (FrontEnd)

Suíte de testes automatizados para validação da funcionalidade de **Cadastro de Usuários** do sistema [ServeRest](https://serverest.dev/), desenvolvida com foco em qualidade, manutenibilidade e boas práticas de automação de testes.

---

## Introdução

Este projeto implementa uma **suíte abrangente de testes automatizados** para validar o módulo de Cadastro de Usuários, abrangendo:

**- Testes de Fluxo Positivo** (cadastro de perfil comum e de admin)  
**- Validação de Regras de Negócio** (apelido/email únicos)  
**- Validação de Campos** (obrigatórios, formatos, limites de caracteres)  
**- Relatório HTML interativo** (Mochawesome)  

---

## Pré-requisitos

- **Node.js** - [https://nodejs.org/pt-br]
- **npm** - [https://www.npmjs.com/]
- **Git** - [https://git-scm.com/]

### Verificar instalação:

```bash
node --version   # v20.16.0
npm --version    # 10.8.1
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

Serão instalados:
- **cypress** - Framework de testes E2E
- **@faker-js/faker** - Geração de dados dinâmicos
- **mochawesome** - Reporter HTML para testes

---

## Como Executar

### Executar todos os testes (headless mode)

```bash
npm test
```

### Abrir Cypress Interactive Mode

```bash
npm run cy:open
```

### Abrir Relatório de Testes - Mochawesome

```bash
npm run report:open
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
│   ├── reports/
│   │   └── mochawesome/
│   │       └── mochawesome.html
│   └── screenshots/falhas
├── cypress.config.js
├── package.json
└── .gitignore

```

---

## Padrões de Projeto e Decisões Técnicas

### 1. **Cypress como Framework de Testes**

- Excelente suporte a testes E2E e integração
- Configuração simplificada e rápida implementação
- Possui ferramenta nativa de debug e análise de falhas
- Grande comunidade e documentação
- Sintaxe intuitiva e fácil manutenção

**Alternativa considerada:** Selenium

---

### 2. **Page Object Model (POM)**

- Centralização de Seletores, Interações e Validações por páginas
- Separação entre lógica de teste e interações na interface
- Facilidade de Manutenção (mudança de UI = mudança em um lugar)
- Maior legibilidade dos testes
- Escalabilidade e Reutilização de métodos

**Implementação:**
```
cypress/support/pages/
  ├── RegisterPage.js
  └── HomePage.js
```

---

### 3. **Factory Pattern para Geração de Dados**

- Evita dados "chumbados" que causam falhas repetidas
- Facilita criação de cenários com dados específicos
- Centraliza lógica de geração em um único lugar

**Implementação:**
```
 data/
 └── factory/
     └── userDataFactory.js

```

---

### 4. **Faker.js para Dados Dinâmicos**

- Gera dados de diferentes tipos (nomes, emails, senhas)
- Evita conflitos de dados duplicados
- Cada execução usa dados únicos

---

### 5. **Mochawesome para Relatórios HTML**

- Gera relatórios HTML mais legíveis
- Inclui gráficos e estatísticas de tempo de execução
- Fácil compartilhamento com stakeholders

**Acesso ao Relatório:**
```bash
npm run test
npm run report:open
```

---

### 6. **Constantes Centralizadas**

- Facilita manutenção de mensagens de erro
- Evita duplicação de mensagens nos testes

**Arquivo:**
```
cypress/data/constants/validationData.js
```


---
## Regras de Negócio

### - RN01- Apelido único: 
O sistema não deve permitir o cadastro de clientes com apelido já existente na base de dados.
### - RN02- E-mail válido e único: 
O sistema deve validar se o e-mail informado possui formato válido (ex.: usuario@email.com) e não deve permitir cadastro com email já existente na base de dados.

---

## Cenários de Teste

### **Cenários Positivos (Caminho Feliz)**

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

---

## Geração de Relatórios

### Visualizar Relatório

Após executar os testes, um relatório HTML é gerado automaticamente:

```bash
npm run test
```

Para visualizar relatório, basta abrir manualmente em 'cypress/reports/mochawesome/mochawesome.html' ou executar:
```bash
npm run report:open
```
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

## Licença

Projeto é apenas para fins educacionais e de demonstração técnica.

---

## Autor

**Rafael Isidro** - Analista de Testes de Software

**Data:** 01 de Março de 2026

---