# Caso de Teste: Criação de Novo Herói com Usuário Administrador

- **Tipo de Teste:** Funcional / Positivo  
- **Prioridade:** Alta  
- **Status:** Em execução  

**Objetivo:** Verificar se um usuário administrador consegue criar um novo herói preenchendo todos os campos obrigatórios corretamente.

---

## Pré-condições

- Usuário administrador já cadastrado no ambiente de desenvolvimento  
- Backend rodando  
- Frontend rodando em http://localhost:3000  
- Pelo menos um poder cadastrado na base de dados  
- Usuário autenticado com perfil `isAdmin = true`  

---

## Dados de Teste

### Usuário

| Campo     | Valor            |
|-----------|------------------|
| email     | admin@test.com   |
| password  | test123          |

### Herói

| Campo  | Valor        |
|--------|-------------|
| name   | Armandinho  |
| price  | 2000        |
| fans   | 60000       |
| saves  | 2356        |
| power  | Strong (id:1) |

---

## Passos

1. Abrir o navegador e acessar http://localhost:3000  
2. Clicar no botão de login  
3. Preencher o campo "email" com `admin@test.com`  
4. Preencher o campo "password" com `test123`  
5. Clicar no botão "Sign In"  
6. Acessar a tela de criação de herói  
7. Preencher o campo "Name" com `Armandinho`  
8. Preencher o campo "Price" com `2000`  
9. Preencher o campo "Fans" com `60000`  
10. Preencher o campo "Saves" com `2356`  
11. Selecionar o poder disponível na lista  
12. Clicar no botão "Submit"  

---

## Resultado Esperado

- O herói é criado com sucesso  
- O sistema redireciona para a página de listagem de heróis  
- O novo herói "Armandinho" aparece na lista  