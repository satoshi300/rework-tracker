# Rework Tracker

> Work in progress. This project is currently being designed and developed. It is not finished or ready for production use.

Rework Tracker is a React portfolio project developed as part of a mentored learning programme. It helps organise repair and follow-up jobs, customer details, site addresses and appointment dates.

The project is being built incrementally to practise React, JavaScript, forms, routing and communication with a REST API. Features, data structures and the interface may change during development.

## Current functionality

- Display reworks with related customer and address details.
- Add, edit and delete reworks.
- Search by job number, customer name or address.
- Add, edit and delete customers, with confirmation and checks for assigned reworks.
- Add addresses and select a customer's default address.
- Automatically select the customer's address in the rework form.
- Parse Outlook calendar exports in iCalendar (`.ics`) format.
- Preview calendar events and display appointment times in Brisbane time.

## Features under development

Calendar import is experimental. Matching customers and addresses, avoiding duplicates, reviewing incomplete data and preparing imported records for the database are still being refined.

The current calendar workflow uses a local data file. It is not a live Microsoft Graph integration or automatic Outlook synchronisation. Import actions may write records to the local JSON database, so use test data while evaluating this feature.

## Technology

- React and JavaScript
- React Router
- JSON Server as a local mock REST API
- ical.js for calendar parsing
- CSS
- Create React App tooling

## Run locally

Install dependencies:

```bash
npm install
```

Start the mock API in one terminal:

```bash
npx json-server --watch ./db/db.json --port 3000
```

Keep it running, then start React in another terminal:

```bash
npm start
```

Accept the prompt to use another port when port 3000 is occupied. The React app will normally run at `http://localhost:3001`, while the API stays at `http://localhost:3000`.

The API provides three collections: `customers`, `addresses` and `reworks`. Each rework references related records through `customerId` and `addressId`.

### Calendar sample file

`src/calendarData.js` contains fictional demo events for testing calendar parsing and import. The calendar component reads this local sample directly; no Outlook account connection is required to try the demo. There is no need to create a separate calendar data file.

Use fictional names, addresses and job details for shared examples. Keep private calendar URLs and workplace data out of the repository.

## Build

```bash
npm run build
```

This checks that a production bundle can be generated. It does not mean the application or its experimental import workflow is complete.

## Next steps

- Complete and verify the calendar import workflow.
- Improve validation, error handling and duplicate detection.
- Improve the interface and responsive layout.
- Add further checks for the main user workflows.
