import CloseOutlined from "@mui/icons-material/CloseOutlined";
import SaveOutlined from "@mui/icons-material/SaveOutlined";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import type { User, UserFormValues, UserInput } from "../../model/user.types";
import { userValidationSchema } from "../../model/user.validation";

const emptyValues: UserFormValues = {
  username: "",
  displayName: "",
  profileKind: "personal",
  userType: "supervisor",
  identityType: "individual",
  nationalId: "",
  registrationSource: "system",
  email: "",
  mobile: "",
  profileUrl: "",
  credit: 0,
  approvalStatus: "pending",
  accountStatus: "active",
};

const valuesFromUser = (user: User): UserFormValues => ({
  username: user.username,
  displayName: user.displayName,
  profileKind: user.profileKind,
  userType: user.userType,
  identityType: user.identityType,
  nationalId: user.nationalId,
  registrationSource: user.registrationSource,
  email: user.email,
  mobile: user.mobile,
  profileUrl: user.profileUrl,
  credit: user.credit,
  approvalStatus: user.approvalStatus,
  accountStatus: user.accountStatus,
});

interface UserFormDialogProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSubmit: (input: UserInput) => Promise<void>;
}

export function UserFormDialog({ open, user, onClose, onSubmit }: UserFormDialogProps) {
  const formik = useFormik<UserFormValues>({
    initialValues: user ? valuesFromUser(user) : emptyValues,
    validationSchema: userValidationSchema,
    enableReinitialize: true,
    validateOnChange: false,
    validateOnBlur: true,
    onSubmit: async (values, helpers) => {
      helpers.setStatus(undefined);
      try {
        await onSubmit({ ...values, credit: Number(values.credit) });
        helpers.resetForm();
      } catch (error) {
        helpers.setStatus(error instanceof Error ? error.message : "ذخیره اطلاعات ناموفق بود.");
      }
    },
  });

  const requestClose = () => {
    if (formik.isSubmitting) {
      return;
    }
    if (formik.dirty && !window.confirm("تغییرات ذخیره‌نشده از بین می‌رود. ادامه می‌دهید؟")) {
      return;
    }
    formik.resetForm();
    onClose();
  };

  const errorFor = (name: keyof UserFormValues) =>
    formik.touched[name] && formik.errors[name] ? String(formik.errors[name]) : "";
  const hasErrors = formik.submitCount > 0 && Object.keys(formik.errors).length > 0;

  return (
    <Dialog fullWidth maxWidth="md" onClose={requestClose} open={open}>
      <form
        noValidate
        onSubmit={formik.handleSubmit}
        style={{ display: "flex", flexDirection: "column", maxHeight: "inherit" }}
      >
        <DialogTitle component="div">
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Box>
              <Typography sx={{ fontWeight: 850 }} variant="h6">
                {user ? "ویرایش اطلاعات کاربر" : "ایجاد کاربر جدید"}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                فیلدهای ستاره‌دار را کامل کنید. اعتبارسنجی هنگام خروج از هر فیلد نمایش داده می‌شود.
              </Typography>
            </Box>
            <IconButton aria-label="بستن فرم" onClick={requestClose}>
              <CloseOutlined />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            {formik.status ? <Alert severity="error">{String(formik.status)}</Alert> : null}
            {hasErrors ? (
              <Alert severity="warning">
                اطلاعات فرم کامل نیست. خطاهای مشخص‌شده در فیلدها را اصلاح کنید.
              </Alert>
            ) : null}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                gap: 2,
              }}
            >
              <TextField
                {...formik.getFieldProps("displayName")}
                error={Boolean(errorFor("displayName"))}
                helperText={errorFor("displayName")}
                label="نام و نام خانوادگی / سازمان *"
              />
              <TextField
                {...formik.getFieldProps("username")}
                error={Boolean(errorFor("username"))}
                helperText={errorFor("username") || "فقط حروف انگلیسی، عدد، نقطه، خط تیره و زیرخط"}
                label="نام کاربری *"
                slotProps={{ htmlInput: { dir: "ltr", autoComplete: "username" } }}
              />
              <TextField {...formik.getFieldProps("profileKind")} label="نوع پروفایل *" select>
                <MenuItem value="personal">شخصی</MenuItem>
                <MenuItem value="organizational">سازمانی</MenuItem>
              </TextField>
              <TextField {...formik.getFieldProps("userType")} label="نوع کاربر *" select>
                <MenuItem value="admin">مدیر</MenuItem>
                <MenuItem value="supervisor">سرپرست</MenuItem>
                <MenuItem value="sso_user">کاربر یکپارچه</MenuItem>
              </TextField>
              <TextField {...formik.getFieldProps("identityType")} label="نوع هویت *" select>
                <MenuItem value="individual">حقیقی</MenuItem>
                <MenuItem value="legal">حقوقی</MenuItem>
              </TextField>
              <TextField
                {...formik.getFieldProps("nationalId")}
                error={Boolean(errorFor("nationalId"))}
                helperText={
                  errorFor("nationalId") ||
                  (formik.values.identityType === "individual"
                    ? "کد ملی ۱۰ رقمی با کنترل رقم بررسی می‌شود"
                    : "شناسه حقوقی ۱۱ رقمی وارد کنید")
                }
                label={formik.values.identityType === "individual" ? "کد ملی *" : "شناسه ملی *"}
                slotProps={{ htmlInput: { dir: "ltr", inputMode: "numeric" } }}
              />
              <TextField
                {...formik.getFieldProps("mobile")}
                error={Boolean(errorFor("mobile"))}
                helperText={errorFor("mobile") || "نمونه: 09121234567"}
                label="تلفن همراه *"
                slotProps={{ htmlInput: { dir: "ltr", inputMode: "tel", autoComplete: "tel" } }}
              />
              <TextField
                {...formik.getFieldProps("email")}
                error={Boolean(errorFor("email"))}
                helperText={errorFor("email")}
                label="ایمیل"
                slotProps={{ htmlInput: { dir: "ltr", type: "email", autoComplete: "email" } }}
              />
              <TextField
                {...formik.getFieldProps("profileUrl")}
                error={Boolean(errorFor("profileUrl"))}
                helperText={errorFor("profileUrl") || "نمونه: https://profiles.example.com/user"}
                label="لینک پروفایل"
                slotProps={{ htmlInput: { dir: "ltr", type: "url" } }}
              />
              <TextField
                {...formik.getFieldProps("credit")}
                error={Boolean(errorFor("credit"))}
                helperText={errorFor("credit") || "برای نمایش اعتبارسنجی عدد اعشاری"}
                label="اعتبار نمایشی *"
                slotProps={{
                  htmlInput: {
                    dir: "ltr",
                    inputMode: "decimal",
                    min: 0,
                    step: 0.01,
                    type: "number",
                  },
                }}
              />
              <TextField
                {...formik.getFieldProps("registrationSource")}
                label="نحوه ثبت‌نام *"
                select
              >
                <MenuItem value="system">سامانه</MenuItem>
                <MenuItem value="government_portal">درگاه دولت</MenuItem>
              </TextField>
              <TextField {...formik.getFieldProps("approvalStatus")} label="وضعیت تأیید *" select>
                <MenuItem value="pending">در انتظار تأیید</MenuItem>
                <MenuItem value="approved">تأییدشده</MenuItem>
                <MenuItem value="rejected">ردشده</MenuItem>
              </TextField>
              <TextField {...formik.getFieldProps("accountStatus")} label="وضعیت حساب *" select>
                <MenuItem value="active">فعال</MenuItem>
                <MenuItem value="inactive">غیرفعال</MenuItem>
                <MenuItem value="unassigned">تعیین‌نشده</MenuItem>
              </TextField>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button color="inherit" onClick={requestClose}>
            انصراف
          </Button>
          <Button
            disabled={formik.isSubmitting}
            startIcon={
              formik.isSubmitting ? (
                <CircularProgress color="inherit" size={18} />
              ) : (
                <SaveOutlined />
              )
            }
            type="submit"
            variant="contained"
          >
            {formik.isSubmitting ? "در حال ذخیره" : user ? "ذخیره تغییرات" : "ایجاد کاربر"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
