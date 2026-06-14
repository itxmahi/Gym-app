"use server";

import { readJSON, writeJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function analyzePhotoAction(base64Image: string) {
  const cookieStore = await cookies();
  const session = await decrypt(cookieStore.get("session")?.value);
  if (!session?.userId) throw new Error("Unauthorized");

  // Simulation Logic
  const bodyFat = Number((Math.random() * (25 - 10) + 10).toFixed(1));
  const score = Math.floor(Math.random() * (95 - 60) + 60);
  
  const weaknesses = [
    "Lower Chest", "Upper Back", "Hamstrings", "Glutes", 
    "Rear Delts", "Obliques", "Calves", "Core Alpha"
  ].sort(() => 0.5 - Math.random()).slice(0, 3);

  const postures = [
    "Forward Head Posture", "Anterior Pelvic Tilt", 
    "Mild Kyphosis", "Slight Scoliosis", "Rounded Shoulders"
  ];
  const posture = postures[Math.floor(Math.random() * postures.length)];

  const rating = bodyFat < 15 ? "Athletic" : bodyFat < 20 ? "Fit" : bodyFat < 25 ? "Average" : "Bulk";

  const recommendations = [
    "Increase glute activation and vertical pull intensity.",
    "Prioritize core stability and pectoral stretching.",
    "Higher volume on posterior chain muscles recommended.",
    "System needs metabolic shock training to reduce fat %.",
    "Optimal posture reached. Continue hypertrophy maintenance."
  ];

  const scan = {
    id: `scan_${Date.now()}`,
    userId: session.userId,
    image: base64Image,
    bodyFat,
    rating,
    muscleWeakness: weaknesses,
    posture,
    recommendation: recommendations[Math.floor(Math.random() * recommendations.length)],
    score,
    createdAt: new Date().toISOString()
  };

  const data = await readJSON("body_scans.json");
  const scans = data.scans || [];
  scans.push(scan);
  
  await writeJSON("body_scans.json", { scans });
  
  revalidatePath("/body-scan/history");
  return scan;
}

export async function getUserScansAction() {
  const cookieStore = await cookies();
  const session = await decrypt(cookieStore.get("session")?.value);
  if (!session?.userId) return [];

  const data = await readJSON("body_scans.json");
  return (data.scans || []).filter((s: any) => s.userId === session.userId);
}

export async function getScanByIdAction(id: string) {
  const data = await readJSON("body_scans.json");
  return (data.scans || []).find((s: any) => s.id === id);
}
