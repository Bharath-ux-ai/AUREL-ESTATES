import { residences as demoResidences } from "@/data/residences";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { Residence } from "@/types/residence";

/**
 * Backend-ready residence service layer.
 * Reads from Supabase when NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY
 * are configured and a `residences` table returns valid rows; otherwise serves
 * the typed local demonstration portfolio cleanly.
 */
export async function getResidences(): Promise<Residence[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return demoResidences;
  }

  try {
    const { data, error } = await supabase
      .from("residences")
      .select("payload")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return demoResidences;
    }

    const parsed = data
      .map((row) => row.payload as Residence | undefined)
      .filter((item): item is Residence => Boolean(item && item.slug && item.name));

    return parsed.length > 0 ? parsed : demoResidences;
  } catch {
    return demoResidences;
  }
}

export async function getFeaturedResidences(): Promise<Residence[]> {
  const all = await getResidences();
  return all.filter((item) => item.featured);
}

export async function getResidenceBySlug(slug: string): Promise<Residence | undefined> {
  const all = await getResidences();
  return all.find((item) => item.slug === slug);
}
