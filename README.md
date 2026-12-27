# E-Commerce Frontend

A storefront for the [E-Commerce API](https://github.com/IlyaBielov/E-Commerce-API), an Express and MongoDB backend maintained in a separate repository.

**Project status** — Planning. This repository contains documentation and Git configuration. The React application and npm scripts are still to come.

## Roadmap

- [ ] Browse products with search, pagination, and shareable filter and sort settings.
- [ ] Register, sign in, and manage a customer profile.
- [ ] Save favorites and manage a shopping cart.
- [ ] Submit product reviews and update the interface while the request is pending.
- [ ] Add role-based access to product administration.

## Planned stack

| Area | Tools |
| --- | --- |
| UI and build | React 19, TypeScript, Vite, Tailwind CSS |
| Routing and server data | React Router, TanStack Query |
| Forms and validation | React Hook Form, Zod |
| Testing | Vitest, React Testing Library, Playwright |

## Local setup

Clone the two repositories into sibling directories from the same parent folder.

```sh
git clone https://github.com/IlyaBielov/E-Commerce-Frontend.git client
git clone https://github.com/IlyaBielov/E-Commerce-API.git server
```

Follow the [API setup guide](https://github.com/IlyaBielov/E-Commerce-API#readme) to configure and start the backend. With the default port, you can check the public catalog without signing in.

```sh
curl --fail http://localhost:5000/api/v1/products
```

Keep database credentials and token signing secrets in the server environment. Values exposed to the browser are public.
