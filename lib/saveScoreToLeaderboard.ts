import { supabase } from "./supabaseClient";

export async function saveScoreToLeaderboard(entry: {
  username: string;
  country: string;
  score: number;
  wpm: number;
  accuracy: number;
}): Promise<void> {
  try {
    const { data: existing, error: fetchError } = await supabase
      .from("leaderboard")
      .select("score")
      .eq("username", entry.username)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      // PGRST116 = no rows found — that's fine, everything else is unexpected
      console.error("[leaderboard] fetch error:", fetchError);
      return;
    }

    if (!existing) {
      const { error: insertError } = await supabase
        .from("leaderboard")
        .insert({
          username: entry.username,
          country: entry.country,
          score: entry.score,
          wpm: entry.wpm,
          accuracy: entry.accuracy,
        });
      if (insertError) console.error("[leaderboard] insert error:", insertError);
      return;
    }

    if (entry.score > existing.score) {
      const { error: updateError } = await supabase
        .from("leaderboard")
        .update({
          country: entry.country,
          score: entry.score,
          wpm: entry.wpm,
          accuracy: entry.accuracy,
          created_at: new Date().toISOString(),
        })
        .eq("username", entry.username);
      if (updateError) console.error("[leaderboard] update error:", updateError);
    }
  } catch (err) {
    console.error("[leaderboard] unexpected error:", err);
  }
}
