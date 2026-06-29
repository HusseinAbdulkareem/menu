export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          email?: string | null;
          updated_at?: string;
        };
        Relationships: []; 
      };
      restaurants: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          description: string | null;
          phone: string | null;
          email: string | null;
          address: string | null;
          website: string | null;
          instagram: string | null;
          facebook: string | null;
          logo: string | null;
          selected_template: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          description?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          website?: string | null;
          instagram?: string | null;
          facebook?: string | null;
          logo?: string | null;
          selected_template?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          website?: string | null;
          instagram?: string | null;
          facebook?: string | null;
          logo?: string | null;
          selected_template?: string;
          updated_at?: string;
        };
        Relationships: []; 
      };
      categories: {
        Row: {
          id: string;
          restaurant_id: string;
          name: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          restaurant_id: string;
          name: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: []; 
      };
      products: {
        Row: {
          id: string;
          restaurant_id: string;
          category_id: string;
          name: string;
          description: string | null;
          price: number;
          image: string | null;
          is_available: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          restaurant_id: string;
          category_id: string;
          name: string;
          description?: string | null;
          price: number;
          image?: string | null;
          is_available?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string;
          name?: string;
          description?: string | null;
          price?: number;
          image?: string | null;
          is_available?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: []; 
      };
      tables: {
        Row: {
          id: string;
          restaurant_id: string;
          number: string;
          slug: string;
          scan_count: number;
          status: "active" | "maintenance" | "inactive";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          restaurant_id: string;
          number: string;
          slug: string;
          scan_count?: number;
          status?: "active" | "maintenance" | "inactive";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          number?: string;
          slug?: string;
          scan_count?: number;
          status?: "active" | "maintenance" | "inactive";
          updated_at?: string;
        };
        Relationships: []; 
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
