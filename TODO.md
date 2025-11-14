# TODO: Add Authentication and Product Display Pages

## Authentication System
- [x] Create AuthContext (`hooks/auth-context.tsx`) to manage user authentication state (customer/admin, isAuthenticated)
- [x] Create LoginScreen (`components/LoginScreen.tsx`) with options to login as customer or admin
- [x] Modify Root Layout (`app/_layout.tsx`) to show LoginScreen if not authenticated

## Product Display Pages
- [x] Create Admin Products Page (`app/(tabs)/admin-products.tsx`) to display all products added by admin with edit/delete options
- [x] Create Customer Products Page (`app/(tabs)/customer-products.tsx`) as dedicated product display for customers

## Navigation Updates
- [x] Update Tab Layout (`app/(tabs)/_layout.tsx`) to conditionally show tabs based on user type
- [x] Add Navigation from admin dashboard to products page (`app/(tabs)/admin.tsx`)

## Testing
- [ ] Test authentication flow
- [ ] Test product display pages
- [ ] Ensure proper navigation
