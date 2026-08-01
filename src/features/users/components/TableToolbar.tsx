import AddOutlined from "@mui/icons-material/AddOutlined";
import BugReportOutlined from "@mui/icons-material/BugReportOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import DensitySmallOutlined from "@mui/icons-material/DensitySmallOutlined";
import DownloadOutlined from "@mui/icons-material/DownloadOutlined";
import FilterAltOutlined from "@mui/icons-material/FilterAltOutlined";
import MoreVertOutlined from "@mui/icons-material/MoreVertOutlined";
import RefreshOutlined from "@mui/icons-material/RefreshOutlined";
import RestartAltOutlined from "@mui/icons-material/RestartAltOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import UploadOutlined from "@mui/icons-material/UploadOutlined";
import ViewColumnOutlined from "@mui/icons-material/ViewColumnOutlined";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { type MouseEvent, useState } from "react";

interface TableToolbarProps {
  title: string;
  search: string;
  resultCount: number;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  onCreate?: () => void;
  onFailNext?: () => void;
  onReset?: () => void;
  onToolAction?: (message: string) => void;
}

export function TableToolbar({
  title,
  search,
  resultCount,
  onSearchChange,
  onRefresh,
  onCreate,
  onFailNext,
  onReset,
  onToolAction,
}: TableToolbarProps) {
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const openMenu = (event: MouseEvent<HTMLButtonElement>) => setMenuAnchor(event.currentTarget);
  const notify = (message: string) => onToolAction?.(message);

  return (
    <>
      <Stack
        direction="row"
        sx={{
          minHeight: 42,
          px: 1.25,
          color: "primary.contrastText",
          bgcolor: "primary.main",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ fontWeight: 850 }} variant="subtitle1">
          {title}
        </Typography>
        <Stack direction="row" spacing={0.125}>
          <Tooltip title="خروجی گرفتن">
            <IconButton
              aria-label="خروجی گرفتن"
              color="inherit"
              onClick={() => notify("خروجی جدول به‌صورت نمایشی آماده شد.")}
              size="small"
            >
              <DownloadOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="تازه‌سازی جدول">
            <IconButton aria-label="تازه‌سازی جدول" color="inherit" onClick={onRefresh} size="small">
              <RefreshOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="درون‌ریزی داده">
            <IconButton
              aria-label="درون‌ریزی داده"
              color="inherit"
              onClick={() => notify("درون‌ریزی داده در نسخه نمایشی فعال نیست.")}
              size="small"
            >
              <UploadOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="ستون‌های جدول">
            <IconButton
              aria-label="ستون‌های جدول"
              color="inherit"
              onClick={() => notify("تنظیم ستون‌ها به‌صورت نمایشی انتخاب شد.")}
              size="small"
            >
              <ViewColumnOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="تراکم ردیف‌ها">
            <IconButton
              aria-label="تراکم ردیف‌ها"
              color="inherit"
              onClick={() => notify("تراکم فعلی جدول: فشرده")}
              size="small"
            >
              <DensitySmallOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="فیلترهای پیشرفته">
            <IconButton
              aria-label="فیلترهای پیشرفته"
              color="inherit"
              onClick={() => notify("فیلترهای پیشرفته در نسخه نمایشی خلاصه شده‌اند.")}
              size="small"
            >
              <FilterAltOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          {onFailNext || onReset ? (
            <Tooltip title="گزینه‌های توسعه">
              <IconButton
                aria-label="گزینه‌های توسعه"
                color="inherit"
                onClick={openMenu}
                size="small"
              >
                <MoreVertOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : null}
        </Stack>
      </Stack>

      <Menu anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)} open={Boolean(menuAnchor)}>
        {onFailNext ? (
          <MenuItem
            onClick={() => {
              setMenuAnchor(null);
              onFailNext();
            }}
          >
            <ListItemIcon>
              <BugReportOutlined fontSize="small" />
            </ListItemIcon>
            شبیه‌سازی خطای درخواست
          </MenuItem>
        ) : null}
        {onReset ? (
          <MenuItem
            onClick={() => {
              setMenuAnchor(null);
              onReset();
            }}
          >
            <ListItemIcon>
              <RestartAltOutlined fontSize="small" />
            </ListItemIcon>
            بازنشانی داده‌های نمونه
          </MenuItem>
        ) : null}
      </Menu>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.25}
        sx={{
          px: 1.25,
          py: 0.75,
          borderBottom: 1,
          borderColor: "divider",
          alignItems: { xs: "stretch", sm: "center" },
        }}
      >
        <TextField
          fullWidth
          label="جست‌وجوی کاربران"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="نام، نام کاربری، کد ملی، ایمیل یا همراه"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="پاک کردن جست‌وجو"
                    edge="end"
                    onClick={() => onSearchChange("")}
                    size="small"
                  >
                    <CloseOutlined fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{ maxWidth: 560 }}
          value={search}
        />
        <Typography
          aria-live="polite"
          color="text.secondary"
          sx={{ whiteSpace: "nowrap" }}
          variant="body2"
        >
          {new Intl.NumberFormat("fa-IR").format(resultCount)} نتیجه
        </Typography>
        <Box sx={{ flex: 1 }} />
        {onCreate ? (
          <Button onClick={onCreate} startIcon={<AddOutlined />} variant="contained">
            ایجاد کاربر
          </Button>
        ) : null}
      </Stack>
    </>
  );
}
