# Ratibi Full Stack Integration Plan

This plan outlines the steps to connect the existing Laravel backend with the React Native frontend, enabling real authentication, data fetching, and payroll operations.

## User Review Required

> [!IMPORTANT]
> The app URL will be set to `http://127.0.0.1:8000/api`. If you are running on a physical device, this might need to be changed to your local IP address (e.g., `http://192.168.1.XX:8000/api`).

## Proposed Changes

### 1. Infrastructure Setup
#### [MODIFY] [.env](file:///c:/Users/user/users/.env)
- Update `EXPO_PUBLIC_API_URL` to point to the local backend.

#### [MODIFY] [_layout.tsx](file:///c:/Users/user/users/app/_layout.tsx)
- Import `QueryClient` and `QueryClientProvider`.
- Wrap the main navigator with the provider to enable React Query hooks.

### 2. API Service Layer
#### [NEW] [ratibi.ts](file:///c:/Users/user/users/api/ratibi.ts)
- Define functions using the base Axios instance:
  - `sendOtp(phone)`
  - `verifyOtp(phone, code)`
  - `getDashboardStats()`
  - `getEmployees()`
  - `addEmployee(data)`
  - `getCards()`
  - `getTransactions()`

### 3. Screen Integration

#### [MODIFY] [AuthScreen.tsx](file:///c:/Users/user/users/screens/ratibi/AuthScreen.tsx)
- Use `useMutationData` for OTP operations.
- Save the `access_token` to `AsyncStorage` on success.
- Implement "Step 2" to actually verify and log in.

#### [MODIFY] [DashboardScreen.tsx](file:///c:/Users/user/users/screens/ratibi/DashboardScreen.tsx)
- Use `useQueryData` to fetch `/dashboard/stats`.
- Replace all mock totals (12,180.00, etc.) with dynamic data.

#### [MODIFY] [EmployeesScreen.tsx](file:///c:/Users/user/users/screens/ratibi/EmployeesScreen.tsx)
- Use `useQueryData` to fetch the employee list.
- Map backend data to the existing UI components.

#### [MODIFY] [AddEmployeeScreen.tsx](file:///c:/Users/user/users/screens/ratibi/AddEmployeeScreen.tsx)
- Implement `onSubmit` using `useMutationData`.
- Invalidate the `employees` query to refresh the list automatically.

## Open Questions
- Should I implement a "Me" query in `SplashScreen` to verify if the token is still valid and auto-login? (**Recommended**)

## Verification Plan

### Manual Verification
- **Login Flow**: Send OTP -> Verify -> Check if redirected to Dashboard.
- **Data Flow**: Verify that the Dashboard shows the seeded data (from the backend Seeder).
- **Creation Flow**: Add a new employee and check if they appear in the list.
- **Automation Flow**: Check if transactions appear after running `php artisan payroll:process`.
