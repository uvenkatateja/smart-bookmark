# Smart Bookmark Manager

A real-time bookmark manager built with Next.js, Supabase, and Tailwind CSS.

## Features
- **Google Auth Only**: Simple, one-click sign-in.
- **Real-time Sync**: Bookmarks update instantly across tabs/devices.
- **Optimistic UI**: Instant feedback when adding or deleting bookmarks.
- **Private**: Row Level Security (RLS) ensures you only see your own data.

## Challenges & Solutions

### 1. Dashboard UI was too generic
**Problem:** The initial template used a generic "Dashboard 01" with revenue charts and random nav items (Settings, Support) that weren't needed for a simple bookmark app.
**Solution:** 
- I removed all unused components (`charts`, `data-table`, `revenue-cards`).
- I built a custom **Sidebar** focused strictly on "My Bookmarks".
- I replaced the generic content with the actual `BookmarkList` component.

### 2. Broken Icon Imports
**Problem:** The template tried to import `IconPieChart` from `@tabler/icons-react`, but that icon didn't exist in the installed version, causing build errors.
**Solution:** 
- I checked the available icons and removed the invalid import.
- I replaced generic icons with relevant ones like `IconBookmark` and `IconLogout`.

### 3. Middleware blocking the Landing Page
**Problem:** The `middleware.ts` was configured to redirect *all* unauthenticated traffic to `/login`, which meant the new Landing Page (`/`) wasn't accessible.
**Solution:** 
- I updated the middleware to explicitly whitelist the root path (`/`) as a public route.
- I also added a check to redirect logged-in users from `/` straight to `/dashboard`.

### 4. Delete button felt slow
**Problem:** Deleting a bookmark waited for the database confirmation before updating the list, making the UI feel sluggish.
**Solution:** 
- I implemented **Optimistic Updates**. 
- The UI now removes the bookmark *instantly* when clicked, while the database request happens in the background.

### 5. Styles clashing (Dark Mode)
**Problem:** The original `BookmarkCard` had hardcoded dark colors (`bg-[#1a1f2e]`), which didn't match the new `shadcn/ui` theme system.
**Solution:** 
- I refactored the components to use Tailwind/shadcn variables (like `bg-card`, `text-muted-foreground`).
- This ensures the app looks consistent and follows the design system perfectly.
