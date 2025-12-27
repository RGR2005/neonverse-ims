export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      enquiries: {
        Row: {
          course: string | null
          created_at: string | null
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          course?: string | null
          created_at?: string | null
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          course?: string | null
          created_at?: string | null
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      form_submissions: {
        Row: {
          created_at: string | null
          data: Json
          form_type: string
          id: string
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          data?: Json
          form_type: string
          id?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data?: Json
          form_type?: string
          id?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      franchise_applications: {
        Row: {
          address: string
          address_proof_url: string | null
          admin_notes: string | null
          city: string
          classroom_capacity: number | null
          classroom_photo_url: string | null
          computer_count: number
          computer_specs: Json | null
          country: string | null
          courses: Json | null
          created_at: string | null
          designation: string | null
          detected_address: string | null
          dob: string | null
          email: string
          facilities: Json | null
          floor_area: number | null
          google_maps_link: string | null
          id: string
          id_proof_url: string | null
          institute_photo_url: string | null
          institution_name: string
          internet_speed: number | null
          internet_type: string | null
          latitude: number | null
          location_accuracy: number | null
          longitude: number | null
          mobile: string
          network_setup: string | null
          operational_since: number | null
          owner_name: string
          owner_photo_url: string | null
          owner_signature_url: string | null
          ownership_type: string | null
          pincode: string
          reviewed_at: string | null
          reviewed_by: string | null
          staff_count: number | null
          state: string
          status: string | null
          taluka: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          address: string
          address_proof_url?: string | null
          admin_notes?: string | null
          city: string
          classroom_capacity?: number | null
          classroom_photo_url?: string | null
          computer_count?: number
          computer_specs?: Json | null
          country?: string | null
          courses?: Json | null
          created_at?: string | null
          designation?: string | null
          detected_address?: string | null
          dob?: string | null
          email: string
          facilities?: Json | null
          floor_area?: number | null
          google_maps_link?: string | null
          id?: string
          id_proof_url?: string | null
          institute_photo_url?: string | null
          institution_name: string
          internet_speed?: number | null
          internet_type?: string | null
          latitude?: number | null
          location_accuracy?: number | null
          longitude?: number | null
          mobile: string
          network_setup?: string | null
          operational_since?: number | null
          owner_name: string
          owner_photo_url?: string | null
          owner_signature_url?: string | null
          ownership_type?: string | null
          pincode: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          staff_count?: number | null
          state: string
          status?: string | null
          taluka?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          address?: string
          address_proof_url?: string | null
          admin_notes?: string | null
          city?: string
          classroom_capacity?: number | null
          classroom_photo_url?: string | null
          computer_count?: number
          computer_specs?: Json | null
          country?: string | null
          courses?: Json | null
          created_at?: string | null
          designation?: string | null
          detected_address?: string | null
          dob?: string | null
          email?: string
          facilities?: Json | null
          floor_area?: number | null
          google_maps_link?: string | null
          id?: string
          id_proof_url?: string | null
          institute_photo_url?: string | null
          institution_name?: string
          internet_speed?: number | null
          internet_type?: string | null
          latitude?: number | null
          location_accuracy?: number | null
          longitude?: number | null
          mobile?: string
          network_setup?: string | null
          operational_since?: number | null
          owner_name?: string
          owner_photo_url?: string | null
          owner_signature_url?: string | null
          ownership_type?: string | null
          pincode?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          staff_count?: number | null
          state?: string
          status?: string | null
          taluka?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string
          id: string
          name: string
          phone: string | null
          provider: Database["public"]["Enums"]["auth_provider"] | null
          updated_at: string | null
          user_type: Database["public"]["Enums"]["user_type"] | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email: string
          id: string
          name: string
          phone?: string | null
          provider?: Database["public"]["Enums"]["auth_provider"] | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"] | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          id?: string
          name?: string
          phone?: string | null
          provider?: Database["public"]["Enums"]["auth_provider"] | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"] | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      auth_provider: "email" | "google"
      user_type: "visitor" | "admin" | "franchise" | "student"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      auth_provider: ["email", "google"],
      user_type: ["visitor", "admin", "franchise", "student"],
    },
  },
} as const
