#!/bin/bash

set -e  # Exit immediately if a command exits with a non-zero status

# Go to the app directory
cd ~/findtute || { echo "Failed to change directory"; exit 1; }

# Pull the latest changes from Git
echo "Pulling latest changes from Git..."
git pull --ff-only origin master || { echo "Git pull failed (local changes on the server?)"; exit 1; }

# Install dependencies
echo "Installing dependencies..."
# npm ci installs exactly what package-lock.json says and never rewrites it,
# so the next git pull is not blocked by local changes.
npm ci || { echo "npm ci failed"; exit 1; }

# Build the Next.js app
echo "Building the Next.js app..."
npm run build || { echo "Build failed"; exit 1; }

# Restart the PM2 process for the app
echo "Restarting PM2 process..."
pm2 restart findtute || { echo "PM2 restart failed"; exit 1; }
