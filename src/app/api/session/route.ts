import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

// Who is logged in, for client components on otherwise static pages (navbar, mobile menu).
// Returns only display data: never the access token, which stays in its httpOnly cookie.
export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get('access_token')?.value
  let user: { username?: string; role?: string } | null = null

  if (token) {
    try {
      const parsed = JSON.parse(cookieStore.get('user')?.value ?? 'null')
      if (parsed) user = { username: parsed.username, role: parsed.role }
    } catch {
      user = null
    }
  }

  return NextResponse.json(
    { user },
    { headers: { 'Cache-Control': 'private, no-store' } }
  )
}
