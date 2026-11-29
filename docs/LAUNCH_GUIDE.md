# The Forgotten Depths — Launch Guide

This guide explains how to launch the storefront in GitHub Codespaces and temporarily share it.

## 1. Open the Codespace
1. Open the [The Forgotten Depths repository](https://github.com/ragraystar-web/the-forgotten-depths).
2. Select **Code → Codespaces**.
3. Open your existing Codespace.
4. Wait for it to finish loading.

If the Codespace was stopped, the application servers must be started manually.

## 2. Start the Backend
Open Terminal 1 and run:

```bash
cd /workspaces/the-forgotten-depths/backend
node index.js
```

Keep the terminal running. The backend listens on port 3000.

## 3. Start the Frontend
Open Terminal 2 and run:

```bash
cd /workspaces/the-forgotten-depths/frontend
npm run dev
```

Keep the terminal running. Vite serves the frontend on port 5173.

## 4. Verify the Backend
Open Terminal 3 and run:

```bash
curl http://localhost:3000/api/health
```

A healthy API should return a response indicating that it is online.

## 5. Open the Storefront
1. Open the **Ports** tab.
2. Find port **5173**.
3. Open its forwarded address in your browser.

## 6. Share the Storefront
1. In the **Ports** tab, find port 5173.
2. Change its visibility to **Public**.
3. Copy the forwarded URL and share it.

Keep the Codespace and both application servers running while the website is being accessed. Port 3000 can remain private.

## 7. Stop the Application
Press **Ctrl + C** in the backend terminal and then in the frontend terminal. Stop the Codespace when finished.

## 8. Troubleshooting
- **Website unavailable:** Check that Vite is running and port 5173 is forwarded.
- **Books not loading:** Check that the backend is running and test `/api/health`.
- **Checkout failure:** Confirm both servers are running and check the backend terminal for errors.
- **Public link unavailable:** Check port 5173 visibility and whether the Codespace is still running.

## Project Information
- Frontend: React + Vite
- Backend: Node.js + Express
- Business logic: COBOL integration planned
- Payment processing: Simulated only
- Purpose: Programming 3 educational project