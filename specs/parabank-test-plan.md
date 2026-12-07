# ParaBank Basic Operations Test Plan

## Application Overview

Scope: browser-level coverage of ParaBank's customer access and core online-banking flows: navigation, registration, login, login recovery, account overview, opening accounts, transaction history, transfers, bill payments, profile maintenance, loan requests, and logout/session protection. Exploration of the supplied ParaBank URL confirmed the signed-out home page exposes Login, Forgot login info, Register, and service/contact navigation. Registration collects customer identity/address plus username/password; recovery asks for identifying profile data. A direct signed-out request to /overview.htm returned HTTP 500 with a generic internal-error message; retain this as a regression/security check and expect protected routes to deny access safely rather than return a server error. All state-changing scenarios must use a resettable isolated test customer and synthetic data; do not use shared customer accounts or real personal/financial data. Each scenario starts from a fresh browser context with the fixture state explicitly created or reset for that scenario.

## Test Scenarios

### 1. Signed-out access and customer setup

**Seed:** `tests/seed.spec.ts`

#### 1.1. PB-B01 — Signed-out home and public navigation

**File:** `tests/parabank/home-navigation.spec.js`

**Steps:**
  1. Start a fresh browser context and open the supplied ParaBank home URL.
    - expect: The ParaBank home page loads successfully and shows the Customer Login area.
  2. Inspect the signed-out controls and open Register, then return to the home page and open Forgot login info.
    - expect: Username, Password, Log In, Register, and Forgot login info controls are available.
    - expect: The registration and recovery pages load with their corresponding headings and forms.
  3. Open the Services and Customer Care pages, then return Home.
    - expect: Public navigation reaches the requested pages and Home returns to the signed-out landing page.

#### 1.2. PB-B02 — Registration required-field and confirmation validation

**File:** `tests/parabank/registration-validation.spec.js`

**Steps:**
  1. Start with a fresh signed-out context and open Register.
    - expect: The form exposes customer name, address, phone, SSN, username, password, and confirmation inputs.
  2. Submit the registration form empty.
    - expect: The form prevents account creation and shows clear validation for missing required data.
  3. Enter synthetic registration values with a password confirmation that does not match, then submit.
    - expect: The mismatch is explained, the customer is not created, and no authenticated session is established.

#### 1.3. PB-B03 — Register a new customer with unique synthetic data

**File:** `tests/parabank/register-customer.spec.js`

**Steps:**
  1. Start with an empty isolated test state. Open Register and enter synthetic customer details and a unique username/password.
    - expect: All registration fields accept the supplied valid values.
  2. Submit the registration form once.
    - expect: The application confirms successful registration and provides the supported next step (such as an authenticated welcome or login prompt).
    - expect: The created customer can authenticate, and exactly one customer is created for the unique username.

#### 1.4. PB-B04 — Sign in and sign out with a valid customer

**File:** `tests/parabank/login-valid.spec.js`

**Steps:**
  1. Provision a fresh isolated customer fixture with known credentials and open the home page.
    - expect: The signed-out login form is visible.
  2. Enter the fixture credentials and submit Log In.
    - expect: Authentication succeeds and customer-specific online-banking navigation is shown.
  3. Choose Log Out.
    - expect: The user returns to a signed-out state and protected customer data is no longer visible.

#### 1.5. PB-B05 — Reject invalid and incomplete login attempts

**File:** `tests/parabank/login-invalid.spec.js`

**Steps:**
  1. Start signed out with no active session and submit the login form with both fields empty.
    - expect: The form reports missing input or remains safely on the login page; no customer session is created.
  2. Submit an unknown username and incorrect password.
    - expect: A clear authentication failure is shown without revealing whether the username exists and without exposing account data.
  3. Attempt a valid customer route after the failed login.
    - expect: Protected customer information remains inaccessible.

#### 1.6. PB-B06 — Recover login information with valid and invalid profile data

**File:** `tests/parabank/login-recovery.spec.js`

**Steps:**
  1. Provision a fresh isolated customer fixture with known identity fields and open Forgot login info.
    - expect: The Customer Lookup page presents the identity/address fields needed for lookup.
  2. Submit the lookup form empty, then submit incorrect and partially matching profile values.
    - expect: Incomplete and non-matching lookups are handled with clear, safe feedback.
    - expect: Invalid lookups do not reveal another customer's credentials or create a login session.
  3. Submit the exact synthetic profile values associated with the fixture customer.
    - expect: The supported recovery response corresponds only to the fixture customer.
    - expect: Credentials or identifying response data are not placed in the URL or leaked to unrelated page content.

### 2. Core online banking operations

