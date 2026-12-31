export interface UserProfile {
  id?: string;
  fullName: string;
  age: string;
  gender: string;
  phoneNumber: string;
  email: string;
  designation: string;
  partyPosition: string;
  tierLevel: 'NATIONAL' | 'STATE' | 'DISTRICT' | 'MANDAL';
  state: string;
  district: string;
  mandal: string;
  address: string;
  photoUri?: string | null;
}
