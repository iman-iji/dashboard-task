# RTL User Management Dashboard

A frontend-only Persian user-management dashboard based on the supplied interview reference. The
application recreates the reference structure with neutral branding and synthetic data. It uses an
asynchronous local service to demonstrate loading, errors, create, update, delete, filtering,
sorting, pagination, selection, and modal workflows without a backend.

## Stack

- React 19 and strict TypeScript
- Vite
- Material UI with an Emotion RTL cache
- Formik and Yup
- TanStack Query
- Biome
- A locally bundled Vazirmatn variable font

No test, coverage, E2E, backend, MSW, Redux, or Zustand dependency is included in this interview
scope.

## Run locally

Requirements: Node.js and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:5173/users`.

Available checks:

```bash
pnpm lint
pnpm lint:fix
pnpm format
pnpm typecheck
pnpm build
pnpm preview
```

## Architecture

```text
src/
  app/                         providers and MUI theme
  components/layout/           application shell
  features/users/
    api/                       local database and async service
    components/                tables, filters, action bar and dialogs
    data/                      deterministic seed users
    hooks/                     queries, mutations and debounce
    model/                     types, labels, formatters and Yup validation
    pages/                     UsersPage orchestration
```

The page has two related tables rather than a generic table framework. Reusable behavior stays in
`UsersTable`, while `UsersPage` owns the distinct primary and pending-table state.

## Data and state flow

```text
MUI interaction
  -> Formik/Yup or table event
  -> TanStack Query query/mutation
  -> usersService Promise with a 650 ms delay
  -> versioned localStorage database
  -> query invalidation and refreshed UI
```

State ownership:

- TanStack Query: user records, loading, refreshing and request errors
- Formik: create/edit values, touched fields and validation errors
- React state: filters, pagination, selection, dialogs and snackbars
- localStorage: mock database and theme preference

Zustand is intentionally not used. The user collection behaves like server state and is isolated
behind an API-shaped service, making a future real HTTP implementation possible without rewriting
the table or forms.

## Mock service

The service exposes asynchronous equivalents of common API operations:

- `getUsers` — search, approval filter, sorting and pagination
- `getPendingUsers` — users awaiting account-status assignment
- `getUser`
- `createUser`
- `updateUser`
- `deleteUser`
- `updateApprovalStatus`
- `updateAccountStatus`
- `runAction` — supporting mock modal workflows
- `reset`

Data is stored under `interview-users-db:v1`. Invalid or incompatible stored data safely falls back
to the deterministic 48-user seed.

The bug icon in the primary table header forces the next request to fail, making the error and retry
state reviewable. The reset icon restores the original seed data.

## Form validation

The reusable `UserFormDialog` supports both create and update modes. Its Yup schema demonstrates:

- required and trimmed strings
- a constrained Latin username
- Iranian individual national-code checksum validation
- 11-digit legal identity validation
- Iranian mobile-number validation
- email validation
- URL validation
- non-negative decimal-number validation through the mock credit field

Persian and Arabic digits are normalized before persistence.

## Functional actions

The following actions update the local database:

- Create user
- Edit user
- Delete user
- Change approval status for one or more selected users
- Change account status for one or more selected users
- Assign a status from the pending table, removing that user from the pending results

Groups, roles, plans, password reset, login history, and gateway controls open realistic mock
Material UI dialogs. They demonstrate selection constraints, loading feedback, failure retention,
and success snackbars without pretending to call a real external system.

## RTL and interface decisions

- The document uses `lang="fa"` and `dir="rtl"`.
- MUI uses `direction: rtl` and an Emotion cache configured with `stylis-plugin-rtl`.
- Emails, usernames, phone numbers, links, and identifiers are isolated as LTR values.
- The reference teal, pale canvas, and green/red/amber statuses are defined in the MUI theme.
- The light theme is the default to match the reference; the theme toggle persists either mode.
- The desktop utility rail collapses on smaller screens.
- Tables keep their required columns and scroll inside their container on narrow screens.
- Dialogs use MUI focus management, controls have visible focus states, and status is communicated
  with text as well as color.

## Assumptions and scope

- All names, identifiers, domains, IP addresses, gateways, roles, groups, and plans are fictional.
- The `credit` field was added only to showcase decimal-number Yup validation.
- Authentication, authorization, real password reset, notifications, external gateways, and a
  production backend are outside this frontend-only exercise.
- Browser tests and unit-test infrastructure are intentionally excluded at the requested scope.
