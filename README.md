# Sundaes on Demand

This project is a small React app for ordering ice cream, built while I was learning frontend testing with React Testing Library, Vitest, and Mock Service Worker (MSW). It helped me practice testing real user interactions, async UI behavior, and form validation.

## What I learned

While working on this project, I focused on:

- Writing tests with React Testing Library
- Testing user interactions such as clicks, typing, and form submission
- Checking UI updates and conditional rendering
- Using Vitest as the test runner
- Mocking network requests with MSW
- Testing accessibility-friendly user flows

## Features

- Select scoops and toppings for an order
- View the live order summary and total price
- Confirm the order with a terms-and-conditions checkbox
- See a confirmation screen after completing the order

## Tech stack

- React
- Vite
- React Bootstrap
- React Testing Library
- Vitest
- MSW
- Jest DOM

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run the tests:

```bash
npm test
```

## Project structure

- src/pages - page components for ordering, summary, and confirmation
- src/contexts - shared order state
- src/tests - end-to-end style test coverage for the ordering flow
- src/mocks - mock server setup for API responses

## Notes

This app was created as part of my learning journey in testing. The main goal was not only to build a UI, but also to understand how to test it confidently and prevent regressions.
