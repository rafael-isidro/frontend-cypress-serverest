# Relatório de Bugs

Registro de bugs encontrados durante a automação dos testes do módulo de ***Cadastro de Usuários - ServeRest***.

---

## 📋 Sumário

- [Bugs Reportados](#bugs-reportados)
- [Resumo de Bugs](#resumo-de-bugs)
- [Analise por Severidade](#analise-por-severidade)

---

## Bugs Reportados

### BUG-001: Não há validação de senha fraca no Cadastro

**Severidade:** 🔴 CRÍTICA  
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  
**Testes Afetados:** CT13  

#### Descrição
A validação de senha fraca (menos de 8 caracteres) não está implementada no formulário de cadastro. O sistema permite o cadastro mesmo com senhas fracas, comprometendo a segurança.

#### Passos para Reproduzir
1. Acessar a página de cadastro
2. Preencher todos os campos incluindo uma senha com menos de 8 caracteres (ex: "abc123")
3. Clicar no botão "Cadastrar"
4. Verificar resultado

#### Comportamento Esperado
Sistema deve exibir mensagem de erro: "Senha deve ter no mínimo 8 caracteres e incluir letra maiúscula, minúscula, número e símbolo." e rejeitar o cadastro.

#### Comportamento Atual
Sistema permite o cadastro sem validar os critérios para uma senha minimamente segura.

---

### BUG-002: Nome Inválido Não Exibe Mensagem de Erro

**Severidade:** 🟠 MÉDIA  
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  
**Testes Afetados:** CT03, CT07  

#### Descrição
Quando se tenta cadastrar com nome já existente ou nome inválido (símbolos), o sistema aceita o cadastro ao invés de exibir mensagem de erro.

#### Passos para Reproduzir

**Caso 1 - Nome Duplicado (CT03):**
1. Cadastrar usuário com nome [nome_valido]
2. Acessar cadastro novamente
3. Tentar cadastrar novo usuário com mesmo nome [nome_valido]
4. Verificar mensagem de erro

**Caso 2 - Nome com Símbolos (CT07):**
1. Acessar cadastro
2. Preencher campo "Nome" com ",!{=+"
3. Preencher outros campos normalmente
4. Clicar em "Cadastrar"
5. Verificar mensagem de erro

#### Comportamento Esperado
Sistema deve exibir mensagem: "Nome deve ser um nome válido" e rejeitar o cadastro.

#### Comportamento Atual
Sistema aceita o cadastro (POST 201) mesmo com nomes duplicados ou inválidos. Elemento de erro não é renderizado.

---

### BUG-003: Mensagem de Erro de Senha com nome do campo em inglês e retornando mais de uma mensagem para o mesmo fluxo

**Severidade:** 🟠 MÉDIA  
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  
**Testes Afetados:** CT09, CT10, CT11  

#### Descrição
Quando o campo de senha é deixado em branco, o sistema exibe mensagem em inglês divergindo do padrão da aplicação, em português.

#### Passos para Reproduzir
1. Acessar página de cadastro
2. Preencher "Nome" e "Email"
3. Deixar campo "Senha" em branco
4. Clicar em "Cadastrar"
5. Observar mensagem de erro exibida

#### Comportamento Esperado
Padronizar mensagem em português: "Senha é obrigatória".

#### Comportamento Atual
Mensagens exibidas em inglês: "Password não pode ficar em branco" ou "Password é obrigatório".

---

### BUG-004: Mensagem de Erro Não Some Após Preencher o Campo Nome

**Severidade:** 🟡 BAIXA
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  
**Testes Afetados:** CT11  

#### Descrição
Quando uma mensagem de erro é exibida para o nome vazio e o usuário preenche o campo, a mensagem de erro não desaparece automaticamente, permanecendo visível na tela.

#### Passos para Reproduzir
1. Acessar página de cadastro
2. Deixar campo Nome Vazio
2. Preencher demais campos e clicar em "Cadastrar"
3. Aguardar exibição das mensagen de erro
4. Preencher o campo vazios
5. Observar se a mensagem de erro desaparece

#### Comportamento Esperado
Assim que o usuário começa a preencher o campo vazio, a mensagem de erro referente àquele campo deve desaparecer automaticamente.

#### Comportamento Atual
A mensagem de erro permanece visível na tela mesmo após o campo ser preenchido, causando confusão visual ao usuário.

---

### BUG-005: Falta de Limite de Caracteres no campo Nome

**Severidade:** 🟡 BAIXA
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  

#### Descrição
O campo "Nome" não possui limites de caracteres (mínimo ou máximo), permitindo entrada excessiva de dados.

#### Passos para Reproduzir
1. Acessar página de cadastro
2. Preencher campo "Nome" com 500+ caracteres
4. Clicar em "Cadastrar"
5. Observar se há correção ou limite

#### Comportamento Esperado
Campo deve ter limite mínimo e máximo:
- **Nome:** mínimo 3, máximo 120 caracteres

#### Comportamento Atual
Sistema aceita qualquer quantidade de caracteres, podendo causar problemas de armazenamento ou exibição.

---

### BUG-006: Falta de Limite de Caracteres no campo Senha

**Severidade:** 🟡 BAIXA
**Status:** ABERTO  
**Data de Abertura:** 28/02/2026  

#### Descrição
Os campo "Senha" não possui limites de caracteres (mínimo ou máximo), permitindo entrada excessiva de dados.

#### Passos para Reproduzir
1. Acessar página de cadastro
2. Preencher campo "Senha" com 500+ caracteres
4. Clicar em "Cadastrar"
5. Observar se há correção ou limite

#### Comportamento Esperado
Campo deve ter limite mínimo e máximo:
- **Senha:** mínimo 8, máximo 100 caracteres

#### Comportamento Atual
Sistema aceita qualquer quantidade de caracteres, podendo causar problemas de armazenamento ou exibição.

---

### MLH-001: Botão Cadastrar Deveria Ser Desabilitado até Campos Serem Preenchidos

**Severidade:** 🟡 BAIXA  
**Status:** ABERTO (MELHORIA)
**Data de Abertura:** 01/03/2026  

#### Descrição
O botão "Cadastrar" não possui verificação de campos obrigatórios preenchidos, permanecendo habilitado.

#### Passos para Reproduzir
1. Acessar página de cadastro
3. Deixar campos vazios e tentar clicar no botão "Cadastrar"
4. Verificar comportamento

#### Comportamento Esperado
Botão deverá estar desabilitado (opacity reduzida, cursor not-allowed) enquanto campos estiverem vazios. Deve ser habilitado apenas quando todos os 3 campos estiverem preenchidos.

#### Comportamento Atual
Botão está sempre habilitado, permitindo cliques com campos vazios.

---

## Resumo de Bugs

| ID | Título | Severidade | Status | Testes Afetados |
|---|---|---|---|---|
| BUG-001 | Validação de Senha Fraca não implementada | 🔴 CRÍTICA | ABERTO | CT13 |
| BUG-002 | Nome inválido não exibe mensagem de erro | 🟠 MÉDIA | ABERTO | CT03, CT07 |
| BUG-003 | Mensagem de erro de senha em inglês | 🟠 MÉDIA | ABERTO | CT09, CT10 |
| BUG-004 | Mensagem de erro não some após preencher o campo | 🟡 BAIXA | ABERTO | CT11 |
| BUG-005 | Falta de limite de caracteres em Nome | 🟡 BAIXA | ABERTO | CT14, CT15 |
| BUG-006 | Falta de limite de caracteres em Senha | 🟡 BAIXA | ABERTO | CT16 |
| MLH-001 | Botão não é desabilitado sem preenchimento | 🟡 BAIXA | ABERTO (MELHORIA) | - |

---

## Analise por Severidade

### 🔴 CRÍTICA (1)
- **BUG-001** - Validação de Senha Fraca não implementada (CT13)
  - Impacto direto na segurança da aplicação
  - Afeta a qualidade dos dados cadastrados

### 🟠 MÉDIA (2)
- **BUG-002** - Nome inválido não exibe mensagem de erro (CT03, CT07)
  - Impede validação de dados simples
  - Compromete a integridade da base de dados
  
- **BUG-003** - Mensagem de erro de senha em inglês (CT09, CT10)
  - Inconsistência de idioma
  - Prejudica a experiência do usuário

### 🟡 BAIXA (4)
- **BUG-004** - Mensagem de erro não some após preencher o campo (CT11)
  - Problema de UX minusculamente
  - Não impede o uso da aplicação
  
- **BUG-005** - Falta de limite de caracteres em Nome (CT14, CT15)
  - Risco de dados muito longos
  - Validação incompleta
  
- **BUG-006** - Falta de limite de caracteres em Senha (CT16)
  - Risco de dados muito longos
  - Validação incompleta
  
- **MLH-001** - Botão não é desabilitado sem preenchimento
  - Melhoria de UX
  - Sugestão para melhorar a experiência do usuário
