#!/usr/bin/env bash
# توليد مكونات shadcn/ui لمشروع بيوت العقارية
# Generates the standard shadcn/ui components (New York style) used by this project.
# Run AFTER `bun install` (or npm install). Requires the shadcn CLI (it will be fetched automatically).
set -euo pipefail

# shadcn reads components.json from the repo root (New York style, /src aliases).
bunx --bun shadcn@latest add \
  accordion alert alert-dialog aspect-ratio avatar \
  badge button calendar card carousel chart checkbox collapsible command \
  context-menu dialog drawer dropdown-menu form hover-card input input-otp \
  label menubar navigation-menu popover progress radio-group resizable \
  scroll-area select separator sheet sidebar skeleton slider sonner switch \
  table tabs textarea toast toggle toggle-group tooltip

echo "✓ shadcn/ui components generated into src/components/ui/"
