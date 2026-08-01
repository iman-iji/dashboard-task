import RefreshOutlined from "@mui/icons-material/RefreshOutlined";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  LinearProgress,
  Pagination,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
import {
  identityTypeLabels,
  profileKindLabels,
  registrationSourceLabels,
  userTypeLabels,
} from "../model/user.constants";
import { formatRowNumber } from "../model/user.formatters";
import type { SortDirection, User, UserSortField } from "../model/user.types";
import { AccountBadge, ApprovalBadge } from "./StatusBadge";
import { TableToolbar } from "./TableToolbar";

interface UsersTableProps {
  title: string;
  users: User[];
  total: number;
  page: number;
  pageSize: number;
  search: string;
  selectedIds: Set<string>;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  onSearchChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onToggleUser: (userId: string) => void;
  onTogglePage: (userIds: string[]) => void;
  onRefresh: () => void;
  sortBy?: UserSortField;
  sortDirection?: SortDirection;
  onSort?: (field: UserSortField) => void;
  onCreate?: () => void;
  onFailNext?: () => void;
  onReset?: () => void;
  onToolAction?: (message: string) => void;
  actions?: ReactNode;
}

function EllipsisText({ children, ltr = false }: { children: ReactNode; ltr?: boolean }) {
  return (
    <Tooltip title={children}>
      <Typography
        component="span"
        dir={ltr ? "ltr" : undefined}
        sx={{
          display: "block",
          maxWidth: 170,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
        variant="body2"
      >
        {children}
      </Typography>
    </Tooltip>
  );
}

function SortableHeading({
  field,
  label,
  activeField,
  direction,
  onSort,
}: {
  field: UserSortField;
  label: string;
  activeField?: UserSortField;
  direction?: SortDirection;
  onSort?: (field: UserSortField) => void;
}) {
  if (!onSort) {
    return label;
  }
  return (
    <TableSortLabel
      active={activeField === field}
      direction={activeField === field ? direction : "asc"}
      onClick={() => onSort(field)}
    >
      {label}
    </TableSortLabel>
  );
}

export function UsersTable({
  title,
  users,
  total,
  page,
  pageSize,
  search,
  selectedIds,
  isLoading,
  isFetching,
  error,
  onSearchChange,
  onPageChange,
  onToggleUser,
  onTogglePage,
  onRefresh,
  sortBy,
  sortDirection,
  onSort,
  onCreate,
  onFailNext,
  onReset,
  onToolAction,
  actions,
}: UsersTableProps) {
  const pageIds = users.map((user) => user.id);
  const selectedOnPage = pageIds.filter((id) => selectedIds.has(id)).length;
  const allOnPageSelected = users.length > 0 && selectedOnPage === users.length;
  const someOnPageSelected = selectedOnPage > 0 && !allOnPageSelected;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const visiblePage = Math.min(page + 1, pageCount);

  return (
    <Paper
      dir="rtl"
      sx={{ overflow: "hidden", border: 1, borderColor: "divider" }}
      variant="outlined"
    >
      <TableToolbar
        onCreate={onCreate}
        onFailNext={onFailNext}
        onRefresh={onRefresh}
        onReset={onReset}
        onSearchChange={onSearchChange}
        onToolAction={onToolAction}
        resultCount={total}
        search={search}
        title={title}
      />
      <Box sx={{ position: "relative", minHeight: 4 }}>
        {isFetching && !isLoading ? <LinearProgress aria-label="در حال تازه‌سازی جدول" /> : null}
      </Box>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table aria-label={title} dir="rtl" size="small" sx={{ minWidth: 1260 }}>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={allOnPageSelected}
                  indeterminate={someOnPageSelected}
                  slotProps={{ input: { "aria-label": "انتخاب همه کاربران این صفحه" } }}
                  onChange={() => onTogglePage(pageIds)}
                />
              </TableCell>
              <TableCell>ردیف</TableCell>
              <TableCell>نام کاربری</TableCell>
              <TableCell>
                <SortableHeading
                  activeField={sortBy}
                  direction={sortDirection}
                  field="displayName"
                  label="مشخصات کاربر"
                  onSort={onSort}
                />
              </TableCell>
              <TableCell>نوع کاربر</TableCell>
              <TableCell>هویت</TableCell>
              <TableCell>شناسه / کد ملی</TableCell>
              <TableCell>نحوه ثبت‌نام</TableCell>
              <TableCell>ایمیل</TableCell>
              <TableCell>تلفن همراه</TableCell>
              <TableCell>
                <SortableHeading
                  activeField={sortBy}
                  direction={sortDirection}
                  field="approvalStatus"
                  label="وضعیت تأیید"
                  onSort={onSort}
                />
              </TableCell>
              <TableCell>
                <SortableHeading
                  activeField={sortBy}
                  direction={sortDirection}
                  field="accountStatus"
                  label="وضعیت"
                  onSort={onSort}
                />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading
              ? Array.from({ length: 6 }, (_, index) => (
                  <TableRow key={`skeleton-${String(index)}`}>
                    {Array.from({ length: 12 }, (_, cellIndex) => (
                      <TableCell key={`skeleton-cell-${String(cellIndex)}`}>
                        <Skeleton width={cellIndex % 3 === 0 ? 54 : 92} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : null}
            {!isLoading && error ? (
              <TableRow>
                <TableCell colSpan={12} sx={{ py: 4 }}>
                  <Alert
                    action={
                      <Button color="inherit" onClick={onRefresh} startIcon={<RefreshOutlined />}>
                        تلاش دوباره
                      </Button>
                    }
                    severity="error"
                  >
                    {error.message}
                  </Alert>
                </TableCell>
              </TableRow>
            ) : null}
            {!isLoading && !error && users.length === 0 ? (
              <TableRow>
                <TableCell align="center" colSpan={12} sx={{ py: 7 }}>
                  <Typography sx={{ fontWeight: 750 }}>کاربری مطابق این شرایط پیدا نشد</Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.5 }} variant="body2">
                    عبارت جست‌وجو یا فیلتر انتخابی را تغییر دهید.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : null}
            {!isLoading && !error
              ? users.map((user, rowIndex) => {
                  const selected = selectedIds.has(user.id);
                  return (
                    <TableRow
                      hover
                      key={user.id}
                      selected={selected}
                      sx={{ "&:nth-of-type(even)": { bgcolor: "action.hover" } }}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={selected}
                          slotProps={{ input: { "aria-label": `انتخاب ${user.displayName}` } }}
                          onChange={() => onToggleUser(user.id)}
                        />
                      </TableCell>
                      <TableCell>{formatRowNumber(page, pageSize, rowIndex)}</TableCell>
                      <TableCell>
                        <EllipsisText ltr>{user.username}</EllipsisText>
                      </TableCell>
                      <TableCell>
                        <EllipsisText>{user.displayName}</EllipsisText>
                        <Typography color="text.secondary" variant="caption">
                          {profileKindLabels[user.profileKind]}
                        </Typography>
                      </TableCell>
                      <TableCell>{userTypeLabels[user.userType]}</TableCell>
                      <TableCell>{identityTypeLabels[user.identityType]}</TableCell>
                      <TableCell>
                        <EllipsisText ltr>{user.nationalId}</EllipsisText>
                      </TableCell>
                      <TableCell>{registrationSourceLabels[user.registrationSource]}</TableCell>
                      <TableCell>
                        <EllipsisText ltr>{user.email}</EllipsisText>
                      </TableCell>
                      <TableCell>
                        <EllipsisText ltr>{user.mobile}</EllipsisText>
                      </TableCell>
                      <TableCell>
                        <ApprovalBadge status={user.approvalStatus} />
                      </TableCell>
                      <TableCell>
                        <AccountBadge status={user.accountStatus} />
                      </TableCell>
                    </TableRow>
                  );
                })
              : null}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        dir="rtl"
        sx={{
          display: "flex",
          minHeight: 42,
          px: 1,
          py: 0.5,
          alignItems: "center",
          justifyContent: "center",
          overflowX: "auto",
        }}
      >
        <Pagination
          color="primary"
          count={pageCount}
          disabled={total === 0}
          getItemAriaLabel={(type, itemPage, selected) => {
            if (type === "page") {
              const pageLabel = new Intl.NumberFormat("fa-IR").format(itemPage ?? 1);
              return selected ? `صفحه ${pageLabel}، صفحه فعلی` : `رفتن به صفحه ${pageLabel}`;
            }
            if (type === "start-ellipsis" || type === "end-ellipsis") {
              return "صفحات بیشتر";
            }
            const labels = {
              first: "رفتن به صفحه اول",
              last: "رفتن به صفحه آخر",
              next: "رفتن به صفحه بعد",
              previous: "رفتن به صفحه قبل",
            };
            return labels[type];
          }}
          onChange={(_, nextPage) => onPageChange(nextPage - 1)}
          page={visiblePage}
          shape="rounded"
          siblingCount={2}
          size="small"
          sx={{
            "& .MuiPagination-ul": { flexWrap: "nowrap" },
            "& .MuiPaginationItem-root": {
              minWidth: 30,
              height: 30,
              mx: 0.25,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              fontVariantNumeric: "tabular-nums",
            },
            "& .MuiPaginationItem-ellipsis": {
              borderColor: "transparent",
              bgcolor: "transparent",
            },
            "& .Mui-selected": {
              borderColor: "primary.main",
              color: "primary.main",
              bgcolor: "action.selected",
              fontWeight: 800,
            },
          }}
          variant="outlined"
        />
      </Box>
      {actions}
    </Paper>
  );
}
