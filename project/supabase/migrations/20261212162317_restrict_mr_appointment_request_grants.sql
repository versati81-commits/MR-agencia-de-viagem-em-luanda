/*
# Restringir permissões dos pedidos de agendamento da MR

1. Objetivo
- Aplicar o princípio de menor privilégio à tabela pública de pedidos de agendamento.
- O website apenas precisa de criar novos pedidos através do formulário.

2. Alterações de segurança
- Revogar SELECT, UPDATE e DELETE de `anon` e `authenticated` na tabela `appointment_requests`.
- Manter apenas INSERT para os dois papéis, conforme o fluxo sem contas de utilizador.
- As políticas RLS existentes continuam a bloquear leituras, alterações e eliminações públicas.

3. Impacto funcional
- O formulário continua a poder enviar pedidos.
- Os dados enviados não ficam acessíveis através do cliente público do website.
*/

REVOKE SELECT, UPDATE, DELETE ON public.appointment_requests FROM anon, authenticated;
GRANT INSERT ON public.appointment_requests TO anon, authenticated;
