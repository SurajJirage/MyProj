export interface LatLng {
  lat: number;
  lng: number;
}

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export interface Property {
  id: string;
  ownerName: string;
  ownerContact: string;
  marketValue: number; // in INR
  surveyNumber: string;
  description: string;
  area: LatLng[];
  isForSale: boolean;
  // Store filenames as strings to simulate upload
  saleDeedFile: string;
  taxReceiptFile: string;
  encumbranceCertificateFile: string;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
}
