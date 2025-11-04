# Deployment Guide - Getting the SAT Tutor to Your Brother

## Option 1: GitHub Pages (RECOMMENDED - Free & Easy)

This will give your brother a URL like `https://yourusername.github.io/sat-tutor`

### Steps:

1. **Create GitHub Repository**
   - Go to https://github.com/new
   - Repository name: `sat-tutor`
   - Make it Public
   - Don't initialize with README (we already have files)
   - Click "Create repository"

2. **Push Your Code**
   ```bash
   cd /home/asmar/sat-tutor
   git add .
   git commit -m "Initial commit: SAT AI Tutor"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sat-tutor.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Click "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click "Save"
   - Wait 1-2 minutes

4. **Share the URL**
   - The URL will be: `https://YOUR_USERNAME.github.io/sat-tutor`
   - Send this link to your brother
   - He can bookmark it and use it anytime!

---

## Option 2: Netlify (Alternative Free Hosting)

Even easier than GitHub Pages!

### Steps:

1. **Drag & Drop Deploy**
   - Go to https://app.netlify.com/drop
   - Drag the entire `/home/asmar/sat-tutor` folder into the browser
   - Wait for upload to complete
   - You'll get a random URL like `https://random-name.netlify.app`

2. **Share the URL**
   - Copy the URL Netlify gives you
   - Send it to your brother
   - He can access it from anywhere!

**Pro tip**: You can claim the site and change the URL to something like `sat-tutor-brother.netlify.app`

---

## Option 3: Send Files Directly (Works but Less Convenient)

If your brother wants to run it locally on his computer:

### Steps:

1. **Create a ZIP file**
   ```bash
   cd /home/asmar
   zip -r sat-tutor.zip sat-tutor/
   ```

2. **Send the ZIP**
   - Upload to Google Drive, Dropbox, or WeTransfer
   - Or email it directly (file is small, ~50KB)
   - Share the link with your brother

3. **His Setup**
   - Download and unzip the folder
   - Double-click `index.html` to open in browser
   - Enter his API key when prompted
   - Start studying!

**Downside**: He needs to download files and can't access from multiple devices easily.

---

## Which Option Should You Choose?

| Option | Best For | Pros | Cons |
|--------|----------|------|------|
| **GitHub Pages** | Best overall | Free, permanent URL, professional | Requires GitHub account |
| **Netlify Drop** | Fastest | No account needed, instant | Random URL initially |
| **ZIP File** | Offline use | No hosting needed | Less convenient, single device |

**My Recommendation**: Use GitHub Pages or Netlify Drop. Your brother can access it from his phone, laptop, or any device with internet.

---

## After Deployment

### Getting an API Key (For Your Brother)

1. Go to https://console.anthropic.com/
2. Sign up with email
3. Get $5 free credit (enough for testing)
4. Copy API key (starts with `sk-ant-`)
5. Paste into the app when it asks

**Cost**:
- Free tier: $5 credit (covers ~100-500 questions)
- After that: ~$5-15 for intensive 5-day prep
- Much cheaper than SAT tutoring!

### Security Note

- The API key is stored only in the browser's local storage
- Each user needs their own API key
- If you want to give your brother a pre-configured version, you can:
  1. Get your own API key
  2. Open the app and enter it
  3. Check browser localStorage (F12 > Application > Local Storage)
  4. But he'll use YOUR API credits

**Better approach**: Have him get his own free API key (takes 2 minutes).

---

## Testing Before Sending

Before sharing with your brother:

1. Open the app in your browser
2. Enter an API key
3. Try generating a math question
4. Try getting a concept explanation
5. Check if everything works

This ensures he'll have a smooth experience!
