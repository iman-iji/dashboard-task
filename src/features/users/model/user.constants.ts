import type {
  AccountStatus,
  ApprovalStatus,
  IdentityType,
  ProfileKind,
  RegistrationSource,
  UserType,
} from "./user.types";

export const approvalStatusLabels: Record<ApprovalStatus, string> = {
  pending: "در انتظار تأیید",
  approved: "تأییدشده",
  rejected: "ردشده",
};

export const accountStatusLabels: Record<AccountStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  unassigned: "تعیین‌نشده",
};

export const identityTypeLabels: Record<IdentityType, string> = {
  individual: "حقیقی",
  legal: "حقوقی",
};

export const profileKindLabels: Record<ProfileKind, string> = {
  personal: "شخصی",
  organizational: "سازمانی",
};

export const userTypeLabels: Record<UserType, string> = {
  admin: "مدیر",
  supervisor: "سرپرست",
  sso_user: "کاربر یکپارچه",
};

export const registrationSourceLabels: Record<RegistrationSource, string> = {
  system: "سامانه",
  government_portal: "درگاه دولت",
};

export const roleOptions = ["مدیر سامانه", "کارشناس کاربران", "گزارش‌گیر", "ناظر"];
export const groupOptions = ["عملیات", "پشتیبانی", "فناوری", "امور مشتریان"];
export const planOptions = ["پایه", "حرفه‌ای", "سازمانی"];
export const gatewayOptions = ["درگاه آبی", "درگاه سبز", "درگاه سازمانی"];
