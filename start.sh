#!/bin/bash

# SAT Tutor - Quick Start Script

echo "🎓 Starting SAT AI Tutor..."
echo ""
echo "Opening in your default browser..."
echo ""
echo "If it doesn't open automatically, open this file in your browser:"
echo "$(pwd)/index.html"
echo ""

# Try to open in default browser based on OS
if command -v xdg-open > /dev/null; then
    xdg-open index.html
elif command -v open > /dev/null; then
    open index.html
elif command -v start > /dev/null; then
    start index.html
else
    echo "Please open index.html manually in your browser"
fi
