# Holi Soulmate Sketch - Google Sheet Integration

**Sheet ID:** `1BjvnJD1NUSPVVqq7x-arTJi8dl52G4ga1LqpB1zF90s`  
**Sheet name:** Holi Soulmate Sketch

---

## Data Not Appearing? Follow These Steps

### Step 1: Create Apps Script FROM Your Sheet

1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1BjvnJD1NUSPVVqq7x-arTJi8dl52G4ga1LqpB1zF90s/edit
2. **Extensions** → **Apps Script**
3. Delete any existing code and paste the contents of `google-apps-script/Code.gs`
4. **File** → **Save**

### Step 2: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon → **Web app**
3. **Execute as:** Me (your email)
4. **Who has access:** Anyone
5. Click **Deploy**
6. **Authorize** when prompted (choose your Google account, allow access)
7. **Copy the Web app URL**

### Step 3: Add URL to config.js

```javascript
window.SHEET_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
```

### Step 4: Test Your URL Manually

Open this URL in your browser (replace with your actual script URL):
```
https://script.google.com/macros/s/YOUR_ID/exec?fullname=Test&email=test@test.com&phone=123&dob=01/01/1990&pob=Mumbai&gender=female&amount=489&orderId=%2367890
```

If it works, you'll see `{"success":true,"orderId":"#67890","amount":489}` and a new row in your sheet. If you see an error, the script needs fixing.

### Step 5: Redeploy After Code Changes

1. **Deploy** → **Manage deployments**
2. Pencil icon → **Version** → **New version** → **Deploy**

---

## Setup Guide

### 1. Google Sheet Setup

1. Open your **Holi Soulmate Sketch** Google Sheet
2. Ensure the first row has these column headers (in order):
   - **A:** Date & Time
   - **B:** Full Name
   - **C:** Email Address
   - **D:** Phone Number
   - **E:** Date of Birth
   - **F:** Place of Birth
   - **G:** Gender
   - **H:** Order ID
   - **I:** Payment Status
   - **J:** Amount

### 2. Google Apps Script Deployment

1. In your Google Sheet: **Extensions** → **Apps Script**
2. Delete any existing code in `Code.gs`
3. Copy the contents of `google-apps-script/Code.gs` and paste it
4. **File** → **Save** (or Ctrl+S)
5. Click **Deploy** → **New deployment**
6. Click the gear icon ⚙️ → **Web app**
7. Set:
   - **Description:** Form submission handler
   - **Execute as:** Me
   - **Who has access:** Anyone
8. Click **Deploy**
9. **Authorize** the app when prompted (choose your Google account)
10. **Copy the Web app URL** (looks like `https://script.google.com/macros/s/.../exec`)

### 3. Add URL to Your Project

1. Open `config.js` in your project
2. Paste your Web app URL:
   ```javascript
   window.SHEET_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
   ```
3. Save the file

### 4. Host Your Site

- The form must be served over **HTTPS** (or localhost) for the fetch to work
- File:// URLs may have CORS restrictions
- Use a hosting service (Netlify, Vercel, GitHub Pages) or a local server

---

## What Gets Stored

| Column | Source |
|--------|--------|
| Date & Time | Auto (IST) |
| Full Name | Form |
| Email Address | Form |
| Phone Number | Form |
| Date of Birth | Form |
| Place of Birth | Form |
| Gender | Form |
| Order ID | Auto-generated (#60000–99999) |
| Payment Status | "Pending" |
| Amount | Base ₹489 + add-ons |

---

## Troubleshooting

1. **Test the script URL directly** – Paste your URL + `?fullname=Test&email=t@t.com&amount=489&orderId=%23123` in the browser. You should see JSON and a new row in the sheet.

2. **Check config.js** – `SHEET_SCRIPT_URL` must be the Apps Script URL (starts with `https://script.google.com/macros/s/`), NOT the sheet URL.

3. **Serve over HTTPS** – `file://` pages may block requests. Use a local server (`npx serve`) or host on Netlify/Vercel.

4. **Redeploy** – After changing Code.gs, create a new deployment version.

5. **Sheet tab name** – If your first tab isn't "Holi Soulmate Sketch" or "Sheet1", rename it or the script will use the first tab.
