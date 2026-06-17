# Chelsea FC Korea - Official Supporters Club Website

## 1. Project Description
Chelsea FC Korea Official Supporters Club website (since 2017). A fan club website serving Korean Chelsea fans with match viewing events, futsal tournaments, exhibitions, and community activities.

Target users: Korean Chelsea fans who want to join official supporters club activities.
Core value: Connect Korean fans with official Chelsea FC supporters club activities and events.

## 2. Page Structure
- `/` - Home (hero, activities, stats, footer)
- `/intro` - About Us (club introduction, history, vision)
- `/events` - Events (group viewing, futsal, exhibitions)
- `/people` - People (key members, organization)
- External links: Naver Cafe (direct), Instagram (direct), Chelsea Store (direct)

## 3. Core Features
- [x] Hero section with dramatic football imagery
- [x] Activities showcase (Instagram stats, group viewing, fixtures, exhibitions)
- [x] Navigation with responsive mobile menu + auth-aware login/logout
- [x] Footer with social links and copyright
- [x] About/Intro page with club history
- [x] Events page with category tabs (Group Viewing / Fixtures / Exhibitions)
- [x] People page with team members
- [x] Login / Signup with Supabase Auth
- [x] Match fixture detail pages (preview, lineups, H2H, match info)
- [x] Activity cards direct-link to filtered category tabs

## 4. Data Model Design
Supabase Auth is used for user authentication (email/password signup and login).
Match fixture detail data is managed in `src/mocks/fixtures.ts`.

## 5. Backend / Third-party Integration Plan
- Supabase Auth for authentication
- External links redirect to social media and official store

## 6. Development Phase Plan

### Phase 1: Homepage ✅
- Goal: Build the core homepage with all main sections
- Deliverable: Home page with hero, activities grid, footer, navbar

### Phase 2: Sub Pages ✅
- Goal: Create intro, events, and people pages
- Deliverable: Three sub-pages with consistent styling

### Phase 3: Authentication ✅
- Goal: Add login/signup functionality via Supabase Auth
- Deliverable: Login page, signup page, auth context, navbar integration

### Phase 4: Match Fixtures & Detail Pages ✅
- Goal: Replace futsal with match fixtures, add detail pages with preview/lineups/H2H
- Deliverable: Category-filtered events, fixture detail pages with rich content

### Phase 5: Polish & Interactions
- Goal: Add animations, hover effects, responsive fixes
- Deliverable: Complete, polished website with smooth interactions