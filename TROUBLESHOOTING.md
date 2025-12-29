# Troubleshooting: macOS Permission Error

If you encounter the error:
```
Error: Failed to read source code from .../create-href-from-url.js
Caused by: Operation not permitted (os error 1)
```

## Quick Fix

Run this command in your terminal (outside of Cursor's sandbox):

```bash
cd /Users/yadvendra/devlopment/world-class
./fix-permissions.sh
npm run dev
```

## Alternative Solution

If the above doesn't work, try:

1. **Remove and reinstall node_modules:**
```bash
rm -rf node_modules .next package-lock.json
npm install --legacy-peer-deps
```

2. **Remove extended attributes:**
```bash
find node_modules/next -type f -exec xattr -c {} \; 2>/dev/null
find node_modules/next -type f -exec chmod 644 {} \;
```

3. **Start the dev server:**
```bash
npm run dev
```

## If Still Not Working

This might be a macOS System Integrity Protection (SIP) or sandbox limitation. Try:

1. Running the dev server in a regular terminal (not through Cursor's sandbox)
2. Checking if you have Full Disk Access permissions for your terminal/IDE
3. Using a different Node.js version manager (nvm, fnm, etc.)












