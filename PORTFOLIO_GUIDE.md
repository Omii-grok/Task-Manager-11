# How to Upload to Portfolio & GitHub

Since you are applying for a Frontend Developer role, having your code on **GitHub** and a **Live Demo** is crucial.

## Part 1: Uploading to GitHub ( Source Code)

Since you might not have Git installed, here is the easiest way to do it correctly:

### Option A: The "Upload Files" Method (Easiest)
1.  **Log in to GitHub**: Go to [github.com](https://github.com) and sign in.
2.  **Create a New Repository**:
    *   Click the **+** icon in the top right -> **New repository**.
    *   Repository name: `task-manager-assignment`.
    *   Make it **Public**.
    *   Click **Create repository**.
3.  **Prepare your files**:
    *   I have already created a **Clean Zip** for you called `assignment_submission.zip`.
    *   **Extract/Unzip** this file to a new folder on your Desktop (e.g., `clean-assignment`).
    *   *Important*: Do NOT upload your original folder with `node_modules`. Use the clean files I prepared.
4.  **Upload**:
    *   In your new GitHub repo, click the link **"uploading an existing file"**.
    *   Drag and drop all the files from your `clean-assignment` folder into the browser.
    *   Commit changes.

### Option B: The "Professional" Method (Using Git)
*If you want to impress them, install Git.*
1.  Download and Install **Git for Windows**: [git-scm.com](https://git-scm.com/download/win).
2.  Open your project folder in Terminal.
3.  Run these commands:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/task-manager-assignment.git
    git push -u origin main
    ```

---

## Part 2: Deploying to Vercel (Live Portfolio Link)

To get a live link (e.g., `task-app.vercel.app`) to share in your portfolio:

1.  Go to [vercel.com](https://vercel.com) and Sign Up with GitHub.
2.  Click **"Add New..."** -> **Project**.
3.  Import your `task-manager-assignment` repository from GitHub.
4.  **Configuration**:
    *   Framework Preset: **Next.js**.
    *   Root Directory: Click "Edit" and select `client`.
    *   **Environment Variables**:
        *   Add `NEXT_PUBLIC_API_URL` = `https://your-backend-url.onrender.com/api` (See below).
5.  Click **Deploy**.

*Note: Since your backend is Express, Vercel only hosts the Frontend easily. For this specific assignment logs (backend logs), submitting the GitHub Link + The Zip file is usually enough.*

**Recommendation for this specific task:**
Just submit the **GitHub Link** (Part 1) and the **Zip File** I generated. That meets all the requirements.
