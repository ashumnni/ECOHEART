
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Environment' | 'Education' | 'Health' | 'Emergency';
  goal: number;
  raised: number;
  // Added location property to fix type error in DonationModal
  location: string;
}

export interface ImpactData {
  year: string;
  impact: number;
  goal: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface LedgerEvent {
  id: string;
  timestamp: string;
  region: string;
  action: string;
  status: 'Verified' | 'Pending' | 'Active';
}

export interface Guardian {
  name: string;
  role: string;
  location: string;
  image: string;
  specialty: string;
}