**Seed:** `tests/seed.spec.ts`

#### 2.1. PB-B07 — View the signed-in customer's accounts and balances

**File:** `tests/parabank/account-overview.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer that has at least two known accounts and known starting balances.
    - expect: Customer-specific navigation and account overview are available.
  2. Open Accounts Overview and inspect the account list.
    - expect: Each fixture account is listed exactly once with the correct account number, type, and starting balance.
    - expect: No account belonging to a different customer is shown.
  3. Open each account's activity/history view.
    - expect: The selected account's transactions and balance correspond to that account and the known fixture data.

#### 2.2. PB-B08 — Open a new account and verify it appears once

**File:** `tests/parabank/open-account.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer that has an eligible funding account.
    - expect: Open New Account is available and the form offers account type and funding-account selectors.
  2. Submit without selecting required values.
    - expect: Validation is shown and no new account is created.
  3. Select a supported account type and the fixture funding account, then submit once.
    - expect: A success response includes the new account number.
    - expect: The new account appears exactly once in Accounts Overview with the application's expected initial balance.

#### 2.3. PB-B09 — Inspect account transaction history

**File:** `tests/parabank/transaction-history.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer with known dated transactions and balances.
    - expect: The customer can open the account history/transaction view.
  2. Select an account and inspect its recent transactions and available search/filter controls.
    - expect: Only transactions for the selected account appear, with correct dates, descriptions, and amounts.
  3. Search using a known fixture date or amount and then use a value with no matching transaction.
    - expect: Matching records are returned for the requested filter; a no-match search shows an empty result without unrelated transactions.

#### 2.4. PB-B10 — Transfer funds between the customer's accounts

**File:** `tests/parabank/transfer-funds.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer who has two eligible accounts and known balances.
    - expect: Transfer Funds shows source and destination account selectors and an amount field.
  2. Submit with a missing account or amount, then with zero, negative, and greater-than-available amounts.
    - expect: Each invalid transfer is rejected with clear feedback and both account balances remain unchanged.
  3. Transfer a valid positive amount between the fixture accounts once.
    - expect: A success confirmation is shown.
    - expect: The source balance decreases and destination balance increases by exactly the transfer amount.
    - expect: A corresponding transaction is recorded for the transfer.

#### 2.5. PB-B11 — Pay a bill and verify account activity

**File:** `tests/parabank/bill-pay.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer and a funding account with sufficient funds.
    - expect: Bill Pay presents payee/contact details, payment amount, and a funding-account selection.
  2. Submit with required payee details missing and with an invalid amount or mismatched account confirmation where supported.
    - expect: Invalid payment submissions are rejected and the funding balance does not change.
  3. Submit one valid payment to a synthetic test payee using the fixture funding account.
    - expect: The payment confirmation identifies the intended payee and amount.
    - expect: The funding account is debited exactly once and its transaction history records the payment.

#### 2.6. PB-B12 — Update customer contact information

**File:** `tests/parabank/update-profile.spec.js`

**Steps:**
  1. Start with a fresh authenticated customer fixture and record its current profile values.
    - expect: Update Contact Info displays the fixture customer's current profile values.
  2. Submit with a required field missing, then submit valid synthetic changed contact details.
    - expect: Invalid values are rejected without changing the saved profile.
    - expect: Valid values are saved and displayed after revisiting or refreshing the profile page.

#### 2.7. PB-B13 — Submit a loan request

**File:** `tests/parabank/request-loan.spec.js`

**Steps:**
  1. Start with a fresh authenticated fixture customer and known eligible funding account.
    - expect: Request Loan exposes loan amount, down payment, and funding-account inputs.
  2. Submit incomplete, zero/negative, and otherwise invalid loan values.
    - expect: Invalid requests are rejected and no loan/account is created.
  3. Submit valid synthetic loan values once.
    - expect: The application returns a clear approved/denied result for the request.
    - expect: If approved, the loan/account details are correct and visible in the customer's accounts; if denied, no loan account or balance change is created.

#### 2.8. PB-B14 — Deny signed-out access to protected banking routes

**File:** `tests/parabank/protected-routes.spec.js`

**Steps:**
  1. Start with a fresh signed-out browser context and request Accounts Overview directly.
    - expect: The application denies access safely by redirecting to login or displaying an authentication-required message.
    - expect: The route does not return an HTTP 500 error or expose account/customer data.
  2. Repeat for another protected operation such as Transfer Funds, then sign in and log out.
    - expect: Protected operations remain inaccessible while signed out and become available only after authentication.
    - expect: After logout, revisiting a protected route does not reveal the prior customer's data.
