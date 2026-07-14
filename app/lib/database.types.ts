export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      lessons: {
        Row: {
          id: string
          kind: string
          order_index: number
          title: string
          unit_id: string
        }
        Insert: {
          id?: string
          kind?: string
          order_index: number
          title: string
          unit_id: string
        }
        Update: {
          id?: string
          kind?: string
          order_index?: number
          title?: string
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "view_skill_path_with_progress"
            referencedColumns: ["unit_id"]
          },
        ]
      }
      patterns: {
        Row: {
          description: string | null
          id: string
          name: string
          order_index: number
          slug: string
          track: string
        }
        Insert: {
          description?: string | null
          id?: string
          name: string
          order_index: number
          slug: string
          track: string
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
          order_index?: number
          slug?: string
          track?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          diagram: Json | null
          difficulty: string
          explanation: string
          id: string
          leetcode_ref: string | null
          lesson_id: string
          options: Json | null
          order_index: number
          prompt: string
          solutions: Json | null
          type: string
        }
        Insert: {
          diagram?: Json | null
          difficulty: string
          explanation: string
          id?: string
          leetcode_ref?: string | null
          lesson_id: string
          options?: Json | null
          order_index: number
          prompt: string
          solutions?: Json | null
          type: string
        }
        Update: {
          diagram?: Json | null
          difficulty?: string
          explanation?: string
          id?: string
          leetcode_ref?: string | null
          lesson_id?: string
          options?: Json | null
          order_index?: number
          prompt?: string
          solutions?: Json | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "view_skill_path_with_progress"
            referencedColumns: ["lesson_id"]
          },
        ]
      }
      units: {
        Row: {
          id: string
          name: string
          order_index: number
          pattern_id: string
        }
        Insert: {
          id?: string
          name: string
          order_index: number
          pattern_id: string
        }
        Update: {
          id?: string
          name?: string
          order_index?: number
          pattern_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "units_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "patterns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "units_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "view_skill_path_with_progress"
            referencedColumns: ["pattern_id"]
          },
        ]
      }
      user_progress: {
        Row: {
          accuracy: number | null
          completed_at: string | null
          id: string
          lesson_id: string
          user_id: string
        }
        Insert: {
          accuracy?: number | null
          completed_at?: string | null
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          accuracy?: number | null
          completed_at?: string | null
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "view_skill_path_with_progress"
            referencedColumns: ["lesson_id"]
          },
        ]
      }
      user_question_attempts: {
        Row: {
          attempted_at: string
          correct: boolean
          id: string
          next_review_at: string | null
          question_id: string
          user_id: string
        }
        Insert: {
          attempted_at?: string
          correct: boolean
          id?: string
          next_review_at?: string | null
          question_id: string
          user_id: string
        }
        Update: {
          attempted_at?: string
          correct?: boolean
          id?: string
          next_review_at?: string | null
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_question_attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_stats: {
        Row: {
          current_streak: number
          daily_goal_minutes: number
          last_active_date: string | null
          longest_streak: number
          onboarding_completed: boolean
          total_xp: number
          user_id: string
        }
        Insert: {
          current_streak?: number
          daily_goal_minutes?: number
          last_active_date?: string | null
          longest_streak?: number
          onboarding_completed?: boolean
          total_xp?: number
          user_id: string
        }
        Update: {
          current_streak?: number
          daily_goal_minutes?: number
          last_active_date?: string | null
          longest_streak?: number
          onboarding_completed?: boolean
          total_xp?: number
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      view_skill_path_with_progress: {
        Row: {
          accuracy: number | null
          all_previous_completed: boolean | null
          completed_at: string | null
          global_order: number | null
          is_completed: boolean | null
          lesson_id: string | null
          lesson_kind: string | null
          lesson_order_index: number | null
          lesson_title: string | null
          pattern_description: string | null
          pattern_id: string | null
          pattern_name: string | null
          pattern_order_index: number | null
          pattern_slug: string | null
          pattern_track: string | null
          unit_id: string | null
          unit_name: string | null
          unit_order_index: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

