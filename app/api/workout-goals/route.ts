import { readJSON, writeJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const DEFAULT_GOALS = [
  { day: "Monday", name: "Chest Day", target: "Pectoral Expansion", completed: false },
  { day: "Tuesday", name: "Back Day", target: "V-Taper Protocol", completed: false },
  { day: "Wednesday", name: "Shoulder Day", target: "Boulder Delt Sync", completed: false },
  { day: "Thursday", name: "Legs Day", target: "Lower System Load", completed: false },
  { day: "Friday", name: "Rest Day", target: "Neural Recovery (Off)", completed: false },
  { day: "Saturday", name: "Arm Day", target: "Biceps & Triceps", completed: false },
  { day: "Sunday", name: "ABS & Wrist", target: "Core & Forearm Protocol", completed: false }
];

async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return await decrypt(token);
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const goalsData = await readJSON("workout_goals.json");
    let userGoals = (goalsData.goals || []).filter((g: any) => g.user_id === session.userId);

    if (userGoals.length === 0) {
      userGoals = DEFAULT_GOALS.map((g, i) => ({ ...g, id: `goal_${session.userId}_${i}`, user_id: session.userId }));
      const allGoals = [...(goalsData.goals || []), ...userGoals];
      await writeJSON("workout_goals.json", { goals: allGoals });
    }

    return NextResponse.json(userGoals);
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { action, goalId, workoutName } = body;

    const goalsData = await readJSON("workout_goals.json");
    const allGoals = goalsData.goals || [];

    if (action === "complete" && goalId) {
      const goal = allGoals.find((g: any) => g.id === goalId && g.user_id === session.userId);
      if (goal) {
        goal.completed = true;
        goal.last_done = new Date().toISOString();
        await writeJSON("workout_goals.json", { goals: allGoals });

        // Add XP log
        const logsData = await readJSON("metabolic_logs.json");
        const logs = logsData.logs || [];
        logs.push({
          id: `log_${Date.now()}`,
          user_id: session.userId,
          created_at: new Date().toISOString(),
          type: 'diet',
          name: `Workout: ${workoutName || 'Session'}`,
          calories: 0
        });
        await writeJSON("metabolic_logs.json", { logs });
      }
      return NextResponse.json(goal);
    }

    if (action === "reset") {
      const updatedGoals = allGoals.map((g: any) => {
        if (g.user_id === session.userId) return { ...g, completed: false };
        return g;
      });
      await writeJSON("workout_goals.json", { goals: updatedGoals });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid Action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

