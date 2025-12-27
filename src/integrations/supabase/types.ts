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
      student_enrollments: {
        Row: {
          actual_end_date: string | null
          batch_name: string | null
          batch_timing: string | null
          certificate_issued_date: string | null
          certificate_no: string | null
          certificate_url: string | null
          course_duration: string
          course_fee: number
          course_name: string
          created_at: string | null
          enrollment_date: string | null
          expected_end_date: string | null
          fee_discount: number | null
          fee_paid: number | null
          final_percentage: number | null
          franchise_id: string | null
          grade: string | null
          id: string
          payment_mode: string | null
          payment_status: string | null
          progress_percentage: number | null
          start_date: string | null
          status: string | null
          student_id: string
          updated_at: string | null
        }
        Insert: {
          actual_end_date?: string | null
          batch_name?: string | null
          batch_timing?: string | null
          certificate_issued_date?: string | null
          certificate_no?: string | null
          certificate_url?: string | null
          course_duration: string
          course_fee: number
          course_name: string
          created_at?: string | null
          enrollment_date?: string | null
          expected_end_date?: string | null
          fee_discount?: number | null
          fee_paid?: number | null
          final_percentage?: number | null
          franchise_id?: string | null
          grade?: string | null
          id?: string
          payment_mode?: string | null
          payment_status?: string | null
          progress_percentage?: number | null
          start_date?: string | null
          status?: string | null
          student_id: string
          updated_at?: string | null
        }
        Update: {
          actual_end_date?: string | null
          batch_name?: string | null
          batch_timing?: string | null
          certificate_issued_date?: string | null
          certificate_no?: string | null
          certificate_url?: string | null
          course_duration?: string
          course_fee?: number
          course_name?: string
          created_at?: string | null
          enrollment_date?: string | null
          expected_end_date?: string | null
          fee_discount?: number | null
          fee_paid?: number | null
          final_percentage?: number | null
          franchise_id?: string | null
          grade?: string | null
          id?: string
          payment_mode?: string | null
          payment_status?: string | null
          progress_percentage?: number | null
          start_date?: string | null
          status?: string | null
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_enrollments_franchise_id_fkey"
            columns: ["franchise_id"]
            isOneToOne: false
            referencedRelation: "franchise_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          aadhar_number: string | null
          aadhar_url: string | null
          address: string
          admission_date: string | null
          alt_mobile: string | null
          blood_group: string | null
          board_university: string | null
          category: string | null
          city: string
          country: string | null
          created_at: string | null
          district: string | null
          dob: string
          email: string
          enrollment_no: string | null
          father_name: string
          first_name: string
          franchise_id: string | null
          gender: string
          highest_qualification: string
          id: string
          id_proof_url: string | null
          last_name: string
          marksheet_url: string | null
          mobile: string
          mother_name: string | null
          nationality: string | null
          pan_number: string | null
          passing_year: number | null
          percentage: number | null
          permanent_address: string | null
          permanent_city: string | null
          permanent_pincode: string | null
          permanent_state: string | null
          photo_url: string | null
          pincode: string
          qualification_details: Json | null
          religion: string | null
          remarks: string | null
          school_college: string | null
          signature_url: string | null
          state: string
          status: string | null
          taluka: string | null
          updated_at: string | null
          user_id: string | null
          whatsapp: string | null
        }
        Insert: {
          aadhar_number?: string | null
          aadhar_url?: string | null
          address: string
          admission_date?: string | null
          alt_mobile?: string | null
          blood_group?: string | null
          board_university?: string | null
          category?: string | null
          city: string
          country?: string | null
          created_at?: string | null
          district?: string | null
          dob: string
          email: string
          enrollment_no?: string | null
          father_name: string
          first_name: string
          franchise_id?: string | null
          gender: string
          highest_qualification: string
          id?: string
          id_proof_url?: string | null
          last_name: string
          marksheet_url?: string | null
          mobile: string
          mother_name?: string | null
          nationality?: string | null
          pan_number?: string | null
          passing_year?: number | null
          percentage?: number | null
          permanent_address?: string | null
          permanent_city?: string | null
          permanent_pincode?: string | null
          permanent_state?: string | null
          photo_url?: string | null
          pincode: string
          qualification_details?: Json | null
          religion?: string | null
          remarks?: string | null
          school_college?: string | null
          signature_url?: string | null
          state: string
          status?: string | null
          taluka?: string | null
          updated_at?: string | null
          user_id?: string | null
          whatsapp?: string | null
        }
        Update: {
          aadhar_number?: string | null
          aadhar_url?: string | null
          address?: string
          admission_date?: string | null
          alt_mobile?: string | null
          blood_group?: string | null
          board_university?: string | null
          category?: string | null
          city?: string
          country?: string | null
          created_at?: string | null
          district?: string | null
          dob?: string
          email?: string
          enrollment_no?: string | null
          father_name?: string
          first_name?: string
          franchise_id?: string | null
          gender?: string
          highest_qualification?: string
          id?: string
          id_proof_url?: string | null
          last_name?: string
          marksheet_url?: string | null
          mobile?: string
          mother_name?: string | null
          nationality?: string | null
          pan_number?: string | null
          passing_year?: number | null
          percentage?: number | null
          permanent_address?: string | null
          permanent_city?: string | null
          permanent_pincode?: string | null
          permanent_state?: string | null
          photo_url?: string | null
          pincode?: string
          qualification_details?: Json | null
          religion?: string | null
          remarks?: string | null
          school_college?: string | null
          signature_url?: string | null
          state?: string
          status?: string | null
          taluka?: string | null
          updated_at?: string | null
          user_id?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "students_franchise_id_fkey"
            columns: ["franchise_id"]
            isOneToOne: false
            referencedRelation: "franchise_applications"
            referencedColumns: ["id"]
          },
        ]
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
