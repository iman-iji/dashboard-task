import { normalizeDigits } from "../model/user.formatters";
import type {
  AccountStatus,
  ApprovalStatus,
  PaginatedUsers,
  User,
  UserInput,
  UserQuery,
} from "../model/user.types";
import { mockDatabase } from "./mockDatabase";

const REQUEST_DELAY_MS = 650;
let shouldFailNextRequest = false;

const waitForMockNetwork = async () => {
  await new Promise<void>((resolve) => window.setTimeout(resolve, REQUEST_DELAY_MS));
  if (shouldFailNextRequest) {
    shouldFailNextRequest = false;
    throw new Error("درخواست آزمایشی ناموفق بود. دوباره تلاش کنید.");
  }
};

const normalizeInput = (input: UserInput): UserInput => ({
  ...input,
  nationalId: normalizeDigits(input.nationalId.trim()),
  mobile: normalizeDigits(input.mobile.trim()),
  email: input.email.trim(),
  profileUrl: input.profileUrl.trim(),
  username: input.username.trim(),
  displayName: input.displayName.trim(),
});

const searchUsers = (users: User[], search: string) => {
  const normalizedSearch = normalizeDigits(search.trim().toLocaleLowerCase("fa"));
  if (!normalizedSearch) {
    return users;
  }

  return users.filter((user) =>
    [user.displayName, user.username, user.nationalId, user.email, user.mobile]
      .join(" ")
      .toLocaleLowerCase("fa")
      .includes(normalizedSearch),
  );
};

const sortUsers = (users: User[], query: UserQuery) =>
  [...users].sort((first, second) => {
    const comparison = String(first[query.sortBy]).localeCompare(
      String(second[query.sortBy]),
      "fa",
    );
    return query.sortDirection === "asc" ? comparison : -comparison;
  });

const paginate = (users: User[], page: number, pageSize: number): PaginatedUsers => ({
  items: users.slice(page * pageSize, page * pageSize + pageSize),
  total: users.length,
  page,
  pageSize,
});

const ensureUniqueUsername = (users: User[], username: string, ignoredUserId?: string) => {
  const exists = users.some(
    (user) => user.id !== ignoredUserId && user.username.toLowerCase() === username.toLowerCase(),
  );
  if (exists) {
    throw new Error("این نام کاربری قبلاً ثبت شده است.");
  }
};

export const usersService = {
  failNextRequest: () => {
    shouldFailNextRequest = true;
  },

  async getUsers(query: UserQuery): Promise<PaginatedUsers> {
    await waitForMockNetwork();
    const filteredByApproval = mockDatabase
      .getUsers()
      .filter(
        (user) => query.approvalStatus === "all" || user.approvalStatus === query.approvalStatus,
      );
    return paginate(
      sortUsers(searchUsers(filteredByApproval, query.search), query),
      query.page,
      query.pageSize,
    );
  },

  async getPendingUsers(query: Pick<UserQuery, "search" | "page" | "pageSize">) {
    await waitForMockNetwork();
    const pendingUsers = searchUsers(
      mockDatabase.getUsers().filter((user) => user.accountStatus === "unassigned"),
      query.search,
    );
    return paginate(pendingUsers, query.page, query.pageSize);
  },

  async getUser(id: string) {
    await waitForMockNetwork();
    const user = mockDatabase.getUsers().find((candidate) => candidate.id === id);
    if (!user) {
      throw new Error("کاربر پیدا نشد.");
    }
    return user;
  },

  async createUser(input: UserInput) {
    await waitForMockNetwork();
    const users = mockDatabase.getUsers();
    const normalized = normalizeInput(input);
    ensureUniqueUsername(users, normalized.username);
    const newUser: User = {
      ...normalized,
      id: crypto.randomUUID(),
      roles: ["کارشناس کاربران"],
      groups: [],
      plans: ["پایه"],
      gateway: null,
      createdAt: new Date().toISOString(),
      lastLoginAt: null,
    };
    mockDatabase.replaceUsers([newUser, ...users]);
    return newUser;
  },

  async updateUser(id: string, input: UserInput) {
    await waitForMockNetwork();
    const users = mockDatabase.getUsers();
    const normalized = normalizeInput(input);
    ensureUniqueUsername(users, normalized.username, id);
    let updatedUser: User | null = null;
    const nextUsers = users.map((user) => {
      if (user.id !== id) {
        return user;
      }
      updatedUser = { ...user, ...normalized };
      return updatedUser;
    });
    if (!updatedUser) {
      throw new Error("کاربر پیدا نشد.");
    }
    mockDatabase.replaceUsers(nextUsers);
    return updatedUser;
  },

  async deleteUser(id: string) {
    await waitForMockNetwork();
    const users = mockDatabase.getUsers();
    const nextUsers = users.filter((user) => user.id !== id);
    if (nextUsers.length === users.length) {
      throw new Error("کاربر پیدا نشد.");
    }
    mockDatabase.replaceUsers(nextUsers);
  },

  async updateApprovalStatus(ids: string[], status: ApprovalStatus) {
    await waitForMockNetwork();
    const idSet = new Set(ids);
    const nextUsers = mockDatabase
      .getUsers()
      .map((user) => (idSet.has(user.id) ? { ...user, approvalStatus: status } : user));
    mockDatabase.replaceUsers(nextUsers);
    return nextUsers.filter((user) => idSet.has(user.id));
  },

  async updateAccountStatus(ids: string[], status: Exclude<AccountStatus, "unassigned">) {
    await waitForMockNetwork();
    const idSet = new Set(ids);
    const nextUsers = mockDatabase
      .getUsers()
      .map((user) => (idSet.has(user.id) ? { ...user, accountStatus: status } : user));
    mockDatabase.replaceUsers(nextUsers);
    return nextUsers.filter((user) => idSet.has(user.id));
  },

  async runAction() {
    await waitForMockNetwork();
  },

  async reset() {
    await waitForMockNetwork();
    return mockDatabase.reset();
  },
};
