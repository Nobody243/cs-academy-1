import { supabase } from '@/lib/supabase/client'
import type {  ProfileInsert, ProfileUpdate } from '@/types/database'

export class ProfilesService {
  // Get user profile
  static async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    return { data, error }
  }

  // Create or update profile
  static async upsertProfile(profile: ProfileInsert) {
    const { data, error } = await supabase
      .from('profiles')
      .upsert(profile)
      .select()
      .single()
    
    return { data, error }
  }

  // Update profile
  static async updateProfile(userId: string, updates: ProfileUpdate) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    return { data, error }
  }

  // Delete profile
  static async deleteProfile(userId: string) {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', userId)
    
    return { error }
  }
}
