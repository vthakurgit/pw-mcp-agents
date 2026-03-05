# OrangeHRM Login Test Plan

## Application Overview

# OrangeHRM Login Test Plan

## Overview
Test plan to automate the Login page of https://opensource-demo.orangehrmlive.com. Covers happy path, negative cases, validation, navigation (forgot password, logout), session persistence, and security edge cases. Each scenario assumes a fresh browser state (cleared cookies/localStorage) and is independent. Tests are designed for Playwright automation and include clear steps, expected outcomes, assumptions, success criteria, and failure conditions.

## General Assumptions
- Tests start from a blank/fresh browser state (clear cookies, localStorage, sessionStorage).
- Tests are independent and can be run in any order.
- Valid credentials used in happy-path tests: Username: `Admin`, Password: `admin123`.

---

### Scenario 1: Login - Happy Path (valid credentials)
Assumptions: Fresh state; user is not already authenticated.
Steps:
1. Navigate to https://opensource-demo.orangehrmlive.com.
2. Verify the login form is visible.
3. Enter username `Admin` and password `admin123`.
4. Click the Login button.
Expected outcomes:
- User is authenticated and navigated to the dashboard.
- URL contains '/dashboard' or equivalent authenticated path.
- Dashboard header or user avatar is visible.
Success criteria: Dashboard UI loads and remains stable for 3+ seconds. Failure: Redirect to login or any server error.

---

### Scenario 2: Login - Invalid Password
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Enter username `Admin` and password `wrongpass`.
3. Click Login.
Expected outcomes:
- Authentication fails.
- An error message indicating invalid credentials appears.
- User remains on the login page; no authenticated UI present.
Failure: Any navigation to authenticated area or no visible error message.

---

### Scenario 3: Login - Invalid Username
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Enter username `no_such_user` and password `any`.
3. Click Login.
Expected outcomes:
- Authentication fails and appropriate error is shown.
- No authenticated UI is present.

---

### Scenario 4: Login - Empty Fields Validation
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Leave username and password empty and click Login.
3. Repeat: enter only username, click Login; enter only password, click Login.
Expected outcomes:
- Inline validation messages or a clear validation error appear for missing required fields.
- No navigation to authenticated area.

---

### Scenario 5: Login - Forgot Password Navigation
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Click the 'Forgot your password' link.
Expected outcomes:
- Browser navigates to the password reset/request page or shows a reset modal.
- Page contains an input for username/email and a submit/continue control.
- URL or page heading indicates password recovery flow.

---

### Scenario 6: Login - Session Persistence After Refresh
Assumptions: Fresh state.
Steps:
1. Login successfully (Admin/admin123).
2. Once on dashboard, refresh the page.
Expected outcomes:
- User remains authenticated after refresh.
- Dashboard/UI remains visible and does not require re-login.
Cleanup: Log out to clear session.

---

### Scenario 7: Login - Logout Ends Session
Assumptions: Fresh state.
Steps:
1. Login successfully (Admin/admin123).
2. Open user menu and click Logout.
Expected outcomes:
- User is redirected back to the login page.
- Attempting to go back to dashboard without re-login redirects to login or shows unauthorized.

---

### Scenario 8: Login - Long and Special-character Inputs
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Enter >500-character string and special characters into username and password fields, click Login.
Expected outcomes:
- Application handles the large input without crashing.
- No authentication succeeds for invalid long inputs.
- Error message shown or input properly handled/sanitized.

---

### Scenario 9: Login - Script Injection / XSS Attempt in Username
Assumptions: Fresh state.
Steps:
1. Navigate to login page.
2. Enter "<script>alert('x')</script>" into username and any password. Click Login.
Expected outcomes:
- No script execution or JS alert triggered by input.
- Input is treated as text and either sanitized or rejected with an error.
- No reflected XSS or DOM injection occurs.
Failure: Any execution of provided script payload.

---

## Test Data
- Valid credentials: `Admin` / `admin123`.
- Invalid credentials: `wrongpass`, `no_such_user`.
- Edge inputs: very long strings (500+ chars), special characters, HTML/script payloads.

## Success Criteria for Plan
- Each test is automated with stable selectors and explicit waits for key UI elements.
- Tests pass on at least one stable browser configuration (Chromium) in CI.
- Scenarios are independent and can be run in any order.

## Next Steps
- Convert these scenarios into Playwright spec files under `specs/login/`.
- Implement robust selectors and CI job to run the suite.


## Test Scenarios
