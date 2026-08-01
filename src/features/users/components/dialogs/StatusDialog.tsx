import SaveOutlined from "@mui/icons-material/SaveOutlined";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { AccountStatus, ApprovalStatus } from "../../model/user.types";

interface StatusDialogProps {
  type: "approval" | "account";
  open: boolean;
  selectedCount: number;
  loading: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (status: ApprovalStatus | Exclude<AccountStatus, "unassigned">) => void;
}

export function StatusDialog({
  type,
  open,
  selectedCount,
  loading,
  error,
  onClose,
  onSubmit,
}: StatusDialogProps) {
  const [status, setStatus] = useState<ApprovalStatus | Exclude<AccountStatus, "unassigned">>(
    type === "approval" ? "approved" : "active",
  );

  useEffect(() => {
    if (open) {
      setStatus(type === "approval" ? "approved" : "active");
    }
  }, [open, type]);

  return (
    <Dialog fullWidth maxWidth="xs" onClose={loading ? undefined : onClose} open={open}>
      <DialogTitle>{type === "approval" ? "تغییر وضعیت تأیید" : "تغییر وضعیت حساب"}</DialogTitle>
      <DialogContent>
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : null}
        <Typography color="text.secondary" sx={{ mb: 2 }} variant="body2">
          این تغییر برای {new Intl.NumberFormat("fa-IR").format(selectedCount)} کاربر ثبت می‌شود.
        </Typography>
        <FormControl>
          <FormLabel id="status-choice-label">وضعیت جدید</FormLabel>
          <RadioGroup
            aria-labelledby="status-choice-label"
            onChange={(event) => setStatus(event.target.value as typeof status)}
            value={status}
          >
            {type === "approval" ? (
              <>
                <FormControlLabel control={<Radio />} label="در انتظار تأیید" value="pending" />
                <FormControlLabel control={<Radio />} label="تأییدشده" value="approved" />
                <FormControlLabel control={<Radio />} label="ردشده" value="rejected" />
              </>
            ) : (
              <>
                <FormControlLabel control={<Radio />} label="فعال" value="active" />
                <FormControlLabel control={<Radio />} label="غیرفعال" value="inactive" />
              </>
            )}
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" disabled={loading} onClick={onClose}>
          انصراف
        </Button>
        <Button
          disabled={loading}
          onClick={() => onSubmit(status)}
          startIcon={loading ? <CircularProgress color="inherit" size={18} /> : <SaveOutlined />}
          variant="contained"
        >
          {loading ? "در حال ثبت" : "ثبت وضعیت"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
