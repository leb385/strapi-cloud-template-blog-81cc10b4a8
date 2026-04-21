#!/bin/bash
set -e

# Install/update npm dependencies
npm install --prefer-offline

# Rebuild native modules in case Node.js version changed
npm rebuild better-sqlite3
