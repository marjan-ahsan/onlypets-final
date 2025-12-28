# User Authentication System for Pet Listers

## Overview
This update implements a complete user authentication system for pet listers, allowing them to create accounts, track their pet submissions, and manage their listings through a dedicated dashboard.

## New Features

### 1. User Authentication System
- **Registration**: Users can create an account when listing a pet
- **Login**: Returning users can log in to access their dashboard
- **Password Security**: Passwords are hashed using bcrypt in the database
- **Session Management**: User data is stored in localStorage for persistent sessions

### 2. User Dashboard (`/user-dashboard`)
- View all submitted pets
- Track approval status (Pending, Approved, Rejected)
- See statistics (Total listings, Approved, Pending)
- Quick access to approved listings
- Logout functionality

### 3. Enhanced List Pet Page
- **"Already Listed?" Button**: Quick access to login modal for returning users
- **Login/Register Modal**: Seamless authentication without leaving the page
- **Image Preview**: Real-time preview of uploaded pet photos
- **Auto-fill Contact Info**: Logged-in users have their contact info pre-filled
- **Dashboard Link**: Quick access to user dashboard for logged-in users

### 4. Image Preview Fix
- Users now see previews of the images they upload
- Multiple image previews displayed in a grid
- Images are converted to base64 for preview (production would use Supabase Storage)

## Database Changes

### New Tables
- **pet_listers**: Stores user account information
  - id, email, password_hash, name, phone, facebook, instagram, last_login

### Modified Tables
- **pets**: Added `lister_id` column to link pets to their listers

### New Functions
- `register_pet_lister()`: Creates new user accounts
- `login_pet_lister()`: Authenticates users
- `get_lister_pets()`: Retrieves all pets for a specific lister

## Files Created/Modified

### New Files
1. `supabase/user_system.sql` - Database schema for user system
2. `pages/UserDashboard.tsx` - User dashboard page
3. `vercel.json` - Fixed routing for direct URL access

### Modified Files
1. `pages/ListPetPage.tsx` - Added authentication and image preview
2. `App.tsx` - Added UserDashboard route

## Setup Instructions

### 1. Run Database Migration
Execute the SQL script in Supabase SQL Editor:
```bash
# Run this file in Supabase SQL Editor
supabase/user_system.sql
```

### 2. Deploy to Vercel
The `vercel.json` file has been added to fix routing issues. Push to GitHub and Vercel will automatically deploy.

### 3. Test the Features
1. Go to `/list-pet`
2. Click "Already Listed?" to test login
3. Fill out the form and submit
4. Check `/user-dashboard` to see your listings

## User Flow

### New User
1. Visit `/list-pet`
2. Fill out pet information
3. Upload photos (see real-time previews)
4. Submit form
5. Account is automatically created
6. Redirected to success page with dashboard link

### Returning User
1. Visit `/list-pet`
2. Click "Already Listed?"
3. Login with email/password
4. Contact info is auto-filled
5. Fill out pet information
6. Submit and view in dashboard

## Security Features
- Passwords are hashed using bcrypt (gen_salt('bf'))
- Row Level Security (RLS) enabled on pet_listers table
- SECURITY DEFINER functions for controlled database access
- Email uniqueness enforced

## Future Enhancements
- Image upload to Supabase Storage (currently using base64 previews)
- Email verification
- Password reset functionality
- Edit/delete pet listings
- Notification system for status changes

## Notes
- The system uses localStorage for session management (consider JWT tokens for production)
- Image previews are base64 encoded (implement Supabase Storage for production)
- The `vercel.json` configuration fixes the 404 error when accessing routes directly
