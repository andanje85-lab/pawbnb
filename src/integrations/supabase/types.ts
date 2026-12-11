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
      audit_logs: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          id: string
          role: string
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          id?: string
          role: string
          target_user_id: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          id?: string
          role?: string
          target_user_id?: string
        }
        Relationships: []
      }
      booking_dogs: {
        Row: {
          booking_id: string
          created_at: string
          dog_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          dog_id: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          dog_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_dogs_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_dogs_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_modifications: {
        Row: {
          booking_id: string
          created_at: string
          host_response: string | null
          id: string
          original_check_in: string
          original_check_out: string
          original_total_price: number
          reason: string | null
          requested_by: string
          requested_check_in: string
          requested_check_out: string
          requested_total_price: number
          resolved_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          host_response?: string | null
          id?: string
          original_check_in: string
          original_check_out: string
          original_total_price: number
          reason?: string | null
          requested_by: string
          requested_check_in: string
          requested_check_out: string
          requested_total_price: number
          resolved_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          host_response?: string | null
          id?: string
          original_check_in?: string
          original_check_out?: string
          original_total_price?: number
          reason?: string | null
          requested_by?: string
          requested_check_in?: string
          requested_check_out?: string
          requested_total_price?: number
          resolved_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_modifications_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          check_in: string
          check_out: string
          created_at: string
          discount_applied: number
          discount_reason: string | null
          expires_at: string | null
          guest_id: string
          id: string
          listing_id: string
          meet_greet_at: string | null
          meet_greet_status: string | null
          message: string | null
          number_of_dogs: number
          refund_amount: number | null
          refund_percentage: number | null
          status: string
          total_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          check_in: string
          check_out: string
          created_at?: string
          discount_applied?: number
          discount_reason?: string | null
          expires_at?: string | null
          guest_id: string
          id?: string
          listing_id: string
          meet_greet_at?: string | null
          meet_greet_status?: string | null
          message?: string | null
          number_of_dogs?: number
          refund_amount?: number | null
          refund_percentage?: number | null
          status?: string
          total_price?: number
          updated_at?: string
        }
        Update: {
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          check_in?: string
          check_out?: string
          created_at?: string
          discount_applied?: number
          discount_reason?: string | null
          expires_at?: string | null
          guest_id?: string
          id?: string
          listing_id?: string
          meet_greet_at?: string | null
          meet_greet_status?: string | null
          message?: string | null
          number_of_dogs?: number
          refund_amount?: number | null
          refund_percentage?: number | null
          status?: string
          total_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      dogs: {
        Row: {
          breed: string | null
          care_notes: string | null
          created_at: string
          date_of_birth: string | null
          feeding_instructions: string | null
          gender: string | null
          id: string
          medical_conditions: string | null
          name: string
          owner_id: string
          photo_url: string | null
          size: string | null
          spayed_neutered: boolean
          temperament: string | null
          updated_at: string
          vaccination_notes: string | null
          vaccination_status: string
          vet_name: string | null
          vet_phone: string | null
        }
        ComputedFields: never
        Insert: {
          breed?: string | null
          care_notes?: string | null
          created_at?: string
          date_of_birth?: string | null
          feeding_instructions?: string | null
          gender?: string | null
          id?: string
          medical_conditions?: string | null
          name: string
          owner_id: string
          photo_url?: string | null
          size?: string | null
          spayed_neutered?: boolean
          temperament?: string | null
          updated_at?: string
          vaccination_notes?: string | null
          vaccination_status?: string
          vet_name?: string | null
          vet_phone?: string | null
        }
        Update: {
          breed?: string | null
          care_notes?: string | null
          created_at?: string
          date_of_birth?: string | null
          feeding_instructions?: string | null
          gender?: string | null
          id?: string
          medical_conditions?: string | null
          name?: string
          owner_id?: string
          photo_url?: string | null
          size?: string | null
          spayed_neutered?: boolean
          temperament?: string | null
          updated_at?: string
          vaccination_notes?: string | null
          vaccination_status?: string
          vet_name?: string | null
          vet_phone?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      function_errors: {
        Row: {
          context: NonNullable<Json>
          created_at: string
          function_name: string
          id: string
          message: string
          stack: string | null
        }
        ComputedFields: never
        Insert: {
          context?: NonNullable<Json>
          created_at?: string
          function_name: string
          id?: string
          message: string
          stack?: string | null
        }
        Update: {
          context?: NonNullable<Json>
          created_at?: string
          function_name?: string
          id?: string
          message?: string
          stack?: string | null
        }
        Relationships: []
      }
      insurance_claims: {
        Row: {
          amount_requested: number | null
          booking_id: string | null
          claim_type: string
          claimant_id: string
          contact_email: string
          contact_phone: string | null
          created_at: string
          description: string
          evidence_urls: Json | null
          id: string
          incident_date: string
          resolution_notes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_requested?: number | null
          booking_id?: string | null
          claim_type: string
          claimant_id: string
          contact_email: string
          contact_phone?: string | null
          created_at?: string
          description: string
          evidence_urls?: Json | null
          id?: string
          incident_date: string
          resolution_notes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount_requested?: number | null
          booking_id?: string | null
          claim_type?: string
          claimant_id?: string
          contact_email?: string
          contact_phone?: string | null
          created_at?: string
          description?: string
          evidence_urls?: Json | null
          id?: string
          incident_date?: string
          resolution_notes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_claims_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_blocked_dates: {
        Row: {
          blocked_date: string
          created_at: string
          external_uid: string | null
          id: string
          listing_id: string
          reason: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          blocked_date: string
          created_at?: string
          external_uid?: string | null
          id?: string
          listing_id: string
          reason?: string | null
          source?: string
        }
        Update: {
          blocked_date?: string
          created_at?: string
          external_uid?: string | null
          id?: string
          listing_id?: string
          reason?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_blocked_dates_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_calendar_sync: {
        Row: {
          created_at: string
          export_token: string
          id: string
          import_url: string | null
          imported_count: number
          last_sync_status: string | null
          last_synced_at: string | null
          listing_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          export_token?: string
          id?: string
          import_url?: string | null
          imported_count?: number
          last_sync_status?: string | null
          last_synced_at?: string | null
          listing_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          export_token?: string
          id?: string
          import_url?: string | null
          imported_count?: number
          last_sync_status?: string | null
          last_synced_at?: string | null
          listing_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_calendar_sync_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: true
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          listing_id: string
          session_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          listing_id: string
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          listing_id?: string
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "listing_events_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_photos: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          sort_order?: number
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_photos_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_seasonal_rates: {
        Row: {
          created_at: string
          end_date: string
          id: string
          listing_id: string
          name: string
          price_per_night: number
          start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          listing_id: string
          name?: string
          price_per_night: number
          start_date: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          listing_id?: string
          name?: string
          price_per_night?: number
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_seasonal_rates_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          address: string | null
          amenities: string[] | null
          booking_type: string
          cancellation_policy: string
          city: string | null
          created_at: string
          currency: string
          description: string | null
          extra_dog_price: number
          host_id: string
          id: string
          is_active: boolean
          latitude: number | null
          long_stay_discount_pct: number
          long_stay_min_nights: number | null
          longitude: number | null
          max_dogs: number
          price_per_night: number
          repeat_guest_discount_pct: number
          rule_max_size: string | null
          rule_min_age_months: number | null
          rule_require_neutered: boolean
          rule_require_vaccinated: boolean
          title: string
          updated_at: string
          weekend_price: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          amenities?: string[] | null
          booking_type?: string
          cancellation_policy?: string
          city?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          extra_dog_price?: number
          host_id: string
          id?: string
          is_active?: boolean
          latitude?: number | null
          long_stay_discount_pct?: number
          long_stay_min_nights?: number | null
          longitude?: number | null
          max_dogs?: number
          price_per_night?: number
          repeat_guest_discount_pct?: number
          rule_max_size?: string | null
          rule_min_age_months?: number | null
          rule_require_neutered?: boolean
          rule_require_vaccinated?: boolean
          title: string
          updated_at?: string
          weekend_price?: number | null
        }
        Update: {
          address?: string | null
          amenities?: string[] | null
          booking_type?: string
          cancellation_policy?: string
          city?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          extra_dog_price?: number
          host_id?: string
          id?: string
          is_active?: boolean
          latitude?: number | null
          long_stay_discount_pct?: number
          long_stay_min_nights?: number | null
          longitude?: number | null
          max_dogs?: number
          price_per_night?: number
          repeat_guest_discount_pct?: number
          rule_max_size?: string | null
          rule_min_age_months?: number | null
          rule_require_neutered?: boolean
          rule_require_vaccinated?: boolean
          title?: string
          updated_at?: string
          weekend_price?: number | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachments: Json | null
          booking_id: string
          content: string
          created_at: string
          id: string
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          booking_id: string
          content: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          attachments?: Json | null
          booking_id?: string
          content?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          reference_id: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          reference_id?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          reference_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      payout_methods: {
        Row: {
          account_holder_name: string
          account_last4: string | null
          bank_name: string | null
          country: string
          created_at: string
          currency: string
          id: string
          is_default: boolean
          method_type: string
          paypal_email: string | null
          routing_number: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_holder_name: string
          account_last4?: string | null
          bank_name?: string | null
          country?: string
          created_at?: string
          currency?: string
          id?: string
          is_default?: boolean
          method_type?: string
          paypal_email?: string | null
          routing_number?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          account_holder_name?: string
          account_last4?: string | null
          bank_name?: string | null
          country?: string
          created_at?: string
          currency?: string
          id?: string
          is_default?: boolean
          method_type?: string
          paypal_email?: string | null
          routing_number?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          city: string | null
          created_at: string
          full_name: string | null
          id: string
          id_verified: boolean
          id_verified_at: string | null
          is_host: boolean
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          id_verified?: boolean
          id_verified_at?: string | null
          is_host?: boolean
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          id_verified?: boolean
          id_verified_at?: string | null
          is_host?: boolean
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pup_updates: {
        Row: {
          author_id: string
          booking_id: string
          content: string
          created_at: string
          id: string
          mood: string | null
          photo_urls: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          author_id: string
          booking_id: string
          content?: string
          created_at?: string
          id?: string
          mood?: string | null
          photo_urls?: NonNullable<Json>
        }
        Update: {
          author_id?: string
          booking_id?: string
          content?: string
          created_at?: string
          id?: string
          mood?: string | null
          photo_urls?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "pup_updates_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          code: string
          completed_at: string | null
          created_at: string
          id: string
          referred_user_id: string
          referrer_id: string
          reward_amount: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          completed_at?: string | null
          created_at?: string
          id?: string
          referred_user_id: string
          referrer_id: string
          reward_amount?: number
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          referred_user_id?: string
          referrer_id?: string
          reward_amount?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          details: string | null
          id: string
          reason: string
          reporter_id: string
          resolution_notes: string | null
          status: string
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reporter_id: string
          resolution_notes?: string | null
          status?: string
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reporter_id?: string
          resolution_notes?: string | null
          status?: string
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          booking_id: string
          comment: string | null
          created_at: string
          id: string
          listing_id: string
          moderated_at: string | null
          moderated_by: string | null
          moderation_notes: string | null
          moderation_status: string
          rating: number
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          comment?: string | null
          created_at?: string
          id?: string
          listing_id: string
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          moderation_status?: string
          rating: number
          reviewer_id: string
        }
        Update: {
          booking_id?: string
          comment?: string | null
          created_at?: string
          id?: string
          listing_id?: string
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          moderation_status?: string
          rating?: number
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_searches: {
        Row: {
          created_at: string
          email_alerts: boolean
          filters: NonNullable<Json>
          id: string
          last_notified_at: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_alerts?: boolean
          filters?: NonNullable<Json>
          id?: string
          last_notified_at?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_alerts?: boolean
          filters?: NonNullable<Json>
          id?: string
          last_notified_at?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verification_requests: {
        Row: {
          created_at: string
          document_type: string
          document_urls: NonNullable<Json>
          id: string
          legal_name: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selfie_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type: string
          document_urls?: NonNullable<Json>
          id?: string
          legal_name: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_type?: string
          document_urls?: NonNullable<Json>
          id?: string
          legal_name?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wishlist_items: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          wishlist_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          wishlist_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          wishlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_items_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlist_items_wishlist_id_fkey"
            columns: ["wishlist_id"]
            isOneToOne: false
            referencedRelation: "wishlists"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          created_at: string
          id: string
          name: string
          note: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          note?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_exact_location: {
        Args: { _listing_id: string }
        Returns: boolean
      }
      expire_stale_bookings: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_host_response_stats: {
        Args: { _host_id: string }
        Returns: {
          avg_response_minutes: number
          response_rate: number
          sample_size: number
        }[]
      }
      get_listing_address: { Args: { _listing_id: string }; Returns: string }
      get_my_role: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      purge_old_function_errors: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "worker"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "worker"],
    },
  },
} as const
