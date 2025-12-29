#!/bin/bash
# Fix permissions for Next.js files
echo "Fixing Next.js file permissions..."

# Remove extended attributes
find node_modules/next -type f -exec xattr -c {} \; 2>/dev/null

# Fix file permissions
find node_modules/next -type f -exec chmod 644 {} \;
find node_modules/next -type d -exec chmod 755 {} \;

echo "Permissions fixed. Try running 'npm run dev' again."












