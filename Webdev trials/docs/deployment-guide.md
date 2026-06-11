# Arenangor Manual Deployment Guide

This project has a front end and a back end. Because it uses API routes such as `/api/facilities`, `/api/login`, and `/api/bookings`, it should be hosted as a Node.js web service.

Recommended host: Render.

Netlify drag-and-drop is only suitable for static HTML/CSS/JS. It will not run the current Node.js backend unless the backend is converted to serverless functions.

## Option A: Deploy to Render Without Using CMD or PowerShell

### 1. Upload the Project to GitHub

You can do this from the GitHub website:

1. Go to `https://github.com`.
2. Log in or create an account.
3. Click **New repository**.
4. Repository name: `arenangor-booking-website`.
5. Choose **Public** or **Private**.
6. Click **Create repository**.
7. Click **uploading an existing file**.
8. Drag these project files/folders into GitHub:
   - `public`
   - `server`
   - `data`
   - `database`
   - `docs`
   - `package.json`
   - `render.yaml`
   - `start-arenangor.ps1`
9. Click **Commit changes**.

### 2. Create a Render Web Service

1. Go to `https://render.com`.
2. Create an account or log in.
3. Open the Render Dashboard.
4. Click **New +**.
5. Choose **Web Service**.
6. Connect your GitHub account.
7. Select the `arenangor-booking-website` repository.

### 3. Render Settings

Use these settings:

| Setting | Value |
| --- | --- |
| Name | `arenangor-booking-website` |
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

Then click **Create Web Service**.

After deployment finishes, Render gives you a URL like:

```text
https://arenangor-booking-website.onrender.com
```

That is your hosted website link.

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Member | `member@arenangor.test` | `password` |
| Admin | `admin@arenangor.test` | `password` |

## Important Notes

The current project stores demo data in `data/arenangor-data.json`. This is acceptable for a final project demo, but a real production website should use a hosted database such as PostgreSQL or MySQL.

If your lecturer only requires front-end hosting, use Netlify and upload only the `public` folder. However, login, booking, and admin features will not work because those need the backend API.

