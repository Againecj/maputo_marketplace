-- Marketplace Maputo MVP: Supabase Schema
-- Este ficheiro deve ser executado no SQL Editor do Supabase.

-- Ativar extensões caso necessário
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabela de Users (Extensão de auth.users do Supabase)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  full_name TEXT,
  phone_number TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'client' CHECK (role IN ('client', 'provider', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar a RLS (Row Level Security)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Utilizadores podem ver o próprio perfil" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Utilizadores podem inserir o próprio perfil" ON public.users 
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Tabela de Providers (Prestadores)
CREATE TABLE public.providers (
  id UUID REFERENCES public.users(id) PRIMARY KEY,
  bio TEXT,
  zone TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT false,
  average_rating NUMERIC(3, 2) DEFAULT 0.0,
  balance_available NUMERIC DEFAULT 0.0,
  balance_pending NUMERIC DEFAULT 0.0,
  avatar_url TEXT
);

ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;

-- Prestadores podem atualizar e ver o seu próprio lado, todos podem ler prestadores
CREATE POLICY "Leitura pública de provedores" ON public.providers
  FOR SELECT USING (true);
  
CREATE POLICY "Prestadores podem inserir o próprio perfil" ON public.providers
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 3. Tabela de Services (Serviços / Categorias de Preço)
CREATE TABLE public.services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  provider_id UUID REFERENCES public.providers(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  base_price_mzn NUMERIC NOT NULL,
  category TEXT NOT NULL
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Serviços publicamente visíveis" ON public.services FOR SELECT USING (true);
CREATE POLICY "Provedores podem inserir serviços" ON public.services FOR INSERT WITH CHECK (auth.uid() = provider_id);

-- 4. Tabela de Orders (Pedidos)
CREATE TABLE public.orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  client_id UUID REFERENCES public.users(id) NOT NULL,
  provider_id UUID REFERENCES public.providers(id) NOT NULL,
  service_id UUID REFERENCES public.services(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted_paid', 'in_progress', 'completed', 'disputed', 'cancelled')),
  total_price_mzn NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Utilizadores lêem os seus próprios pedidos" ON public.orders FOR SELECT USING (auth.uid() = client_id OR auth.uid() = provider_id);

-- 5. Tabela de Transactions (Pagamentos Mobile Money)
CREATE TABLE public.transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) NOT NULL,
  amount NUMERIC NOT NULL,
  commission_rate NUMERIC DEFAULT 0.10,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid_escrow', 'liberated', 'refunded')),
  payment_method TEXT DEFAULT 'mpesa',
  mobile_transaction_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- 6. Tabela de Reviews (Avaliações pós-serviço)
CREATE TABLE public.reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) NOT NULL UNIQUE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
-- Todos podem ler reviews para fazer a média, mas só o cliente pode inserir
CREATE POLICY "Leitura pública de avaliações" ON public.reviews FOR SELECT USING (true);


-- Inserir alguns dados de MOCK para podermos ver no PWA imediatamente
INSERT INTO auth.users (id, email) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'fakecarlos@test.com'),
  ('22222222-2222-2222-2222-222222222222', 'fakejoao@test.com');

INSERT INTO public.users (id, full_name, phone_number, role) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Carlos Matsinhe', '+258840000001', 'provider'),
  ('22222222-2222-2222-2222-222222222222', 'João Eletricista', '+258840000002', 'provider');

INSERT INTO public.providers (id, bio, zone, is_verified, average_rating, avatar_url) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Canalizador expert na Polana', 'Polana Cimento', true, 4.8, 'https://i.pravatar.cc/150?u=carlos'),
  ('22222222-2222-2222-2222-222222222222', 'Eletricidade predial, 10 anos exp.', 'Alto Maé', true, 4.5, 'https://i.pravatar.cc/150?u=joao');
  
INSERT INTO public.services (provider_id, title, description, base_price_mzn, category) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Arranjo de Canos/Fugas', '', 500, 'Canalizador'),
  ('22222222-2222-2222-2222-222222222222', 'Inspeção de Quadro Elétrico', '', 800, 'Eletricista');
