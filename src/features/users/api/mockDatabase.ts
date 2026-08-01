import { createSeedUsers } from "../data/users.seed";
import type { User } from "../model/user.types";

const STORAGE_KEY = "interview-users-db:v1";
const DATABASE_VERSION = 1;

interface StoredDatabase {
  version: number;
  users: User[];
}

let cachedUsers: User[] | null = null;

const cloneUser = (user: User): User => ({
  ...user,
  roles: [...user.roles],
  groups: [...user.groups],
  plans: [...user.plans],
});

const isStoredDatabase = (value: unknown): value is StoredDatabase => {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as Partial<StoredDatabase>;
  return (
    candidate.version === DATABASE_VERSION &&
    Array.isArray(candidate.users) &&
    candidate.users.every(
      (user) =>
        user &&
        typeof user === "object" &&
        typeof (user as Partial<User>).id === "string" &&
        typeof (user as Partial<User>).username === "string",
    )
  );
};

const persist = (users: User[]) => {
  const payload: StoredDatabase = { version: DATABASE_VERSION, users };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  cachedUsers = users.map(cloneUser);
};

const load = () => {
  if (cachedUsers) {
    return cachedUsers.map(cloneUser);
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: unknown = JSON.parse(stored);
      if (isStoredDatabase(parsed)) {
        cachedUsers = parsed.users.map(cloneUser);
        return cachedUsers.map(cloneUser);
      }
    }
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
  }

  const users = createSeedUsers();
  persist(users);
  return users.map(cloneUser);
};

export const mockDatabase = {
  getUsers: () => load(),
  replaceUsers: (users: User[]) => persist(users),
  reset: () => {
    const users = createSeedUsers();
    persist(users);
    return users.map(cloneUser);
  },
};
