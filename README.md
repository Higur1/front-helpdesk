# Helpdesk

[![CI](https://github.com/Higur1/front-helpdesk/actions/workflows/ci.yml/badge.svg)](https://github.com/Higur1/front-helpdesk/actions/workflows/ci.yml)
![Angular](https://img.shields.io/badge/Angular-12-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.2-3178C6?logo=typescript&logoColor=white)
![Angular Material](https://img.shields.io/badge/Angular%20Material-12-757575?logo=angular&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-6-B7178C?logo=reactivex&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)
![Node](https://img.shields.io/badge/Node-16-339933?logo=node.js&logoColor=white)
![Jest](https://img.shields.io/badge/Tests-Jest-C21325?logo=jest&logoColor=white)

Angular frontend for a helpdesk system used to open, assign and follow up on support tickets. It consumes the REST API from [backend-helpdesk](https://github.com/Higur1/backend-helpdesk), a Spring Boot service with JWT authentication and role based access for admins, technicians and customers.

## Features

- Login with JWT, protected routes and automatic token handling on every request
- Customers: create, list, update and delete
- Technicians: create, list, update and delete
- Tickets: open, edit, list and read, with priority, status and assignment to a technician
- Forms with CPF and phone masks and validation feedback
- Toast notifications for success and error messages
- Material Design interface with a side navigation layout

## Tech stack

| Technology | Version | What it does here |
|---|---|---|
| Angular | 12 | Framework behind the whole application: components, routing, forms and dependency injection |
| TypeScript | 4.2 | Typed language the code is written in, with interfaces for customers, technicians, tickets and credentials |
| Angular Material | 12 | Ready made Material Design components such as tables, forms, buttons, menus and dialogs |
| Angular CDK | 12 | Lower level building blocks that Material components are built on |
| RxJS | 6 | Handles the asynchronous flow of HTTP calls through observables |
| @auth0/angular-jwt | 5 | Reads the JWT on the client to check whether the session is still valid |
| ngx-mask | 12 | Input masks for CPF and phone fields in the forms |
| ngx-toastr | 14 | Toast notifications shown after create, update, delete and login actions |
| Zone.js | 0.11 | Change detection support used by Angular |

The build runs on Node 16, the version that matches Angular 12, and GitHub Actions runs the tests and builds the project on every push and pull request.

## How authentication works

1. The login screen sends the credentials to `POST /login` on the API.
2. The API answers with a JWT in the `Authorization` header, and the app stores it in `localStorage`.
3. An HTTP interceptor adds the token to every following request.
4. A route guard checks the token before opening any internal screen and sends the user back to login when it is missing or expired.
5. Logout clears the stored token and returns to the login screen.

## Routes

| Route | Screen |
|---|---|
| `/login` | Login |
| `/home` | Home |
| `/customers` | Customer list |
| `/customers/create` | New customer |
| `/customers/update/:id` | Edit customer |
| `/customers/delete/:id` | Delete customer |
| `/technicians` | Technician list |
| `/technicians/create` | New technician |
| `/technicians/update/:id` | Edit technician |
| `/technicians/delete/:id` | Delete technician |
| `/tickets` | Ticket list |
| `/tickets/create` | New ticket |
| `/tickets/update/:id` | Edit ticket |
| `/tickets/read/:id` | Ticket details |

Every route except `/login` sits behind the auth guard.

## Getting started

You need Node 16 and the backend running, by default at `http://localhost:8080`. Setup instructions for the API are in the [backend-helpdesk](https://github.com/Higur1/backend-helpdesk) repository.

```bash
git clone https://github.com/Higur1/front-helpdesk.git
cd front-helpdesk
npm install
npm start
```

The app runs at `http://localhost:4200`.

To build for production:

```bash
npm run build
```

### API address

The API base URL lives in the environment files, in the `apiUrl` field:

- `src/environments/environment.ts` for development
- `src/environments/environment.prod.ts` for the production build

Change it there if the backend runs on another host or port. The services read it through `src/app/config/api.config.ts`, so nothing else needs to change.

## Project structure

```
src/app
├── auth/           Route guard that protects the internal screens
├── components/     Screens for customers, technicians, tickets, home, login and navigation
├── config/         API base URL configuration
├── interceptors/   HTTP interceptor that attaches the JWT to requests
├── models/         TypeScript interfaces for the API payloads
└── services/       One service per resource, holding the HTTP calls
```

Components talk to services, services talk to the API. No component builds URLs or handles the token on its own.

## Tests

Unit tests run with Jest and ts-jest, covering the parts that carry behavior: the four services, the auth guard and the HTTP interceptor. That includes the login request, token storage, session expiry, logout clearing the token, the guard redirecting to login and the interceptor attaching the bearer token.

```bash
npm test
```

## Screenshots

### Home

![Home](src/assets/img/home-page.png)

### Customer list

![Customer list](src/assets/img/customer-list.png)

### New ticket

![New ticket](src/assets/img/new-ticket.png)

### Ticket list

![Ticket list](src/assets/img/ticket-list.png)

### Technician list

![Technician list](src/assets/img/technician-list.png)

### New technician

![New technician](src/assets/img/new-technician.png)

## Related repository

- [backend-helpdesk](https://github.com/Higur1/backend-helpdesk): Spring Boot REST API with JWT auth, role based access and 233 tests with 95% coverage

## Author

**Higor Amaral Hungria**, backend developer focused on Java and Spring Boot.

- GitHub: [github.com/Higur1](https://github.com/Higur1)
- LinkedIn: [linkedin.com/in/higorhungria](https://www.linkedin.com/in/higorhungria)
