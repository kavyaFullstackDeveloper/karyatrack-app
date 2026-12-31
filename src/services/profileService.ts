
import { supabase } from './supabaseClient';
import { UserProfile } from '../types/profile';

export async function getProfileByPhone(phoneNumber: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('phone_number', phoneNumber)
    .maybeSingle();

  if (error || !data) return null;

  return {
    id: data.id,
    fullName: data.full_name,
    age: data.age ? String(data.age) : '',
    gender: data.gender ?? '',
    phoneNumber: data.phone_number,
    email: data.email ?? '',
    designation: data.designation ?? '',
    partyPosition: data.party_position ?? '',
    tierLevel: data.tier_level ?? 'MANDAL',
    state: data.state ?? '',
    district: data.district ?? '',
    mandal: data.mandal ?? '',
    address: data.address ?? '',
    photoUri: data.photo_uri ?? null,
  };
}

export async function saveProfile(profile: UserProfile): Promise<UserProfile> {
  const payload = {
    full_name: profile.fullName,
    age: profile.age ? Number(profile.age) : null,
    gender: profile.gender,
    phone_number: profile.phoneNumber,
    email: profile.email,
    designation: profile.designation,
    party_position: profile.partyPosition,
    tier_level: profile.tierLevel,
    state: profile.state,
    district: profile.district,
    mandal: profile.mandal,
    address: profile.address,
    photo_uri: profile.photoUri ?? null,
  };

  const { data, error } = await supabase
    .from('profiles')
    .upsert(payload, { onConflict: 'phone_number' })
    .select()
    .single();

  if (error) throw error;
  return { ...profile, id: data.id };
}
