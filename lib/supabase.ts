import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jrgxheckjteefpavbhlm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyZ3hoZWNranRlZWZwYXZiaGxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYwNzUzMjUsImV4cCI6MjA2MTY1MTMyNX0.IgwV1vyiZRZqt8nl9WAcijI0AMSeoGqPf72go-OIwtM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
