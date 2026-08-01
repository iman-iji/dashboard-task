import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined";
import BusinessCenterOutlined from "@mui/icons-material/BusinessCenterOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import CloudOutlined from "@mui/icons-material/CloudOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import ExpandMoreOutlined from "@mui/icons-material/ExpandMoreOutlined";
import HeadsetMicOutlined from "@mui/icons-material/HeadsetMicOutlined";
import HelpOutlined from "@mui/icons-material/HelpOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import LinkOutlined from "@mui/icons-material/LinkOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import NotificationsNoneOutlined from "@mui/icons-material/NotificationsNoneOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import SupportAgentOutlined from "@mui/icons-material/SupportAgentOutlined";
import WidgetsOutlined from "@mui/icons-material/WidgetsOutlined";
import {
  Alert,
  AppBar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  Switch,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";
import { useThemeMode } from "@/app/providers";

interface UtilityItem {
  label: string;
  icon: ReactNode;
}

const railMainItems: UtilityItem[] = [
  { label: "ویجت‌های مدیریتی", icon: <WidgetsOutlined /> },
  { label: "خدمات کاربران", icon: <SupportAgentOutlined /> },
  { label: "فضای ابری", icon: <CloudOutlined /> },
  { label: "پشتیبانی", icon: <HeadsetMicOutlined /> },
];

const railBottomItems: UtilityItem[] = [
  { label: "اعلان‌ها", icon: <NotificationsNoneOutlined /> },
  { label: "تنظیمات", icon: <SettingsOutlined /> },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return now;
}

function SessionItem({
  icon,
  label,
  value,
  ltr = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <Stack direction="row" spacing={1} sx={{ minWidth: 0, alignItems: "center" }}>
      <Box sx={{ display: "grid", color: "text.secondary", placeItems: "center" }}>{icon}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography color="text.secondary" variant="caption">
          {label}
        </Typography>
        <Typography dir={ltr ? "ltr" : undefined} noWrap sx={{ fontWeight: 750 }} variant="body2">
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

function IranFlagMark() {
  return (
    <Box
      aria-hidden="true"
      component="span"
      sx={{
        position: "relative",
        display: "inline-block",
        width: 24,
        height: 16,
        flexShrink: 0,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        borderRadius: "4px",
        background:
          "linear-gradient(to bottom, #239F40 0 33.33%, #FFFFFF 33.33% 66.66%, #DA0000 66.66% 100%)",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.12)",
        "&::after": {
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 3,
          height: 6,
          borderRadius: 999,
          bgcolor: "error.main",
          content: '""',
          transform: "translate(-50%, -50%)",
        },
      }}
    />
  );
}

function HeaderUtilityCurve() {
  return (
    <Box
      aria-hidden="true"
      component="svg"
      focusable="false"
      preserveAspectRatio="none"
      viewBox="0 0 294 72"
      sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="header-utility-curve" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#43C59E" />
          <stop offset="52%" stopColor="#078697" />
          <stop offset="100%" stopColor="#2B78D0" />
        </linearGradient>
      </defs>
      <path
        d="M 0 71 H 177 C 203 71 209 56 220 38 C 233 16 249 1.5 294 1.5"
        fill="none"
        stroke="url(#header-utility-curve)"
        strokeLinecap="round"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </Box>
  );
}

function SessionFooter() {
  const now = useClock();
  const time = new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" }).format(now);
  const jalaliDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);
  const gregorianDate = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(now);

  return (
    <Box
      component="footer"
      sx={{
        mt: 2.5,
        p: "1px",
        borderRadius: 999,
        background: "linear-gradient(90deg, #43C59E 0%, #078697 50%, #2B78D0 100%)",
      }}
    >
      <Paper elevation={0} sx={{ borderRadius: 999, px: { xs: 2, md: 3 }, py: 1.1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(5, 1fr)" },
            gap: { xs: 1.5, lg: 2 },
            alignItems: "center",
          }}
        >
          <SessionItem
            icon={<AccountCircleOutlined fontSize="small" />}
            label="کاربر واردشده"
            value="کاربر نمونه"
          />
          <SessionItem
            icon={<BusinessCenterOutlined fontSize="small" />}
            label="طرح فعال"
            value="طرح حرفه‌ای سازمانی"
          />
          <SessionItem
            icon={<ScheduleOutlined fontSize="small" />}
            label="ساعت محلی"
            value={time}
          />
          <SessionItem
            icon={<CalendarMonthOutlined fontSize="small" />}
            label="تاریخ شمسی"
            value={jalaliDate}
          />
          <SessionItem
            icon={<CalendarMonthOutlined fontSize="small" />}
            label="تاریخ میلادی"
            ltr
            value={gregorianDate}
          />
        </Box>
      </Paper>
    </Box>
  );
}

function VerticalRailAction({ item, onClick }: { item: UtilityItem; onClick: () => void }) {
  return (
    <Tooltip placement="left" title={item.label}>
      <Button
        aria-label={item.label}
        color="inherit"
        onClick={onClick}
        sx={{
          minWidth: 48,
          minHeight: 104,
          px: 0.5,
          py: 1,
          flexDirection: "column",
          gap: 0.75,
          borderRadius: 0,
        }}
      >
        {item.icon}
        <Typography sx={{ writingMode: "vertical-rl", textOrientation: "mixed" }} variant="caption">
          {item.label}
        </Typography>
      </Button>
    </Tooltip>
  );
}

function UtilityRail({ onNotify }: { onNotify: (message: string) => void }) {
  return (
    <Box
      component="aside"
      sx={{
        gridArea: "rail",
        minWidth: 0,
        direction: "rtl",
        borderInlineStart: 1,
        borderColor: "divider",
        bgcolor: "rgba(4, 111, 128, 0.045)",
      }}
    >
      <Stack
        sx={{
          position: "sticky",
          top: 72,
          minHeight: "calc(100dvh - 72px)",
          py: 1.25,
          alignItems: "center",
        }}
      >
        <Stack spacing={0}>
          <VerticalRailAction
            item={{ label: "جست‌وجو", icon: <SearchOutlined /> }}
            onClick={() => onNotify("جست‌وجوی سراسری در نسخه نمایشی فعال نیست.")}
          />
          <VerticalRailAction
            item={{ label: "ارتباطات", icon: <LinkOutlined /> }}
            onClick={() => onNotify("بخش ارتباطات در نسخه نمایشی فعال نیست.")}
          />
        </Stack>

        <Paper
          elevation={0}
          sx={{
            display: "flex",
            width: 48,
            mt: 2,
            py: 0.5,
            flexDirection: "column",
            alignItems: "center",
            gap: 0.25,
            border: 1,
            borderColor: "primary.light",
            borderRadius: 999,
            bgcolor: "background.paper",
          }}
        >
          {railMainItems.map((item) => (
            <Tooltip key={item.label} placement="left" title={item.label}>
              <IconButton
                aria-label={item.label}
                onClick={() => onNotify(`${item.label} در نسخه نمایشی فعال نیست.`)}
                size="small"
              >
                {item.icon}
              </IconButton>
            </Tooltip>
          ))}
        </Paper>

        <Box sx={{ flex: 1 }} />

        <Stack spacing={0.25}>
          {railBottomItems.map((item) => (
            <Tooltip key={item.label} placement="left" title={item.label}>
              <IconButton
                aria-label={item.label}
                onClick={() => onNotify(`${item.label} در نسخه نمایشی فعال نیست.`)}
                size="small"
              >
                {item.icon}
              </IconButton>
            </Tooltip>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { mode, toggleMode } = useThemeMode();
  const theme = useTheme();
  const curvedHeader = useMediaQuery(theme.breakpoints.up("sm"));
  const desktopRail = useMediaQuery(theme.breakpoints.up("lg"));
  const [notice, setNotice] = useState("");
  const [workspaceAnchor, setWorkspaceAnchor] = useState<HTMLElement | null>(null);
  const [languageAnchor, setLanguageAnchor] = useState<HTMLElement | null>(null);

  const openWorkspaceMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setWorkspaceAnchor(event.currentTarget);
  };
  const openLanguageMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setLanguageAnchor(event.currentTarget);
  };

  return (
    <Box sx={{ minHeight: "100dvh" }}>
      <AppBar
        color="inherit"
        elevation={0}
        position="sticky"
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          zIndex: theme.zIndex.drawer + 1,
          "&::after": {
            position: "absolute",
            right: 16,
            top: 0,
            left: 16,
            height: 2,
            borderRadius: 999,
            background: "#2B78D0",
            content: '""',
          },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 }, gap: { xs: 1, md: 1.5 } }}>
          {!desktopRail ? (
            <Tooltip title="نمایش ابزارها">
              <IconButton
                aria-label="نمایش ابزارها"
                onClick={() =>
                  setNotice("ابزارهای صفحه در نمایش دسکتاپ داخل نوار کناری قرار دارند.")
                }
              >
                <MenuOutlined />
              </IconButton>
            </Tooltip>
          ) : null}

          <Box
            aria-hidden="true"
            sx={{
              display: "grid",
              width: 40,
              height: 40,
              flexShrink: 0,
              placeItems: "center",
              borderRadius: "12px",
              color: "primary.contrastText",
              bgcolor: "primary.main",
              fontWeight: 850,
            }}
          >
            ک
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap sx={{ fontWeight: 850 }}>
              پنل مدیریت کاربران
            </Typography>
            <Typography color="text.secondary" noWrap variant="caption">
              سامانه نمایشی مدیریت هویت
            </Typography>
          </Box>

          <Button
            color="inherit"
            endIcon={<ExpandMoreOutlined />}
            onClick={openWorkspaceMenu}
            startIcon={<BusinessCenterOutlined />}
            sx={{ display: { xs: "none", md: "inline-flex" }, mr: 1 }}
            variant="text"
          >
            محیط کاری نمونه
          </Button>
          <Menu
            anchorEl={workspaceAnchor}
            onClose={() => setWorkspaceAnchor(null)}
            open={Boolean(workspaceAnchor)}
          >
            <MenuItem
              onClick={() => {
                setWorkspaceAnchor(null);
                setNotice("محیط کاری «نمونه اصلی» انتخاب شد.");
              }}
            >
              نمونه اصلی
            </MenuItem>
            <MenuItem
              onClick={() => {
                setWorkspaceAnchor(null);
                setNotice("محیط کاری «آزمایشی» انتخاب شد.");
              }}
            >
              محیط آزمایشی
            </MenuItem>
          </Menu>

          <Chip
            color="primary"
            label="اطلاعات کاربران"
            size="small"
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          />

          <Box sx={{ flex: 1 }} />

          <Box
            style={{
              direction: "ltr",
              transform: curvedHeader ? "translateX(-24px)" : undefined,
            }}
            sx={{
              position: "relative",
              display: "flex",
              width: { xs: "auto", sm: 294 },
              height: { xs: "auto", sm: 72 },
              flexShrink: 0,
              alignSelf: { xs: "center", sm: "stretch" },
              alignItems: "center",
              bgcolor: "background.paper",
            }}
          >
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <HeaderUtilityCurve />
            </Box>
            <Stack
              direction="row"
              spacing={1}
              sx={{ position: "relative", zIndex: 1, pl: { xs: 0, sm: 2.5 }, alignItems: "center" }}
            >
              <Button
                aria-label="انتخاب زبان رابط"
                color="inherit"
                dir="rtl"
                endIcon={<ExpandMoreOutlined />}
                onClick={openLanguageMenu}
                startIcon={<IranFlagMark />}
                sx={{ minWidth: 44, px: { xs: 0.5, sm: 1 } }}
              >
                <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>
                  فارسی
                </Box>
              </Button>

              <Paper
                elevation={0}
                sx={{
                  display: "flex",
                  px: 0.5,
                  py: 0.125,
                  alignItems: "center",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 999,
                }}
              >
                <LightModeOutlined
                  color={mode === "light" ? "primary" : "disabled"}
                  fontSize="small"
                  sx={{ display: { xs: "none", sm: "block" } }}
                />
                <Switch
                  checked={mode === "dark"}
                  onChange={toggleMode}
                  size="small"
                  slotProps={{ input: { "aria-label": "تغییر پوسته روشن و تاریک" } }}
                />
                <DarkModeOutlined
                  color={mode === "dark" ? "primary" : "disabled"}
                  fontSize="small"
                  sx={{ display: { xs: "none", sm: "block" } }}
                />
              </Paper>
            </Stack>
          </Box>
          <Menu
            anchorEl={languageAnchor}
            onClose={() => setLanguageAnchor(null)}
            open={Boolean(languageAnchor)}
          >
            <MenuItem
              selected
              onClick={() => {
                setLanguageAnchor(null);
                setNotice("زبان رابط فارسی است.");
              }}
            >
              فارسی
            </MenuItem>
            <MenuItem
              onClick={() => {
                setLanguageAnchor(null);
                setNotice("تغییر زبان فقط به‌صورت نمایشی است.");
              }}
            >
              English
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box
        style={{ direction: "ltr" }}
        sx={{
          display: { lg: "grid" },
          gridTemplateAreas: { lg: '"main rail"' },
          gridTemplateColumns: { lg: "minmax(0, 1fr) 64px" },
        }}
      >
        <Container
          component="main"
          maxWidth={false}
          style={{ direction: "rtl" }}
          sx={{
            gridArea: "main",
            minWidth: 0,
            width: "100%",
            px: { xs: 1.5, sm: 2.5, lg: 2.5 },
            py: 2,
          }}
        >
          <Stack spacing={2}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Breadcrumbs aria-label="مسیر صفحه" separator="‹">
                  <Typography color="text.secondary" variant="body2">
                    مدیریت کاربران
                  </Typography>
                  <Typography color="text.primary" variant="body2">
                    اطلاعات کاربران
                  </Typography>
                </Breadcrumbs>
                <Typography sx={{ fontWeight: 850, mt: 0.25 }} variant="h5">
                  مدیریت اطلاعات کاربران
                </Typography>
              </Box>
              <Button
                onClick={() => setNotice("راهنمای صفحه در نسخه نمایشی خلاصه شده است.")}
                startIcon={<HelpOutlined />}
                variant="text"
              >
                راهنمای صفحه
              </Button>
            </Stack>
            {children}
          </Stack>
          <SessionFooter />
        </Container>

        {desktopRail ? <UtilityRail onNotify={setNotice} /> : null}
      </Box>

      <Snackbar
        anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        autoHideDuration={3500}
        onClose={() => setNotice("")}
        open={Boolean(notice)}
      >
        <Alert onClose={() => setNotice("")} severity="info" variant="filled">
          {notice}
        </Alert>
      </Snackbar>
    </Box>
  );
}
