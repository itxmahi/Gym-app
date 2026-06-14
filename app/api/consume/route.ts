import { readJSON, writeJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return await decrypt(token);
}

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "diet";
    const date = searchParams.get("date") || new Date().toISOString().split('T')[0];

    const logsData = await readJSON("metabolic_logs.json");
    const logs = (logsData.logs || []).filter((l: any) => 
      l.user_id === session.userId &&
      l.type === type &&
      new Date(l.created_at).toISOString().split('T')[0] === date
    );

    const totalToday = logs.reduce((sum: number, l: any) => sum + (l.calories || 0), 0);
    return NextResponse.json({ logs: logs || [], totalToday });
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { type, calories, name, protein, carbs, fats } = await req.json();

    const logsData = await readJSON("metabolic_logs.json");
    const logs = logsData.logs || [];

    const newLog = {
      id: `m_log_${Date.now()}`,
      user_id: session.userId,
      created_at: new Date().toISOString(),
      type: type || 'diet',
      name: name || 'Manual Entry',
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fats: Number(fats) || 0
    };

    logs.push(newLog);
    await writeJSON("metabolic_logs.json", { logs });

    return NextResponse.json(newLog);
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}
