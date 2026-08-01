import ContentCopyOutlined from "@mui/icons-material/ContentCopyOutlined";
import OpenInNewOutlined from "@mui/icons-material/OpenInNewOutlined";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  accountStatusLabels,
  approvalStatusLabels,
  identityTypeLabels,
  profileKindLabels,
  registrationSourceLabels,
  userTypeLabels,
} from "../../model/user.constants";
import { formatDateTime } from "../../model/user.formatters";
import type { User } from "../../model/user.types";
import { AccountBadge, ApprovalBadge } from "../StatusBadge";

function DetailRow({
  label,
  value,
  ltr = false,
  copyable = false,
  onCopy,
}: {
  label: string;
  value: string;
  ltr?: boolean;
  copyable?: boolean;
  onCopy: (value: string) => void;
}) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ py: 1.25, alignItems: "center", justifyContent: "space-between" }}
    >
      <Typography color="text.secondary" variant="body2">
        {label}
      </Typography>
      <Stack direction="row" spacing={0.5} sx={{ minWidth: 0, alignItems: "center" }}>
        <Typography
          dir={ltr ? "ltr" : undefined}
          sx={{ overflowWrap: "anywhere", textAlign: "end" }}
          variant="body2"
        >
          {value}
        </Typography>
        {copyable ? (
          <Tooltip title="کپی">
            <IconButton aria-label={`کپی ${label}`} onClick={() => onCopy(value)} size="small">
              <ContentCopyOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
        ) : null}
      </Stack>
    </Stack>
  );
}

export function UserDetailsDialog({
  open,
  user,
  onClose,
  onCopy,
}: {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onCopy: (value: string) => void;
}) {
  return (
    <Dialog fullWidth maxWidth="sm" onClose={onClose} open={open}>
      <DialogTitle>اطلاعات کامل کاربر</DialogTitle>
      <DialogContent dividers>
        {user ? (
          <Stack divider={<Divider flexItem />}>
            <DetailRow label="نام نمایشی" onCopy={onCopy} value={user.displayName} />
            <DetailRow copyable label="نام کاربری" ltr onCopy={onCopy} value={user.username} />
            <DetailRow
              label="نوع پروفایل"
              onCopy={onCopy}
              value={profileKindLabels[user.profileKind]}
            />
            <DetailRow label="نوع کاربر" onCopy={onCopy} value={userTypeLabels[user.userType]} />
            <DetailRow
              label="نوع هویت"
              onCopy={onCopy}
              value={identityTypeLabels[user.identityType]}
            />
            <DetailRow copyable label="شناسه" ltr onCopy={onCopy} value={user.nationalId} />
            <DetailRow copyable label="تلفن همراه" ltr onCopy={onCopy} value={user.mobile} />
            <DetailRow copyable label="ایمیل" ltr onCopy={onCopy} value={user.email || "—"} />
            <DetailRow
              label="نحوه ثبت‌نام"
              onCopy={onCopy}
              value={registrationSourceLabels[user.registrationSource]}
            />
            <DetailRow label="ایجاد حساب" onCopy={onCopy} value={formatDateTime(user.createdAt)} />
            <Box sx={{ display: "flex", gap: 1.5, py: 1.5 }}>
              <ApprovalBadge status={user.approvalStatus} />
              <AccountBadge status={user.accountStatus} />
              <Typography sx={{ display: "none" }}>
                {approvalStatusLabels[user.approvalStatus]}،{" "}
                {accountStatusLabels[user.accountStatus]}
              </Typography>
            </Box>
          </Stack>
        ) : null}
      </DialogContent>
      <DialogActions>
        {user?.profileUrl ? (
          <Button
            component="a"
            href={user.profileUrl}
            rel="noreferrer"
            startIcon={<OpenInNewOutlined />}
            target="_blank"
          >
            باز کردن لینک پروفایل
          </Button>
        ) : null}
        <Button onClick={onClose} variant="contained">
          بستن
        </Button>
      </DialogActions>
    </Dialog>
  );
}
