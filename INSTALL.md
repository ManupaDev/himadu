# Download & Installation Guide

Complete step-by-step instructions for downloading and setting up the Travel Hub project.

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Download Instructions](#download-instructions)
3. [Installation Steps](#installation-steps)
4. [Verification](#verification)
5. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Required Software

- **PHP 7.0 or higher** - For running the web server and backend
- **Modern Web Browser** - Chrome, Firefox, Safari, or Edge
- **Git** (optional) - For cloning the repository

### Check What You Have

**Check PHP Version**:

Windows (Command Prompt):
```bash
php --version
```

Mac/Linux (Terminal):
```bash
php --version
```

Expected output:
```
PHP 8.0.0 (cli) (built: Nov 25 2020 10:56:33) ( NTS )
Copyright (c) The PHP Group
```

If you don't have PHP installed, see the [Installation Guides](#installation-guides) section below.

---

## Download Instructions

### Option 1: Clone from Git (Recommended)

**Prerequisites**: Git must be installed

**Steps**:

1. Open Command Prompt / Terminal
2. Navigate to where you want the project:
   ```bash
   cd Documents
   ```
3. Clone the repository:
   ```bash
   git clone https://github.com/anthropics/himadu.git
   cd himadu
   ```

**Result**: Project downloaded to `himadu/` folder

---

### Option 2: Download as ZIP File

**If you already have the project**, skip this step.

**If you need to download**:

1. Go to the GitHub repository
2. Click green "Code" button
3. Select "Download ZIP"
4. Extract the ZIP file to your preferred location
5. Rename folder from `himadu-main` to `himadu`

**Result**: Project folder ready to use

---

### Option 3: Already Have Files (Local Setup)

If the files are already on your computer:

1. Locate the `himadu` folder
2. Continue to [Installation Steps](#installation-steps)

---

## Installation Steps

### Step 1: Check File Structure

Verify you have all files:

```
himadu/
├── index.html
├── ajax.html
├── style.css
├── script.js
├── ajax-script.js
├── README.MD
├── INSTALL.md
├── api/
│   ├── get_records.php
│   └── add_record.php
└── data/
    └── records.json
```

If files are missing, go back to [Download Instructions](#download-instructions).

---

### Step 2: Set File Permissions (Optional but Recommended)

The `data/` folder needs write permissions for saving records.

**Windows (Administrator)**:

1. Open Command Prompt **as Administrator**
2. Navigate to the project:
   ```bash
   cd d:\your\path\to\himadu
   ```
3. Set permissions:
   ```bash
   icacls "data" /grant Everyone:F
   ```

**Mac**:

1. Open Terminal
2. Navigate to the project:
   ```bash
   cd /path/to/himadu
   ```
3. Set permissions:
   ```bash
   chmod 755 data
   chmod 666 data/records.json
   ```

**Linux**:

1. Open Terminal
2. Navigate to the project:
   ```bash
   cd /path/to/himadu
   ```
3. Set permissions:
   ```bash
   chmod 755 data
   chmod 666 data/records.json
   ```

**Result**: Folder can accept new files

---

### Step 3: Start the Web Server

Navigate to the project directory and start PHP server.

**Windows**:

1. Open Command Prompt
2. Navigate to project:
   ```bash
   cd d:\research-development\Development\Repositories\himadu
   ```
3. Start server:
   ```bash
   php -S localhost:8000
   ```

Expected output:
```
Development Server started at http://localhost:8000
Press Ctrl-C to quit.
```

**Mac/Linux**:

1. Open Terminal
2. Navigate to project:
   ```bash
   cd /path/to/himadu
   ```
3. Start server:
   ```bash
   php -S localhost:8000
   ```

Expected output:
```
Development Server started at http://localhost:8000
Press Ctrl-C to quit.
```

**Important**: Keep this terminal/command prompt window open while using the site!

---

### Step 4: Open in Browser

1. Open your web browser (Chrome, Firefox, Safari, Edge)
2. Go to one of these URLs:
   - **Main Website**: http://localhost:8000/index.html
   - **AJAX Interface**: http://localhost:8000/ajax.html

You should see the Travel Hub website!

---

## Verification

### Test 1: Bootstrap Website Loads

✓ Check index.html:

1. Open http://localhost:8000/index.html
2. Verify you see:
   - Navigation bar at top with Home, Destinations, Gallery, Contact
   - Hero section with "Discover Amazing Travel Destinations"
   - Colorful buttons (Primary, Success, Danger)
   - Tables with travel information
   - Images of destinations
   - Contact form at bottom

3. Open Developer Tools (F12) and check Console tab
   - Should see messages like "Application Initialized"
   - Should NOT see red error messages

---

### Test 2: AJAX Features Work

✓ Check ajax.html:

1. Open http://localhost:8000/ajax.html
2. Click "Load Records" button
3. Verify you see:
   - Table with 5 travel experience records
   - Column headers: ID, Name, Email, Destination, Rating, Visited, Date
   - 5 rows of data

4. Click on first row (John Smith)
   - Experience details should expand

5. Go to "Add New Record" tab
   - Fill in the form fields

6. Click "Submit"
   - Should see green success message
   - Form should clear
   - Check data/records.json file size increased

7. Go back to "All Records" and click Load again
   - Should now show 6 records

---

### Test 3: Check Browser Console

1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Verify:
   - No red error messages
   - See messages like "AJAX Module Loaded"

4. Go to **Network** tab
5. Click "Load Records" button
6. Verify:
   - See request to `get_records.php`
   - Response status is **200**

---

### Test 4: Mobile Responsive

1. Press **F12** to open Developer Tools
2. Click device icon (top left of DevTools)
3. Select "iPhone 12" or similar
4. Verify:
   - Page adjusts to mobile width
   - Navbar collapses to hamburger menu
   - Buttons still clickable
   - Text readable

---

## Troubleshooting

### Issue: "Connection refused" or can't access localhost:8000

**Cause**: PHP server not running

**Solution**:
1. Make sure terminal/command prompt window is still open
2. Check it shows "Development Server started at http://localhost:8000"
3. If not, start it again with `php -S localhost:8000`

---

### Issue: PHP command not found

**Cause**: PHP not installed or not in system PATH

**Solution**:

**Windows**:
- Check PHP is installed: Open Command Prompt and type `php --version`
- If not found, install PHP from [php.net](https://www.php.net/downloads)

**Mac**:
- PHP usually comes pre-installed
- Check with: `php --version`
- If not found, install with Homebrew: `brew install php`

**Linux**:
- Install PHP: `sudo apt-get install php`
- Check: `php --version`

---

### Issue: "Failed to load records" on AJAX page

**Cause**: Server not running or wrong URL

**Solution**:
1. Check PHP server is running (see above)
2. Make sure you're using http://localhost:8000 (not file://)
3. Open F12 → Network tab
4. Click "Load Records"
5. Check if request is made to `get_records.php`
6. If status is red, server is not responding

---

### Issue: Can't add records - "Permission denied"

**Cause**: data/ folder not writable

**Solution**:

See [Step 2: Set File Permissions](#step-2-set-file-permissions-optional-but-recommended) above.

After setting permissions, try again.

---

### Issue: Page layout looks wrong or CSS not loading

**Cause**: Browser cache or CSS file not found

**Solution**:
1. Hard refresh your browser:
   - **Windows**: Press Ctrl + Shift + R
   - **Mac**: Press Cmd + Shift + R
2. Check F12 → Network tab for failed requests (red)
3. If style.css shows 404, files are in wrong location

---

### Issue: JavaScript errors in console

**Cause**: Script files not loading correctly

**Solution**:
1. Check all .js files are in the project root
2. Hard refresh (Ctrl+Shift+R)
3. Check file names are correct:
   - `script.js` (not scripts.js)
   - `ajax-script.js` (not ajax_script.js)

---

## Installation Guides by Operating System

### Windows - Install PHP

1. Go to [php.net/downloads](https://www.php.net/downloads)
2. Download "Windows (latest version)"
3. Run the installer
4. Choose "Install as Apache Module" or "CGI"
5. Complete the installation
6. Restart your computer
7. Verify: Open Command Prompt and type `php --version`

### Mac - Install PHP

1. Open Terminal
2. Install Homebrew (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Install PHP:
   ```bash
   brew install php
   ```
4. Verify: Type `php --version`

### Linux - Install PHP

1. Open Terminal
2. Update package manager:
   ```bash
   sudo apt-get update
   ```
3. Install PHP:
   ```bash
   sudo apt-get install php
   ```
4. Verify: Type `php --version`

---

## Uninstallation

To remove the project:

1. Stop the PHP server (Ctrl+C in terminal)
2. Delete the `himadu` folder
3. No other cleanup needed (no system files were installed)

---

## Getting Help

If you encounter issues:

1. **Check this guide** - Most common issues are covered above
2. **Check README.MD** - Full documentation with troubleshooting
3. **Check browser console** (F12) - Error messages help identify problems
4. **Check file permissions** - data/ folder must be writable

---

## Next Steps

After successful installation:

1. Explore the main website: http://localhost:8000/index.html
2. Test AJAX features: http://localhost:8000/ajax.html
3. Read README.MD for feature details
4. Review the code files to understand implementation

---

## Quick Reference

| Task | Command |
|------|---------|
| Navigate to project | `cd path/to/himadu` |
| Start server | `php -S localhost:8000` |
| Stop server | Ctrl+C |
| Main website | http://localhost:8000/index.html |
| AJAX page | http://localhost:8000/ajax.html |
| Check PHP | `php --version` |
| Set permissions (Mac/Linux) | `chmod 755 data` |
| Set permissions (Windows) | `icacls "data" /grant Everyone:F` |

---

## Summary

✅ **System Requirements Met**: PHP 7+ and browser
✅ **Files Downloaded**: All 10 project files
✅ **Permissions Set**: data/ folder writable
✅ **Server Running**: `php -S localhost:8000`
✅ **Website Loaded**: http://localhost:8000/index.html
✅ **AJAX Working**: Records loading and saving
✅ **Ready to Use**: Explore and learn!

---

**Status**: ✅ Installation Complete
**Last Updated**: October 25, 2025

For more details, see README.MD
