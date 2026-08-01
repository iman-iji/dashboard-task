import AccountTreeOutlined from "@mui/icons-material/AccountTreeOutlined";
import BadgeOutlined from "@mui/icons-material/BadgeOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import FactCheckOutlined from "@mui/icons-material/FactCheckOutlined";
import HistoryOutlined from "@mui/icons-material/HistoryOutlined";
import KeyOutlined from "@mui/icons-material/KeyOutlined";
import MoreHorizOutlined from "@mui/icons-material/MoreHorizOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import PersonSearchOutlined from "@mui/icons-material/PersonSearchOutlined";
import PublishedWithChangesOutlined from "@mui/icons-material/PublishedWithChangesOutlined";
import SecurityOutlined from "@mui/icons-material/SecurityOutlined";
import {
  Box,
  Button,
  Divider,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Fragment, type MouseEvent, type ReactNode, useState } from "react";

export type UserAction =
  | "groups"
  | "roles"
  | "plans"
  | "password"
  | "history"
  | "approval"
  | "gateway"
  | "account"
  | "details"
  | "edit"
  | "delete";

interface ActionDefinition {
  key: UserAction;
  label: string;
  icon: ReactNode;
  oneUserOnly: boolean;
  destructive?: boolean;
}

const actions: ActionDefinition[] = [
  { key: "groups", label: "گروه‌های عضو", icon: <AccountTreeOutlined />, oneUserOnly: true },
  { key: "roles", label: "نقش‌ها", icon: <SecurityOutlined />, oneUserOnly: false },
  { key: "plans", label: "طرح‌های کاربر", icon: <BadgeOutlined />, oneUserOnly: true },
  { key: "password", label: "بازنشانی رمز", icon: <KeyOutlined />, oneUserOnly: true },
  { key: "history", label: "سوابق ورود", icon: <HistoryOutlined />, oneUserOnly: true },
  { key: "approval", label: "وضعیت تأیید", icon: <FactCheckOutlined />, oneUserOnly: false },
  { key: "gateway", label: "تنظیم درگاه", icon: <PaymentsOutlined />, oneUserOnly: true },
  {
    key: "account",
    label: "تغییر وضعیت",
    icon: <PublishedWithChangesOutlined />,
    oneUserOnly: false,
  },
  { key: "details", label: "اطلاعات بیشتر", icon: <PersonSearchOutlined />, oneUserOnly: true },
  { key: "edit", label: "ویرایش", icon: <EditOutlined />, oneUserOnly: true },
  { key: "delete", label: "حذف", icon: <DeleteOutlined />, oneUserOnly: true, destructive: true },
];

interface SelectionActionBarProps {
  selectedCount: number;
  onAction: (action: UserAction) => void;
  compact?: boolean;
}

export function SelectionActionBar({
  selectedCount,
  onAction,
  compact = false,
}: SelectionActionBarProps) {
  const theme = useTheme();
  const showMenu = useMediaQuery(theme.breakpoints.down(compact ? "xl" : "md"));
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);

  const isDisabled = (action: ActionDefinition) =>
    selectedCount === 0 || (action.oneUserOnly && selectedCount !== 1);
  const reason = (action: ActionDefinition) => {
    if (selectedCount === 0) {
      return "ابتدا یک کاربر را انتخاب کنید";
    }
    if (action.oneUserOnly && selectedCount !== 1) {
      return "این عملیات فقط برای یک کاربر قابل انجام است";
    }
    return "";
  };
  const handleMenuOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorElement(event.currentTarget);
  };

  return (
    <Stack
      aria-label="عملیات کاربران انتخاب‌شده"
      direction="row"
      role="toolbar"
      spacing={0}
      sx={{
        position: "relative",
        minHeight: 48,
        px: 1,
        bgcolor: "action.hover",
        overflow: "hidden",
        alignItems: "center",
      }}
    >
      <Typography
        aria-live="polite"
        sx={{
          position: "absolute",
          width: 1,
          height: 1,
          p: 0,
          m: -1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {new Intl.NumberFormat("fa-IR").format(selectedCount)} انتخاب
      </Typography>
      {showMenu ? (
        <>
          <Button onClick={handleMenuOpen} startIcon={<MoreHorizOutlined />} variant="outlined">
            عملیات
          </Button>
          <Menu
            anchorEl={anchorElement}
            onClose={() => setAnchorElement(null)}
            open={Boolean(anchorElement)}
          >
            {actions.map((action) => (
              <Tooltip key={action.key} placement="left" title={reason(action)}>
                <Box component="span">
                  <MenuItem
                    disabled={isDisabled(action)}
                    onClick={() => {
                      setAnchorElement(null);
                      onAction(action.key);
                    }}
                    sx={{ color: action.destructive ? "error.main" : "inherit", gap: 1 }}
                  >
                    {action.icon}
                    {action.label}
                  </MenuItem>
                </Box>
              </Tooltip>
            ))}
          </Menu>
        </>
      ) : (
        <Stack direction="row" spacing={0} sx={{ minWidth: 0, overflowX: "auto" }}>
          {actions.map((action, index) => (
            <Fragment key={action.key}>
              {index >= 8 ? <Divider flexItem orientation="vertical" sx={{ my: 0.75 }} /> : null}
              <Tooltip title={reason(action)}>
                <Box component="span">
                  <Button
                    color={
                      action.destructive ? "error" : action.key === "edit" ? "info" : "inherit"
                    }
                    disabled={isDisabled(action)}
                    onClick={() => onAction(action.key)}
                    size="small"
                    startIcon={action.icon}
                    sx={{
                      minWidth: "max-content",
                      px: 1.25,
                      borderRadius: 0,
                      whiteSpace: "nowrap",
                      ...(action.key === "details" && !isDisabled(action)
                        ? { color: "primary.main" }
                        : {}),
                    }}
                    variant="text"
                  >
                    {action.label}
                  </Button>
                </Box>
              </Tooltip>
            </Fragment>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
