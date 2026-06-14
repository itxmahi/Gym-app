import { jwtVerify } from 'jose'

const SECRET_KEY = process.env.SESSION_SECRET || 'aesthetiq-secret-key-change-in-prod'

function getSecretKey() {
  return new TextEncoder().encode(SECRET_KEY)
}

export async function decrypt(token: string | undefined | null): Promise<any> {
  if (!token) return null

  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ['HS256'],
    })
    return payload
  } catch {
    return null
  }
}

export async function encrypt(payload: any): Promise<string> {
  const { SignJWT } = await import('jose')
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(getSecretKey())
}
