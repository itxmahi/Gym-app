"use server";

import { readJSON, writeJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

async function getSession() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('session')?.value;
  if (!sessionToken) return null;
  return await decrypt(sessionToken);
}

// --- COACH ACTIONS ---

export async function getCoaches() {
  const data = await readJSON('users.json');
  return (data.users || []).filter((u: any) => u.role === 'coach');
}

export async function getCoachByUserId(userId: string) {
  const data = await readJSON('users.json');
  return (data.users || []).find((u: any) => u.id === userId && u.role === 'coach');
}

// --- PLAN ACTIONS ---

export async function getPlans() {
  const data = await readJSON('users.json');
  const plans = data.plans || [];
  const coaches = data.users || [];

  return plans.map((p: any) => {
    const coach = coaches.find((c: any) => c.id === p.coach_id);
    return {
      ...p,
      coachName: coach?.name || 'Unknown Architect',
      price: p.price_pkr,
      image: p.cover_image,
      level: p.difficulty,
      duration: `${p.duration_weeks} Weeks`
    };
  });
}

export async function createPlan(formData: FormData) {
  const session = await getSession();
  if (!session?.userId) throw new Error("Unauthorized");

  const data = await readJSON('users.json');
  const plans = data.plans || [];

  const price = Number(formData.get("price"));
  const newPlan = {
    id: `plan_${Date.now()}`,
    coach_id: session.userId,
    title: formData.get("title") as string,
    price_pkr: price,
    price_usd: price / 280,
    cover_image: (formData.get("image") as string) || "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000",
    difficulty: formData.get("level") as string,
    duration_weeks: Number(formData.get("duration") || 12),
    description: formData.get("description") as string,
    status: 'active'
  };

  plans.push(newPlan);
  await writeJSON('users.json', { ...data, plans });
  
  revalidatePath("/marketplace");
  revalidatePath("/coach/dashboard");
  return newPlan;
}

export async function deletePlan(planId: string) {
  const session = await getSession();
  if (!session?.userId) throw new Error("Unauthorized");

  const data = await readJSON('users.json');
  const plans = data.plans || [];

  const updatedPlans = plans.filter((p: any) => p.id !== planId || p.coach_id !== session.userId);
  await writeJSON('users.json', { ...data, plans: updatedPlans });

  revalidatePath("/marketplace");
  revalidatePath("/coach/dashboard");
}

// --- ORDER ACTIONS ---

export async function getUserOrders() {
  const session = await getSession();
  if (!session?.userId) return [];

  const data = await readJSON('users.json');
  const purchases = data.purchases || [];

  return purchases.filter((o: any) => o.user_id === session.userId);
}

export async function getCoachOrders(coachId: string) {
  const data = await readJSON('users.json');
  const purchases = data.purchases || [];

  return purchases.filter((o: any) => o.coach_id === coachId).map((o: any) => ({
     ...o,
     amount: o.amount_pkr,
     commission: (o.amount_pkr || 0) * 0.2,
     coachEarning: (o.amount_pkr || 0) * 0.8
  }));
}

export async function getProtocols() {
  const data = await readJSON('users.json');
  return data.protocols || [];
}

export async function getDiets() {
  const data = await readJSON('users.json');
  return (data.protocols || []).filter((p: any) => p.muscle_group === 'Nutrition');
}

export async function getShakes() {
  const data = await readJSON('users.json');
  return (data.protocols || []).filter((p: any) => p.muscle_group === 'Shake');
}

export async function unlockProtocol(id: string) {
  const session = await getSession();
  if (session?.role !== 'admin') throw new Error("Access Denied");

  const data = await readJSON('users.json');
  const protocols = data.protocols || [];
  
  const protocol = protocols.find((p: any) => p.id === id);
  if (protocol) {
    protocol.intensity = 'High';
    await writeJSON('users.json', { ...data, protocols });
  }
}

