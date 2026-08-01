import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import type { User } from "../../model/user.types";

interface DeleteUserDialogProps {
  open: boolean;
  user: User | null;
  loading: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteUserDialog({
  open,
  user,
  loading,
  error,
  onClose,
  onConfirm,
}: DeleteUserDialogProps) {
  return (
    <Dialog fullWidth maxWidth="xs" onClose={loading ? undefined : onClose} open={open}>
      <DialogTitle>حذف کاربر</DialogTitle>
      <DialogContent>
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : null}
        <Typography>
          آیا از حذف <strong>{user?.displayName}</strong> مطمئن هستید؟ این عملیات داده را از پایگاه
          محلی نمونه حذف می‌کند.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" disabled={loading} onClick={onClose}>
          انصراف
        </Button>
        <Button
          color="error"
          disabled={loading}
          onClick={onConfirm}
          startIcon={loading ? <CircularProgress color="inherit" size={18} /> : <DeleteOutlined />}
          variant="contained"
        >
          {loading ? "در حال حذف" : "حذف کاربر"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
