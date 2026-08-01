import * as yup from "yup";
import { normalizeDigits } from "./user.formatters";
import type { UserFormValues } from "./user.types";

const USERNAME_PATTERN = /^[a-zA-Z0-9._-]{3,32}$/;
const MOBILE_PATTERN = /^09\d{9}$/;
const DIGITS_PATTERN = /^\d+$/;

export const isValidIranianNationalCode = (rawValue: string) => {
  const value = normalizeDigits(rawValue);
  if (!/^\d{10}$/.test(value) || /^(\d)\1{9}$/.test(value)) {
    return false;
  }

  const checkDigit = Number(value[9]);
  let sum = 0;
  for (let index = 0; index < 9; index += 1) {
    sum += Number(value[index]) * (10 - index);
  }
  const remainder = sum % 11;
  return checkDigit === (remainder < 2 ? remainder : 11 - remainder);
};

export const userValidationSchema: yup.ObjectSchema<UserFormValues> = yup.object({
  displayName: yup
    .string()
    .trim()
    .min(3, "نام باید حداقل ۳ نویسه باشد")
    .required("نام و نام خانوادگی الزامی است"),
  username: yup
    .string()
    .trim()
    .matches(USERNAME_PATTERN, "۳ تا ۳۲ نویسه انگلیسی، عدد، نقطه، خط تیره یا زیرخط وارد کنید")
    .required("نام کاربری الزامی است"),
  profileKind: yup
    .mixed<UserFormValues["profileKind"]>()
    .oneOf(["personal", "organizational"])
    .required(),
  userType: yup
    .mixed<UserFormValues["userType"]>()
    .oneOf(["admin", "supervisor", "sso_user"])
    .required(),
  identityType: yup
    .mixed<UserFormValues["identityType"]>()
    .oneOf(["individual", "legal"])
    .required(),
  nationalId: yup
    .string()
    .required("شناسه ملی الزامی است")
    .test("identity-code", "شناسه واردشده معتبر نیست", function validateIdentityCode(value) {
      const normalized = normalizeDigits(value ?? "");
      if (this.parent.identityType === "legal") {
        return normalized.length === 11 && DIGITS_PATTERN.test(normalized);
      }
      return isValidIranianNationalCode(normalized);
    }),
  registrationSource: yup
    .mixed<UserFormValues["registrationSource"]>()
    .oneOf(["system", "government_portal"])
    .required(),
  email: yup.string().trim().email("نشانی ایمیل معتبر نیست").default(""),
  mobile: yup
    .string()
    .required("شماره همراه الزامی است")
    .test("iranian-mobile", "شماره همراه باید با ۰۹ شروع شود و ۱۱ رقم باشد", (value) =>
      MOBILE_PATTERN.test(normalizeDigits(value ?? "")),
    ),
  profileUrl: yup.string().trim().url("لینک باید با http یا https آغاز شود").default(""),
  credit: yup
    .number()
    .transform((value, originalValue) => (originalValue === "" ? 0 : value))
    .typeError("اعتبار باید عدد باشد")
    .min(0, "اعتبار نمی‌تواند منفی باشد")
    .required("اعتبار الزامی است"),
  approvalStatus: yup
    .mixed<UserFormValues["approvalStatus"]>()
    .oneOf(["pending", "approved", "rejected"])
    .required(),
  accountStatus: yup
    .mixed<UserFormValues["accountStatus"]>()
    .oneOf(["active", "inactive", "unassigned"])
    .required(),
});
