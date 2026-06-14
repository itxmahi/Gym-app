import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { image } = await req.json();

    // Simulated AI Matrix Analysis
    const possibleResults = [
      { food: "Protein-Loaded Steak", calories: 450, protein: 52, carbs: 0, fats: 25, ingredients: ["BEEF", "SALT", "BUTTER"] },
      { food: "Chicken & Quinoa", calories: 380, protein: 35, carbs: 42, fats: 8, ingredients: ["CHICKEN", "QUINOA", "LEEK"] },
      { food: "Omega Salmon Matrix", calories: 420, protein: 38, carbs: 5, fats: 28, ingredients: ["SALMON", "LEMON", "DILL"] }
    ];

    const result = possibleResults[Math.floor(Math.random() * possibleResults.length)];

    const response = {
      ...result,
      id: Date.now().toString(),
      mealIdeas: [
        `Sync with ${result.food} for Post-Workout Hypertrophy`,
        "Matrix Recommend: Double Portion for Bulking Protocol",
        "Warning: High Lipid Density Detected"
      ]
    };

    return NextResponse.json(response);
  } catch (err) {
    return NextResponse.json({ error: "Scan Failed" }, { status: 500 });
  }
}
