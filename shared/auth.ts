export type Role = "company" | "member" | "admin";

export interface CompanyDTO { id: string; name: string; email: string; profile?: BrandProfile }
export interface MemberDTO { id: string; companyId: string; name: string; email: string; role: Role }

export interface BrandProfile {
  brandName?: string;
  industry?: string;
  hqLocation?: string;
  keywords: string[];
  products: string[];
  regions: string[];
  languages: string[];
  socialLinks: { website?: string; twitter: string; youtube?: string; reddit: string };
  alertPrefs: { notifyNegativeSpikes?: boolean; reportsFrequency?: "daily" | "weekly" | null };
}

export interface AuthLoginResponse {
  token: string;
  role: Role;
  company?: CompanyDTO;
  member?: MemberDTO;
}

export interface RegisterCompanyResponse {
  token: string;
  role: "company";
  company: CompanyDTO;
}

export interface ProfileGetResponse {
  account: { id: string; name: string; email: string; role: Role };
  profile?: BrandProfile;
  companyProfile?: BrandProfile | null;
}

export interface ProfilePutRequest {
  name?: string;
  email?: string;
  password?: string;
  profile?: Partial<BrandProfile> & {
    keywords?: string[];
    products?: string[];
    regions?: string[];
    languages?: string[];
    socialLinks?: Partial<BrandProfile["socialLinks"]>;
    alertPrefs?: Partial<BrandProfile["alertPrefs"]>;
  };
}

export interface TeamListResponse { items: MemberDTO[] }
export interface TeamCreateResponse { member: MemberDTO; credentials: { email: string; password: string } }
export interface TeamUpdateResponse { member: MemberDTO; tempPassword?: string }
