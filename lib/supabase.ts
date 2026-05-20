import { createBrowserClient } from "@supabase/ssr";

export function createClient(){

    //Esses sao as credencias para linkar o codigo ao banco de dados
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
}