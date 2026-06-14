'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { readJSON, writeJSON } from './filedb'
import { encrypt, decrypt } from './auth'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const data = await readJSON('users.json')
    const users = data.users || []

    const user = users.find((u: any) => u.email === email && u.password === password)

    if (!user) {
      return { error: 'INVALID_CREDENTIALS: CHECK_IDENTITY_PROTOCOL' }
    }

    const sessionToken = await encrypt({ 
      userId: user.id, 
      email: user.email, 
      role: user.role,
      name: user.name 
    })

    const cookieStore = await cookies()
    cookieStore.set('session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    })

    revalidatePath('/', 'layout')
    
    // Role-based redirection
    if (user.role === 'coach') {
      redirect('/coach/dashboard')
    } else {
      redirect('/dashboard')
    }
  } catch (error) {
    if (error && (error as any).message === 'NEXT_REDIRECT') throw error
    console.error('Login error:', error)
    return { error: 'SYSTEM_AUTH_FAILURE' }
  }
}


export async function signup(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const name = formData.get('name') as string
  const role = (formData.get('role') as string) || 'user'

  try {
    const data = await readJSON('users.json')
    const users = data.users || []

    if (users.find((u: any) => u.email === email)) {
      return { error: 'USER_EXISTS: IDENTITY_CONFLICT' }
    }

    const newUser = {
      id: `user_${Date.now()}`,
      email,
      password,
      name,
      role,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    await writeJSON('users.json', { users })
  } catch (error) {
    return { error: 'REGISTRATION_SEQUENCE_INTERRUPTED' }
  }

  revalidatePath('/', 'layout')
  redirect('/login?message=Account created successfully')
}


export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function getUserProfile() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session')?.value
  
  if (!sessionToken) return null

  const session = await decrypt(sessionToken)
  if (!session) return null

  const data = await readJSON('users.json')
  const users = data.users || []
  
  const user = users.find((u: any) => u.email === session.email)
  if (!user) return null

  return user
}

