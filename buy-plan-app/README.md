# Buy Plan App

A simple Angular application with a "Buy Plan" form that collects user information for purchasing a mobile plan.

## Features

- **Buy Plan Form** with the following fields:
  - Name (required)
  - SIM Type: Physical or eSIM (required)
  - Number Type: New Number or Port Existing (required)
  - Plan ID (required)
- Form validation
- Local data storage (in component variable)
- Modern, responsive UI design

## Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

## Installation

1. Navigate to the project directory:
   ```bash
   cd buy-plan-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:4200
   ```

The application will automatically redirect to the `/buy-plan` route and display the form.

## Form Submission

When you click the "Buy Plan" button:
- Form data is validated
- If valid, data is stored locally in the component variable
- Data is displayed below the form
- Data is logged to the browser console

## Project Structure

```
buy-plan-app/
├── src/
│   ├── app/
│   │   ├── buy-plan/
│   │   │   └── buy-plan.component.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
└── tsconfig.app.json
```

## Technologies Used

- Angular 17 (standalone components)
- Reactive Forms
- TypeScript
- CSS3 with modern styling
- Angular Router