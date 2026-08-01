import PersonSearchOutlined from "@mui/icons-material/PersonSearchOutlined";
import PublishedWithChangesOutlined from "@mui/icons-material/PublishedWithChangesOutlined";
import { Alert, Backdrop, Button, CircularProgress, Divider, Snackbar, Stack } from "@mui/material";
import { lazy, Suspense, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { usersService } from "../api/users.service";
import { SelectionActionBar, type UserAction } from "../components/SelectionActionBar";
import { UserStatusFilter } from "../components/UserStatusFilter";
import { UsersTable } from "../components/UsersTable";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { usePendingUsersQuery, useUserMutations, useUsersQuery } from "../hooks/useUsers";
import type {
  AccountStatus,
  ApprovalStatus,
  SortDirection,
  User,
  UserInput,
  UserSortField,
} from "../model/user.types";

const UserFormDialog = lazy(() =>
  import("../components/dialogs/UserFormDialog").then((module) => ({
    default: module.UserFormDialog,
  })),
);
const UserDetailsDialog = lazy(() =>
  import("../components/dialogs/UserDetailsDialog").then((module) => ({
    default: module.UserDetailsDialog,
  })),
);
const DeleteUserDialog = lazy(() =>
  import("../components/dialogs/DeleteUserDialog").then((module) => ({
    default: module.DeleteUserDialog,
  })),
);
const StatusDialog = lazy(() =>
  import("../components/dialogs/StatusDialog").then((module) => ({
    default: module.StatusDialog,
  })),
);
const MockActionDialog = lazy(() =>
  import("../components/dialogs/MockActionDialog").then((module) => ({
    default: module.MockActionDialog,
  })),
);

type FormDialogState = { user: User | null } | null;
type StatusDialogState = { type: "approval" | "account"; users: User[] } | null;
type MockDialogState = { action: UserAction; user: User | null; selectedCount: number } | null;

function DialogLoadingFallback() {
  return (
    <Backdrop
      aria-label="در حال آماده‌سازی پنجره"
      open
      sx={{ color: "common.white", zIndex: (theme) => theme.zIndex.modal + 1 }}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}

export function UsersPage() {
  const [search, setSearch] = useState("");
  const [approvalStatus, setApprovalStatus] = useState<ApprovalStatus | "all">("all");
  const [page, setPage] = useState(0);
  const pageSize = 6;
  const [sortBy, setSortBy] = useState<UserSortField>("displayName");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());

  const [pendingSearch, setPendingSearch] = useState("");
  const [pendingPage, setPendingPage] = useState(0);
  const pendingPageSize = 6;
  const [pendingSelectedIds, setPendingSelectedIds] = useState<Set<string>>(() => new Set());

  const [formDialog, setFormDialog] = useState<FormDialogState>(null);
  const [detailsUser, setDetailsUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [statusDialog, setStatusDialog] = useState<StatusDialogState>(null);
  const [statusError, setStatusError] = useState("");
  const [mockDialog, setMockDialog] = useState<MockDialogState>(null);
  const [mockError, setMockError] = useState("");
  const [notice, setNotice] = useState("");

  const debouncedSearch = useDebouncedValue(search, 300);
  const debouncedPendingSearch = useDebouncedValue(pendingSearch, 300);
  const usersQuery = useUsersQuery({
    search: debouncedSearch,
    approvalStatus,
    page,
    pageSize,
    sortBy,
    sortDirection,
  });
  const pendingUsersQuery = usePendingUsersQuery({
    search: debouncedPendingSearch,
    page: pendingPage,
    pageSize: pendingPageSize,
  });
  const mutations = useUserMutations();

  const users = usersQuery.data?.items ?? [];
  const pendingUsers = pendingUsersQuery.data?.items ?? [];
  const selectedUsers = users.filter((user) => selectedIds.has(user.id));
  const selectedPendingUsers = pendingUsers.filter((user) => pendingSelectedIds.has(user.id));

  const changeSearch = (value: string) => {
    setSearch(value);
    setPage(0);
  };
  const changePendingSearch = (value: string) => {
    setPendingSearch(value);
    setPendingPage(0);
  };
  const changeApprovalStatus = (value: ApprovalStatus | "all") => {
    setApprovalStatus(value);
    setPage(0);
    setSelectedIds(new Set());
  };
  const changePage = (nextPage: number) => {
    setPage(nextPage);
    setSelectedIds(new Set());
  };
  const changePendingPage = (nextPage: number) => {
    setPendingPage(nextPage);
    setPendingSelectedIds(new Set());
  };
  const toggleSort = (field: UserSortField) => {
    if (sortBy === field) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortDirection("asc");
    }
    setPage(0);
  };
  const toggleId = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, id: string) => {
    setter((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const togglePageIds = (
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    ids: string[],
  ) => {
    setter((current) => {
      const next = new Set(current);
      const everySelected = ids.length > 0 && ids.every((id) => next.has(id));
      for (const id of ids) {
        if (everySelected) next.delete(id);
        else next.add(id);
      }
      return next;
    });
  };

  const handleAction = (action: UserAction) => {
    const user = selectedUsers[0] ?? null;
    if (action === "edit") {
      setFormDialog({ user });
    } else if (action === "details") {
      setDetailsUser(user);
    } else if (action === "delete") {
      setDeleteError("");
      setDeleteUser(user);
    } else if (action === "approval" || action === "account") {
      setStatusError("");
      setStatusDialog({ type: action, users: selectedUsers });
    } else {
      setMockError("");
      setMockDialog({ action, user, selectedCount: selectedUsers.length });
    }
  };

  const submitUser = async (input: UserInput) => {
    if (formDialog?.user) {
      await mutations.updateUser.mutateAsync({ id: formDialog.user.id, input });
      setNotice("اطلاعات کاربر با موفقیت ویرایش شد.");
    } else {
      await mutations.createUser.mutateAsync(input);
      setNotice("کاربر جدید با موفقیت ایجاد شد.");
    }
    setFormDialog(null);
    setSelectedIds(new Set());
  };

  const confirmDelete = async () => {
    if (!deleteUser) return;
    setDeleteError("");
    try {
      await mutations.deleteUser.mutateAsync(deleteUser.id);
      const shouldMoveBack = users.length === 1 && page > 0;
      if (shouldMoveBack) setPage((current) => current - 1);
      setSelectedIds(new Set());
      setDeleteUser(null);
      setNotice("کاربر از داده‌های نمونه حذف شد.");
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "حذف کاربر ناموفق بود.");
    }
  };

  const submitStatus = async (status: ApprovalStatus | Exclude<AccountStatus, "unassigned">) => {
    if (!statusDialog) return;
    setStatusError("");
    const ids = statusDialog.users.map((user) => user.id);
    try {
      if (statusDialog.type === "approval") {
        await mutations.updateApproval.mutateAsync({ ids, status: status as ApprovalStatus });
      } else {
        await mutations.updateAccount.mutateAsync({
          ids,
          status: status as Exclude<AccountStatus, "unassigned">,
        });
      }
      setSelectedIds(new Set());
      setPendingSelectedIds(new Set());
      setStatusDialog(null);
      setNotice("وضعیت کاربران با موفقیت به‌روزرسانی شد.");
    } catch (error) {
      setStatusError(error instanceof Error ? error.message : "ثبت وضعیت ناموفق بود.");
    }
  };

  const submitMockAction = async () => {
    setMockError("");
    try {
      await mutations.runAction.mutateAsync();
      setMockDialog(null);
      setNotice("عملیات نمایشی با موفقیت ثبت شد.");
    } catch (error) {
      setMockError(error instanceof Error ? error.message : "عملیات ناموفق بود.");
    }
  };

  const resetData = async () => {
    await mutations.resetData.mutateAsync();
    setSelectedIds(new Set());
    setPendingSelectedIds(new Set());
    setPage(0);
    setPendingPage(0);
    setNotice("داده‌های اولیه بازیابی شدند.");
  };

  const simulateError = () => {
    usersService.failNextRequest();
    void usersQuery.refetch();
  };

  const copyValue = (value: string) => {
    void navigator.clipboard.writeText(value);
    setNotice("مقدار در حافظه کپی شد.");
  };

  const pendingActionBar = (
    <Stack
      aria-label="عملیات کاربران در انتظار"
      direction="row"
      role="toolbar"
      spacing={0}
      sx={{ minHeight: 48, px: 1, bgcolor: "action.hover", alignItems: "center" }}
    >
      <Button
        disabled={selectedPendingUsers.length !== 1}
        onClick={() => setDetailsUser(selectedPendingUsers[0] ?? null)}
        startIcon={<PersonSearchOutlined />}
        sx={{ borderRadius: 0 }}
      >
        اطلاعات بیشتر
      </Button>
      <Divider flexItem orientation="vertical" sx={{ my: 0.75 }} />
      <Button
        disabled={selectedPendingUsers.length === 0}
        onClick={() => {
          setStatusError("");
          setStatusDialog({ type: "account", users: selectedPendingUsers });
        }}
        startIcon={<PublishedWithChangesOutlined />}
        sx={{ borderRadius: 0 }}
      >
        تعیین وضعیت کاربری
      </Button>
    </Stack>
  );

  return (
    <AppShell>
      <UserStatusFilter onChange={changeApprovalStatus} value={approvalStatus} />

      <UsersTable
        actions={<SelectionActionBar onAction={handleAction} selectedCount={selectedIds.size} />}
        error={usersQuery.error}
        isFetching={usersQuery.isFetching}
        isLoading={usersQuery.isLoading}
        onCreate={() => setFormDialog({ user: null })}
        onFailNext={simulateError}
        onPageChange={changePage}
        onRefresh={() => void usersQuery.refetch()}
        onReset={() => void resetData()}
        onSearchChange={changeSearch}
        onSort={toggleSort}
        onToolAction={(message) => setNotice(message)}
        onTogglePage={(ids) => togglePageIds(setSelectedIds, ids)}
        onToggleUser={(id) => toggleId(setSelectedIds, id)}
        page={page}
        pageSize={pageSize}
        search={search}
        selectedIds={selectedIds}
        sortBy={sortBy}
        sortDirection={sortDirection}
        title="اطلاعات کاربران"
        total={usersQuery.data?.total ?? 0}
        users={users}
      />

      <UsersTable
        actions={pendingActionBar}
        error={pendingUsersQuery.error}
        isFetching={pendingUsersQuery.isFetching}
        isLoading={pendingUsersQuery.isLoading}
        onPageChange={changePendingPage}
        onRefresh={() => void pendingUsersQuery.refetch()}
        onSearchChange={changePendingSearch}
        onTogglePage={(ids) => togglePageIds(setPendingSelectedIds, ids)}
        onToolAction={(message) => setNotice(message)}
        onToggleUser={(id) => toggleId(setPendingSelectedIds, id)}
        page={pendingPage}
        pageSize={pendingPageSize}
        search={pendingSearch}
        selectedIds={pendingSelectedIds}
        title="در انتظار تعیین وضعیت کاربری"
        total={pendingUsersQuery.data?.total ?? 0}
        users={pendingUsers}
      />

      <Suspense fallback={<DialogLoadingFallback />}>
        {formDialog ? (
          <UserFormDialog
            onClose={() => setFormDialog(null)}
            onSubmit={submitUser}
            open
            user={formDialog.user}
          />
        ) : null}
        {detailsUser ? (
          <UserDetailsDialog
            onClose={() => setDetailsUser(null)}
            onCopy={copyValue}
            open
            user={detailsUser}
          />
        ) : null}
        {deleteUser ? (
          <DeleteUserDialog
            error={deleteError}
            loading={mutations.deleteUser.isPending}
            onClose={() => setDeleteUser(null)}
            onConfirm={() => void confirmDelete()}
            open
            user={deleteUser}
          />
        ) : null}
        {statusDialog ? (
          <StatusDialog
            error={statusError}
            loading={mutations.updateApproval.isPending || mutations.updateAccount.isPending}
            onClose={() => setStatusDialog(null)}
            onSubmit={(status) => void submitStatus(status)}
            open
            selectedCount={statusDialog.users.length}
            type={statusDialog.type}
          />
        ) : null}
        {mockDialog ? (
          <MockActionDialog
            action={mockDialog.action}
            error={mockError}
            loading={mutations.runAction.isPending}
            onClose={() => setMockDialog(null)}
            onSubmit={() => void submitMockAction()}
            open
            selectedCount={mockDialog.selectedCount}
            user={mockDialog.user}
          />
        ) : null}
      </Suspense>

      <Snackbar
        anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        autoHideDuration={4000}
        onClose={() => setNotice("")}
        open={Boolean(notice)}
      >
        <Alert onClose={() => setNotice("")} severity="success" variant="filled">
          {notice}
        </Alert>
      </Snackbar>
    </AppShell>
  );
}
