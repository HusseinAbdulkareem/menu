import { supabase } from "@/client/lib/supabase";

export async function uploadProductImage(file: File, productId: string) {
  const extension = file.name.split(".").pop() || "png";
  const path = `${productId}/${Date.now()}.${extension}`;
  const { error } = await supabase.storage.from("product-images").upload(path, file, {
    cacheControl: "3600",
    upsert: true,
  });
  if (error) throw error;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}
