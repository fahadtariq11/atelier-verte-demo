# Atelier Verte Next.js Project

Welcome! This guide will help you (even if you are not a developer) set up, run, and use this website project on your own computer.

---

## 1. What You Need

- **A computer** (Windows, Mac, or Linux)
- **Internet connection**
- **Node.js** (version 18 or higher)
  - Download from: https://nodejs.org/
- **A code editor** (optional, but recommended: [VS Code](https://code.visualstudio.com/))

---

## 2. Download the Project

- If you received a ZIP file:
  1. Unzip it to a folder (e.g., `atelier-verte-demo`).
- If you have a GitHub link:
  1. Click "Code" > "Download ZIP" or use `git clone <repo-url>` if you know how.

---

## 3. Install Dependencies

1. Open the folder in your file explorer.
2. **Right-click** inside the folder and choose **"Open in Terminal"** (or open a terminal/command prompt and `cd` to the folder).
3. Type:

   ```
   npm install
   ```

   This will download everything the project needs. It may take a few minutes.

---

## 4. Start the Website (Development Mode)

1. In the same terminal, type:

   ```
   npm run dev
   ```

2. Wait for the message that says something like:
   > Local: http://localhost:3000

3. Open your web browser and go to [http://localhost:3000](http://localhost:3000)

- The website should now be running on your computer!

---

## 5. Common Issues

- **Port already in use**: If you see an error about port 3000, close other apps using it or restart your computer.
- **Missing Node.js**: If `npm` is not recognized, install Node.js from [nodejs.org](https://nodejs.org/).
- **Permission errors**: Try running your terminal as administrator.

---

## 6. How to Stop the Website

- In the terminal where it's running, press `Ctrl + C`.

---

## 7. How to Edit Content

- All website content is in the `app/` and `components/` folders.
- You can open and edit text/images using a code editor like VS Code.
- For images, replace files in the `public/` folder.

---


## 8. Set Up Contact Form Email (Optional)

If you want the website's contact form to send emails, you need to add your email details securely:

### Step 1: Create a `.env.local` File

1. In the main project folder (`atelier-verte-demo`), create a new file named `.env.local` (with no extra extension).
2. Open this file in a text editor and add:

  ```
  EMAIL_USER=your-gmail@gmail.com
  EMAIL_PASS=your-app-password
  EMAIL_TO=recipient-email@example.com
  ```

  - `EMAIL_USER`: The Gmail address you want to send from.
  - `EMAIL_PASS`: The Gmail App Password (not your normal password). See below for how to generate it.
  - `EMAIL_TO`: The email address where you want to receive messages (can be your own or your client's).

### Step 2: Generate a Gmail App Password

1. Go to https://myaccount.google.com/security and sign in.
2. Make sure 2-Step Verification is ON.
3. After enabling 2-Step Verification, click on "App Passwords".
4. Choose "Mail" as the app, and "Other" for device (type a name like "Website").
5. Click "Generate" and copy the 16-character password Google gives you.
6. Paste this as `EMAIL_PASS` in your `.env.local` file.

**Never share your App Password or `.env.local` file.**

### Step 3: Restart the Server

After saving `.env.local`, stop the website (Ctrl+C in terminal) and run `npm run dev` again.

### Security Notes

- The `.env.local` file is private and never sent to website visitors or included in the public build.
- It is also ignored by Git, so it won't be uploaded to GitHub or shared.
- Never put sensitive info directly in your code files.

---

## 9. Need Help?

- If you get stuck, ask the person who gave you this project, or search for "how to run a Next.js project" on YouTube or Google.

---

**Enjoy your new website!**
