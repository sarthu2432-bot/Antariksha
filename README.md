# Antariksha - Emotional Space Journal

A 3D interactive emotional journal built with React, Three.js, and InsForge.

## Features
- **Immersive 3D Environment**: Zero-gravity emotional landscape.2
- **No Login Page**: Just click the floating sigils to enter.
- **Mood Objects**: Each emotion is a unique physical object in your personal universe.
- **Real-time Backend**: Powered by InsForge (PostgreSQL + Auth).

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file with your InsForge credentials (already set up).

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Open Application**:
   Visit `http://localhost:5173` in your browser.

## Database Schema (InsForge)

The application uses a `mood_entries` table with RLS policies enabled.
```sql
  mood_type text,
  note text,
  intensity float,
  tags text[],
  pos_x float,
  pos_y float,
  pos_z float
```
This schema is auto-migrated via SQL tools used during setup.
