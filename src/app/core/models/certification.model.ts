export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  logo: string;
  color: string;
  category: string;
}
