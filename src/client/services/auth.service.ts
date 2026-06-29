import { supabase } from "@/client/lib/supabase";

interface RegisterInput {
  owner: string;
  restaurant: string;
  email: string;
  password: string;
}

export async function registerWithRestaurant(input: RegisterInput) {
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        full_name: input.owner,
      },
    },
  });

  if (error) throw error;
  const user = data.user;
  if (!user) return data;

  await supabase.from("profiles").upsert({
    id: user.id,
    full_name: input.owner,
    email: input.email,
  });

  await supabase.from("restaurants").insert({
    owner_id: user.id,
    name: input.restaurant,
    email: input.email,
  });

  return data;
}

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}
