# PetRoute CRM Mockup

Functional frontend-only mockup for **PetRoute**, a U.S. mobile dog grooming operations platform. The mockup is designed to demonstrate Version 1 flows before building a real backend.

## What is included

- React + TypeScript + Vite
- TailwindCSS
- React Router
- Lucide icons
- Recharts dashboards
- Mock data in `src/data/mockData.ts`
- localStorage persistence
- Role-based demo login
- No backend, no APIs, no database

## Screens included

1. Login by role
2. Operations dashboard
3. General schedule
4. Unit schedule by van / fixed location
5. Create appointment wizard
6. Change / cancel appointment flow
7. CRM client list
8. Client profile
9. Pet profile
10. Units settings
11. Services settings
12. Reports

## Business rules simulated

- ZIP-code based unit assignment
- Simultaneous management of vans and fixed locations
- Dog size pricing: small, medium and large
- Multi-pet discounts
- Large + small dog combination discount
- Teeth cleaning as a service
- Travel buffer for mobile vans
- 6-hour change/cancellation penalty
- Payment status simulation
- Demo data reset button

## Demo data included

- 5 clients
- 10 pets
- 3 units: 2 vans and 1 fixed location
- 15 appointments
- Editable services and pricing rules

## localStorage keys used

- `activeRole`
- `clients`
- `pets`
- `units`
- `appointments`
- `services`
- `settings`

## How to run locally on Windows

Open the project folder in Visual Studio Code. Make sure you are in the folder where `package.json` exists.

Use these commands in the VS Code terminal:

```powershell
node -v
npm.cmd -v
npm.cmd install
npm.cmd run dev
```

Then open the URL shown in the terminal. Usually:

```text
http://localhost:5173/
```

## If PowerShell blocks npm

If PowerShell shows a security restriction related to `npm.ps1`, use `npm.cmd` instead of `npm`:

```powershell
npm.cmd install
npm.cmd run dev
```

Optional one-time fix:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then type:

```powershell
Y
```

## If npm tries to use an internal proxy

This project does not include an `.npmrc` file and does not force any private registry.

To force the public npm registry on your computer:

```powershell
npm.cmd config set registry https://registry.npmjs.org/
npm.cmd config get registry
npm.cmd install --registry=https://registry.npmjs.org/
```

If you still see a URL like `packages.applied-caas-gateway.internal.api.openai.org`, the install is not being executed directly on your local computer. Run the commands from your local VS Code terminal after downloading and unzipping this project.

## Notes for developers

This is a visual and functional mockup. Data is intentionally stored in localStorage for demonstration purposes only. A production MVP would require authentication, backend services, a real database, payment integration, geocoding/route optimization, and administrative security controls.
