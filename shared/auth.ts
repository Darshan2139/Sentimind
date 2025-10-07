export type Role = "company" | "member" | "admin";

export interface CompanyDTO { id: string; name: string; email: string }
export interface MemberDTO { id: string; companyId: string; name: string; email: string; role: Role }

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

export interface TeamListResponse { items: MemberDTO[] }
export interface TeamCreateResponse { member: MemberDTO; credentials: { email: string; password: string } }
export interface TeamUpdateResponse { member: MemberDTO; tempPassword?: string }
