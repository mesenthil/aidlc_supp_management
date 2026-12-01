# Intent Statement: Supplier Management MVP

## Problem Statement

- A small, working web application is needed that lets users maintain supplier records and review supplier status. [desc]
- The application is a prototype, built to explore the AI-DLC workflow, and must be easy to run locally. [desc] [Q3]

## Target Customer

- The user is a single demo user exploring the AI-DLC workflow. [Q1]
- That user adds, views, updates, deletes and searches supplier details, and filters suppliers by status. [desc]

## Success Metrics

- Every listed operation (list, search, filter, add, view, edit, delete) works through the UI against the API, locally. [Q2]
- Required fields are validated and useful error messages are shown. [desc]
- Loading, empty, success and failure states are shown. [desc]
- Frontend and backend start locally using documented commands. [desc]
- The README states that data resets when the backend restarts. [desc] [Q4]
- Automated tests cover the main API operations and important UI behavior. [desc]

## Initiative Trigger

- The trigger is a prototype to explore the AI-DLC workflow. [Q3]

## Initial Scope Signal

- Workflow-selected scope: `mvp` (workflow-selected). [scope]
- Confirmed product boundary: supplier records hold company name, contact name, email, phone, address, category, status (Pending, Active, Inactive), a backend-generated ID, and created and last-updated timestamps, with no country field. [Q5]
- Company name and email are required. Email format is validated and duplicate company names are rejected, case-insensitively. [Q6] [Q7]
- Category is free text, and new suppliers default to Pending (editable). [Q8]
- Delete is permanent, after an explicit confirmation dialog. [Q9]
- Search matches company name, contact name, email and category. A status filter is available. There is no pagination. [Q10]
- The UI uses separate routed views (list, detail, add/edit form). Local prerequisites are Node.js 20+ and Python 3.11+. [Q11]
- Supplier data is held in memory and is lost when the backend restarts. [Q4]
- What this first version leaves out beyond the above is not yet defined. [Q12]

## Assumptions & Open Questions

- Assumption: the answer "No need of approval" means no extra approval or reporting is needed from you beyond the workflow's own approval gates. [assumption]
