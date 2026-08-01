import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";
import LoginOutlined from "@mui/icons-material/LoginOutlined";
import SaveOutlined from "@mui/icons-material/SaveOutlined";
import {
  Alert,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { gatewayOptions, groupOptions, planOptions, roleOptions } from "../../model/user.constants";
import { formatDateTime } from "../../model/user.formatters";
import type { User } from "../../model/user.types";
import type { UserAction } from "../SelectionActionBar";

const titles: Partial<Record<UserAction, string>> = {
  groups: "گروه‌های عضو",
  roles: "مدیریت نقش‌ها",
  plans: "طرح‌های کاربر",
  password: "بازنشانی رمز عبور",
  history: "سوابق ورود",
  gateway: "تنظیم درگاه",
};

const options: Partial<Record<UserAction, string[]>> = {
  groups: groupOptions,
  roles: roleOptions,
  plans: planOptions,
  gateway: gatewayOptions,
};

interface MockActionDialogProps {
  action: UserAction | null;
  user: User | null;
  selectedCount: number;
  open: boolean;
  loading: boolean;
  error: string;
  onClose: () => void;
  onSubmit: () => void;
}

export function MockActionDialog({
  action,
  user,
  selectedCount,
  open,
  loading,
  error,
  onClose,
  onSubmit,
}: MockActionDialogProps) {
  const availableOptions = action ? options[action] : undefined;
  const [selectedOption, setSelectedOption] = useState(availableOptions?.[0] ?? "");

  useEffect(() => {
    setSelectedOption(availableOptions?.[0] ?? "");
  }, [availableOptions]);

  const historyDates = [0, 2, 7].map((daysAgo) =>
    new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
  );
  const readOnly = action === "history";
  const currentItems =
    action === "groups"
      ? (user?.groups ?? [])
      : action === "roles"
        ? (user?.roles ?? [])
        : action === "plans"
          ? (user?.plans ?? [])
          : user?.gateway
            ? [user.gateway]
            : [];

  return (
    <Dialog fullWidth maxWidth="sm" onClose={loading ? undefined : onClose} open={open}>
      <DialogTitle>{action ? titles[action] : "عملیات کاربر"}</DialogTitle>
      <DialogContent dividers>
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : null}
        <Typography color="text.secondary" sx={{ mb: 2 }} variant="body2">
          {user
            ? `کاربر: ${user.displayName}`
            : `${new Intl.NumberFormat("fa-IR").format(selectedCount)} کاربر انتخاب شده‌اند.`}
        </Typography>

        {action === "history" ? (
          <List disablePadding>
            {historyDates.map((date, index) => (
              <ListItem divider={index < historyDates.length - 1} key={date}>
                <ListItemIcon>
                  <LoginOutlined color={index === 2 ? "error" : "success"} />
                </ListItemIcon>
                <ListItemText
                  primary={index === 2 ? "ورود ناموفق" : "ورود موفق"}
                  secondary={`${formatDateTime(date)} — 192.0.2.${String(20 + index)}`}
                />
              </ListItem>
            ))}
          </List>
        ) : null}

        {action === "password" ? (
          <Alert severity="warning">
            یک بازنشانی نمایشی ثبت می‌شود. هیچ پیامک یا رمز واقعی ارسال نخواهد شد.
          </Alert>
        ) : null}

        {availableOptions ? (
          <Stack spacing={2}>
            <TextField
              fullWidth
              label={action === "gateway" ? "درگاه انتخابی" : "گزینه جدید"}
              onChange={(event) => setSelectedOption(event.target.value)}
              select
              value={selectedOption}
            >
              {action === "gateway" ? <MenuItem value="">بدون درگاه</MenuItem> : null}
              {availableOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <Divider />
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
              {currentItems.map((item) => (
                <Chip key={item} label={item} onDelete={() => undefined} />
              ))}
            </Stack>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="اعمال تغییر در داده نمایشی"
            />
          </Stack>
        ) : null}

        {!readOnly && action !== "password" && !availableOptions ? (
          <Stack spacing={1} sx={{ py: 3, alignItems: "center" }}>
            <CheckCircleOutlined color="primary" fontSize="large" />
            <Typography>این عملیات به صورت نمونه اجرا خواهد شد.</Typography>
          </Stack>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button color="inherit" disabled={loading} onClick={onClose}>
          {readOnly ? "بستن" : "انصراف"}
        </Button>
        {!readOnly ? (
          <Button
            disabled={loading}
            onClick={onSubmit}
            startIcon={loading ? <CircularProgress color="inherit" size={18} /> : <SaveOutlined />}
            variant="contained"
          >
            {loading ? "در حال ثبت" : "ثبت عملیات نمایشی"}
          </Button>
        ) : null}
      </DialogActions>
    </Dialog>
  );
}
