# Requirements Analysis Questions

## Q1. [Data] Should the app start with sample suppliers, or empty?

- A. Start empty; you add suppliers yourself (simplest, matches "no hard-coded records")
- B. Start with a few sample suppliers loaded at backend startup, to make demos easier
- C. Empty by default, with an optional switch to load sample data
- X. Other (please specify)

[Answer]:A

## Q2. [Validation] How should phone numbers be validated?

- A. Optional, no format check (any text)
- B. Optional, but if given it must look like a phone number (digits, spaces, +, -, parentheses; 5 to 20 characters)
- X. Other (please specify)

[Answer]:A

## Q3. [Validation] Should fields have maximum lengths?

- A. Yes: company name 100, contact name 100, email 254, phone 20, address 300, category 50 characters
- B. No limits
- X. Other (please specify)

[Answer]:A

## Q4. [Validation] How should spaces around text and duplicate names be handled?

- A. Trim leading and trailing spaces on all fields; a company name made only of spaces counts as empty; the duplicate check also applies when editing (a supplier may keep its own name)
- B. Keep text exactly as typed; duplicate check only when adding
- X. Other (please specify)

[Answer]:A

## Q5. [List] In what order should the list appear?

- A. Company name, A to Z, by default
- B. Newest first (by created time)
- C. Clickable column headers to sort by name, category, status or updated time
- X. Other (please specify)

[Answer]:A

## Q6. [Search] How should search and the status filter behave?

- A. Search is case-insensitive "contains" and applies as you type; the status filter applies immediately; both combine
- B. Search runs only when you press a Search button; status filter applies immediately; both combine
- X. Other (please specify)

[Answer]:B

## Q7. [Errors] What should the user see if the backend cannot be reached, or a supplier was already deleted?

- A. A clear failure message with a Retry option on the list; for a missing supplier, a "Supplier not found" message with a link back to the list
- B. A generic error banner only
- X. Other (please specify)

[Answer]:A

## Q8. [Quality] Are there performance or browser targets?

- A. No hard targets: current Chrome or Edge, and list and search should feel instant for up to about 1,000 suppliers
- B. Specific targets (state them)
- X. Other (please specify)

[Answer]:A

## Consolidated Summary Confirmation

- Looks correct
- Request changes

[Answer]: Looks correct
