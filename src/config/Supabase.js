import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const Supabase = createClient('https://mgeqjtzmmigepyhtisma.supabase.co', 'sb_publishable_jY3Q3Uxu89tlkD__Bgu-Cw_sEADokf3')
export default Supabase