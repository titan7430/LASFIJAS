import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://snitqrskvswbtdihbfsr.supabase.co';
const supabaseKey = 'sb_publishable_F6FcD5lkORuVQbAZzrBkfA_A_qHos-W';

export const supabase = createClient(supabaseUrl, supabaseKey);