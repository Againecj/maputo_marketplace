import { createClient } from '@supabase/supabase-js';

// Usamos placeholders válidos em formato para evitar o crash inicial da app (Uncaught Error: supabaseUrl is required)
// Assim, quando não detecta as variáveis, as rotas de API falham de forma segura 
// e o nosso código no Frontend apanha o Erro e exibe os Mocks M-Pesa.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sua-url-do-supabase.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_anon_key';

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

