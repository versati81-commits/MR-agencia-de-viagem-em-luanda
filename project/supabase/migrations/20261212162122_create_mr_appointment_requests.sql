/*
# Criar pedidos de agendamento da MR

1. Objetivo
- Guardar os pedidos enviados pelo formulário público de agendamento da MR - Agência de Viagem & Turismo.
- O website não terá contas de utilizador nesta primeira versão, por isso cada pedido é uma solicitação independente do visitante.

2. Nova tabela: `appointment_requests`
- `id`: identificador único do pedido.
- `full_name`: nome completo do visitante.
- `email`: endereço de email indicado para resposta.
- `phone`: contacto telefónico ou WhatsApp.
- `preferred_date`: data preferencial para o atendimento, quando indicada.
- `service`: serviço ou assunto escolhido pelo visitante.
- `message`: detalhes adicionais do pedido.
- `created_at`: data e hora de criação automática.

3. Segurança
- Row Level Security fica activo na tabela.
- O público pode apenas criar um novo pedido.
- Leituras, alterações e eliminações ficam bloqueadas para visitantes e utilizadores autenticados, protegendo os dados de contacto enviados.
- O acesso à Data API é concedido apenas para a operação de criação usada pelo formulário.

4. Notas
- Não são criadas contas, perfis ou dados de autenticação.
- O formulário não envia uma leitura de volta após a criação, portanto não precisa de permissão pública de leitura.
*/

CREATE TABLE IF NOT EXISTS public.appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 180),
  phone text NOT NULL CHECK (char_length(trim(phone)) BETWEEN 7 AND 40),
  preferred_date date,
  service text NOT NULL CHECK (char_length(trim(service)) BETWEEN 2 AND 120),
  message text CHECK (message IS NULL OR char_length(message) <= 1200),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.appointment_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Public can create appointment requests" ON public.appointment_requests;
CREATE POLICY "Public can create appointment requests"
ON public.appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Appointment requests are not publicly readable" ON public.appointment_requests;
CREATE POLICY "Appointment requests are not publicly readable"
ON public.appointment_requests FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Appointment requests cannot be changed publicly" ON public.appointment_requests;
CREATE POLICY "Appointment requests cannot be changed publicly"
ON public.appointment_requests FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Appointment requests cannot be removed publicly" ON public.appointment_requests;
CREATE POLICY "Appointment requests cannot be removed publicly"
ON public.appointment_requests FOR DELETE
TO anon, authenticated
USING (false);
