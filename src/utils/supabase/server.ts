import { createServerClient } from '@supabase/ssr'
import { CookieSerializeOptions } from 'cookie'
import { cookies } from 'next/headers'



type OptionSetting = {
  name: string
  value: string
  options: Partial<CookieSerializeOptions>
}

export async function createClient() {
  const cookieStore = await cookies()

  // Create a server's supabase client with newly configured cookie,
  // which could be used to maintain user's session
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options: OptionSetting['options'] }[]) {
          try {

            cookiesToSet.forEach(({ name, value, options }: OptionSetting) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}