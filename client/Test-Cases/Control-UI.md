# Caso de Teste: Controle de Permissão na Interface (Admin)

- **Tipo de Teste:** Funcional / Positivo  
- **Prioridade:** Alta  
- **Status:** Em execução  

**Objetivo:** Verificar se o botão "Create New Hero" é exibido na interface quando um usuário administrador realiza login.

---

## Pré-condições

- Usuário administrador já cadastrado no ambiente de desenvolvimento  
- Backend rodando  
- Frontend rodando em http://localhost:3000  
- Usuário com perfil `isAdmin = true`  

---

## Dados de Teste

| Campo     | Valor            |
|-----------|------------------|
| email     | admin@test.com   |
| password  | test123          |

---

## Passos

1. Abrir o navegador e acessar http://localhost:3000  
2. Clicar no botão de login  
3. Preencher o campo "email" com `admin@test.com`  
4. Preencher o campo "password" com `test123`  
5. Clicar no botão "Sign In"  
6. Verificar se o botão "Create New Hero" está visível na tela  

---

## Resultado Esperado

- O usuário é autenticado com sucesso  
- O botão "Create New Hero" é exibido na interface  
- O usuário administrador possui permissão visual para criar novos heróis 