import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersService } from "../api/users.service";
import type { AccountStatus, ApprovalStatus, UserInput, UserQuery } from "../model/user.types";

const userKeys = {
  all: ["users"] as const,
  list: (query: UserQuery) => [...userKeys.all, "list", query] as const,
  pending: (query: Pick<UserQuery, "search" | "page" | "pageSize">) =>
    [...userKeys.all, "pending", query] as const,
};

export const useUsersQuery = (query: UserQuery) =>
  useQuery({
    queryKey: userKeys.list(query),
    queryFn: () => usersService.getUsers(query),
    placeholderData: keepPreviousData,
  });

export const usePendingUsersQuery = (query: Pick<UserQuery, "search" | "page" | "pageSize">) =>
  useQuery({
    queryKey: userKeys.pending(query),
    queryFn: () => usersService.getPendingUsers(query),
    placeholderData: keepPreviousData,
  });

export function useUserMutations() {
  const queryClient = useQueryClient();
  const invalidateUsers = () => queryClient.invalidateQueries({ queryKey: userKeys.all });

  const createUser = useMutation({
    mutationFn: (input: UserInput) => usersService.createUser(input),
    onSuccess: invalidateUsers,
  });
  const updateUser = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UserInput }) =>
      usersService.updateUser(id, input),
    onSuccess: invalidateUsers,
  });
  const deleteUser = useMutation({
    mutationFn: (id: string) => usersService.deleteUser(id),
    onSuccess: invalidateUsers,
  });
  const updateApproval = useMutation({
    mutationFn: ({ ids, status }: { ids: string[]; status: ApprovalStatus }) =>
      usersService.updateApprovalStatus(ids, status),
    onSuccess: invalidateUsers,
  });
  const updateAccount = useMutation({
    mutationFn: ({
      ids,
      status,
    }: {
      ids: string[];
      status: Exclude<AccountStatus, "unassigned">;
    }) => usersService.updateAccountStatus(ids, status),
    onSuccess: invalidateUsers,
  });
  const runAction = useMutation({ mutationFn: () => usersService.runAction() });
  const resetData = useMutation({
    mutationFn: () => usersService.reset(),
    onSuccess: invalidateUsers,
  });

  return {
    createUser,
    updateUser,
    deleteUser,
    updateApproval,
    updateAccount,
    runAction,
    resetData,
  };
}
