'use server'

import { readJSON, writeJSON } from '../filedb'
import { decrypt } from '../auth'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return await decrypt(token);
}

/**
 * Creates a new training protocol (Module 4) or a coach plan (Module 2).
 */
export async function createCoachPlan(formData: FormData) {
  const session = await getSession();
  if (!session?.userId) throw new Error('Unauthorized')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const pricePkr = parseInt(formData.get('price_pkr') as string)
  const durationWeeks = parseInt(formData.get('duration_weeks') as string)
  const difficulty = formData.get('difficulty') as string
  const coverImage = formData.get('cover_image') as string 

  const data = await readJSON('users.json');
  const plans = data.plans || [];

  const newPlan = {
    id: `plan_${Date.now()}`,
    coach_id: session.userId,
    title,
    description,
    price_pkr: pricePkr,
    price_usd: pricePkr / 280,
    duration_weeks: durationWeeks,
    difficulty,
    cover_image: coverImage,
    status: 'active'
  }

  plans.push(newPlan);
  await writeJSON('users.json', { ...data, plans });

  revalidatePath('/coach/dashboard')
  redirect(`/marketplace/plan/${newPlan.id}`)
}

/**
 * Adds an interactive exercise to the Protocol Library (Module 4).
 */
export async function createProtocol(formData: FormData) {
  const session = await getSession();
  if (!session?.userId) throw new Error('Unauthorized')

  const data = await readJSON('users.json');
  const protocols = data.protocols || [];

  const newProtocol = {
    id: `prot_${Date.now()}`,
    coach_id: session.userId,
    title: formData.get('title') as string,
    muscle_group: formData.get('muscle_group') as string,
    intensity: formData.get('intensity') as string,
    video_url: formData.get('video_url') as string,
    sets: formData.get('sets') as string,
    reps: formData.get('reps') as string,
    xp_reward: parseInt(formData.get('xp_reward') as string) || 500,
    equipment: formData.get('equipment') as string
  }

  protocols.push(newProtocol);
  await writeJSON('users.json', { ...data, protocols });

  revalidatePath('/workout/library')
}

