export type Pet = {
  id: number;
  created_at: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Hamster' | 'Guinea Pig' | 'Fish' | 'Turtle' | 'Ferret' | 'Parrot';
  breed: string;
  age: number;
  gender: 'Male' | 'Female';
  size: 'Small' | 'Medium' | 'Large';
  location: string;
  description: string;
  personality_tags: string[];
  health_status: string[];
  compatibility: {
    kids: boolean;
    other_pets: boolean;
    needs_yard: boolean;
  };
  photos: string[];
  status: 'pending_approval' | 'available' | 'pending_adoption' | 'adopted' | 'declined';
  submitted_by_email: string;
  contact_phone?: string | null;
  contact_facebook?: string | null;
  contact_instagram?: string | null;
};

export type SuccessStory = {
  id: number;
  pet_name: string;
  adopter_name: string;
  story: string;
  image: string;
};

export type AdoptionRequest = {
  id: number;
  created_at: string;
  pet_id: number;
  applicant_name: string;
  applicant_email: string;
  applicant_phone?: string;
  applicant_message: string;
  status: 'pending' | 'reviewed' | 'approved' | 'declined';
  pets: {
    name: string;
  } | null;
};