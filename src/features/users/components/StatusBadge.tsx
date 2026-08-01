import { Chip } from "@mui/material";
import { accountStatusLabels, approvalStatusLabels } from "../model/user.constants";
import type { AccountStatus, ApprovalStatus } from "../model/user.types";

export function ApprovalBadge({ status }: { status: ApprovalStatus }) {
  const color = status === "approved" ? "success" : status === "rejected" ? "error" : "warning";
  return (
    <Chip
      color={color}
      label={approvalStatusLabels[status]}
      size="small"
      sx={{ minWidth: 84, fontWeight: 750 }}
    />
  );
}

export function AccountBadge({ status }: { status: AccountStatus }) {
  const color = status === "active" ? "success" : status === "inactive" ? "error" : "warning";
  return (
    <Chip
      color={color}
      label={accountStatusLabels[status]}
      size="small"
      sx={{ minWidth: 70, fontWeight: 750 }}
      variant={status === "unassigned" ? "outlined" : "filled"}
    />
  );
}
