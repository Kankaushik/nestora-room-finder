_Nestora – Room Listing Platform_

#Overview

Nestora is a full-stack web application designed to facilitate the discovery, listing, and management of rental rooms. The platform enables users to browse available accommodations, while authenticated users can securely list, update, and manage their own room entries. The application emphasizes clarity, data security, and a structured user experience.

#Objectives

To provide a simple and reliable platform for listing rental rooms.
To implement secure user authentication and authorization.
To ensure data ownership and integrity using backend-level security.
To deliver a clean and responsive user interface suitable for real-world usage.

#Key Features
\*User Authentication
Email and password-based authentication using Supabase.
Session handling with login and logout functionality.
Restricted access to listing management features for authenticated users.

\*Room Listings:
Public access to view available room listings.
Dedicated room details page displaying location, rent, property type, and contact information.

\*Listing Management:
Authenticated users can add new room listings.
Users can view all rooms they have listed under “My Listings”.
Edit and delete functionality restricted to the owner of the listing.

\*Image Upload:
Room images are uploaded and stored using Supabase Storage.
Public image URLs are associated with room records.

\*Data Security:
Row Level Security (RLS) implemented at the database level.
Public read access for listings.
Insert, update, and delete operations restricted to the record owner using auth.uid().

\*Technology Stack:

\*Frontend:
React (Vite)
JavaScript
Custom CSS

\*Backend:
Supabase
PostgreSQL database
Authentication (Email/Password)
Storage for image uploads
Row Level Security (RLS)

#Application Structure
src/
│── App.jsx
│── Home.jsx
│── AddRoom.jsx
│── MyListings.jsx
│── EditRoom.jsx
│── RoomDetails.jsx
│── Auth.jsx
│── supabaseClient.js
│── index.css

#Database Design and Security

Each room record contains a user_id column referencing the authenticated user
Row Level Security policies ensure:
All users can read room listings.
Only authenticated users can insert new listings.
Users can update or delete only the listings they own.
