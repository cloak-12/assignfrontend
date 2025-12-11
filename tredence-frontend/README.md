# 🎨 Tredence Assignment – Frontend (Next.js + Tailwind)

Simple frontend dashboard built on top of the **Organization Management Service** (FastAPI backend).  
This UI allows you to create organizations, log in as admin, update organization details and delete organizations using a clean interface.

-----------------------------------------------------------
🛠 Tech Stack
-----------------------------------------------------------
- Next.js (App Router, TypeScript)
- React
- Tailwind CSS
- Axios (for API calls)

-----------------------------------------------------------
📂 Folder Structure
-----------------------------------------------------------
tredence-frontend/
│── app/
│   ├── layout.tsx
│   └── page.tsx
│── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   └── OrgActions.tsx
│── lib/
│   └── api.ts
│── styles / globals.css (or app/globals.css)
│── package.json
│── README.md

-----------------------------------------------------------
⚙ Setup Instructions
-----------------------------------------------------------
1. Install dependencies
   npm install

2. Run dev server
   npm run dev

3. Backend URL
   The frontend expects backend at:
   http://localhost:8000

   You can change this in:
   lib/api.ts  →  const API_BASE = "http://localhost:8000";

-----------------------------------------------------------
🚀 How It Works
-----------------------------------------------------------
- Navbar: static header with navigation links.
- Hero: short explanation of the assignment and API endpoints.
- OrgActions:
  - Create Organization → POST /org/create
  - Admin Login → POST /admin/login
  - Get Organization → GET /org/get
  - Update Organization → PUT /org/update (requires token)
  - Delete Organization → DELETE /org/delete (requires token)
- Right side panel shows **raw JSON** response from the backend for transparency.

-----------------------------------------------------------
✅ Usage Flow
-----------------------------------------------------------
1. Create an organization from the Create tab.
2. Login as admin to get JWT token.
3. Use Get / Update / Delete tabs with the same organization.
4. View all backend responses in the "API Response" panel.

-----------------------------------------------------------
📄 Notes
-----------------------------------------------------------
- Frontend is intentionally kept simple and focused on clarity.
- Styling can be further tuned to match the provided Figma exactly (spacing, colors, font sizes).
- This project demonstrates:
  - API integration
  - Basic state handling in React
  - Multi-tenant backend usage from a UI.
