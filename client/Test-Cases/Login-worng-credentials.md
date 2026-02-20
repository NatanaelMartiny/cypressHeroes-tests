# Caso de Teste: Login com usuario válido

- **Tipo de Teste:** Funcional / Negativo
- **Prioridade:** Alta
- **Status:** Aprovado

**Objetivo:** Verificar se o usuário consegue fazer login com credenciais inválidas.

## Pré-condições
- Usuário não cadastrado no ambiente de desenvolvimento
- Aplicação rodando em http://localhost:3000

## Dados de Teste
| Campo     | Valor             |
|-----------|-------------------|
| email     | login@test.com    |
| password  | test123           |

## Passos
1. Abrir o navegador e acessar http://localhost:3000
2. Preencher o campo "email" com `login@test.com`
3. Preencher o campo "password" com `test123`
4. Clicar no botão "Sign In"

## Resultado Esperado
- Usuário recebe mensagem de erro "Invalid email or password"