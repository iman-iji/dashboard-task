export type ApprovalStatus = "pending" | "approved" | "rejected";
export type AccountStatus = "active" | "inactive" | "unassigned";
export type IdentityType = "individual" | "legal";
export type UserType = "admin" | "supervisor" | "sso_user";
export type RegistrationSource = "system" | "government_portal";
export type ProfileKind = "personal" | "organizational";

export interface User {
  id: string;
  username: string;
  displayName: string;
  profileKind: ProfileKind;
  userType: UserType;
  identityType: IdentityType;
  nationalId: string;
  registrationSource: RegistrationSource;
  email: string;
  mobile: string;
  profileUrl: string;
  credit: number;
  approvalStatus: ApprovalStatus;
  accountStatus: AccountStatus;
  roles: string[];
  groups: string[];
  plans: string[];
  gateway: string | null;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface UserFormValues {
  username: string;
  displayName: string;
  profileKind: ProfileKind;
  userType: UserType;
  identityType: IdentityType;
  nationalId: string;
  registrationSource: RegistrationSource;
  email: string;
  mobile: string;
  profileUrl: string;
  credit: number | string;
  approvalStatus: ApprovalStatus;
  accountStatus: AccountStatus;
}

export type UserInput = Omit<UserFormValues, "credit"> & { credit: number };

export type UserSortField = "displayName" | "createdAt" | "approvalStatus" | "accountStatus";
export type SortDirection = "asc" | "desc";

export interface UserQuery {
  search: string;
  approvalStatus: ApprovalStatus | "all";
  page: number;
  pageSize: number;
  sortBy: UserSortField;
  sortDirection: SortDirection;
}

export interface PaginatedUsers {
  items: User[];
  total: number;
  page: number;
  pageSize: number;
}
