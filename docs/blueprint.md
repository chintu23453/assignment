# **App Name**: ContactSync

## Core Features:

- Add Contact: Add a new contact with fields for name, email, and phone number, then POST the new contact information.
- Contact List: Display saved contacts in a list below the entry form, by calling GET /contacts?page=1&pageSize=10 to implement pagination for fetching contacts.
- Delete Contact: Enable deleting a contact, by calling DELETE contacts/:id.
- Input Validation: Validate email format and phone number (10 digits) on both the frontend and the backend server (Node.js/Express).
- Database Storage: Store contacts in a MongoDB database.
- Server-Side Validation: Implement backend validation for email and phone number formats using Node.js/Express.
- Error Handling: Return proper error responses (400, 404, 500) from the backend server to handle invalid requests or server errors.
- Environment Variables: Utilize environment variables for sensitive information such as the MongoDB URI and server PORT.
- Repository Setup: Include a README.md with setup instructions and a .gitignore file for repository hygiene.
- Immediate UI Update: After adding/deleting a contact, it should reflect instantly (optimistic update or re-fetch).
- CreatedAt Field: Add a CreatedAt field in DB, needed for pagination & ordering (otherwise results may be inconsistent).
- CORS / Security Setup: Implement CORS / Security setup for when running frontend + backend separately.
- Sample Data / Seeding: Include Sample Data / Seeding for testing pagination (not mandatory but helps demonstrate).
- Accessibility (a11y) basics: Incorporate Accessibility (a11y) basics - labels, aria attributes.

## Style Guidelines:

- Primary color: Deep Blue (#3498db) to reflect calmness and professionalism.
- Background color: Light Gray (#f5f5f5), nearly desaturated hue similar to the primary, to give a clean and modern backdrop.
- Accent color: Soft Green (#2ecc71), analogous to the primary color with sufficient difference in saturation and brightness for highlighting.
- Font pairing: 'Poppins' (sans-serif) for headers and short text. 'PT Sans' (sans-serif) for main paragraphs of text.
- Design inspired by iPhone's clean, user-friendly interface with smooth transitions. The UI should be responsive on every device.
- Use subtle animations and transitions for adding/deleting contacts to enhance user experience. The UI should be completely smooth.