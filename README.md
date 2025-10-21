# 🧭 Mini CRM Dashboard

A **single-page React application** for managing **Contacts** and **Companies** with full **CRUD functionality**, filters, and a responsive interface.  
Built using **React**, **Redux Toolkit**, **Ant Design**, and **JWT-based authentication** with real API integration.

---

## 🚀 Features

### 🔐 Authentication (JWT)
- Real **JWT-based login and authentication** system.  
- Users log in with credentials; a **real token** is returned and stored securely in Redux.  
- Protected routes require valid authentication; automatic redirects if the token is invalid or expired.  
- API requests are authenticated via the JWT in headers.

### 📊 Dashboard Layout
- Responsive Ant Design layout with **Sidebar + Header**.  
- Navigation between **Dashboard**, **Contacts**, **Companies**, and **Profile** pages.  
- Collapsible sidebar for smaller screen sizes.

### 👥 Contacts Management
- Full **CRUD** operations with real HTTP requests.  
- Each create, edit, or delete action sends a **direct API call** using `fetch` or `axios`.  
- Contact table includes: **Name**, **Email**, **Phone**, **Company**, **Tags**, and **Actions**.  
- Supports **search**, **filter by company**, and **sorting by name**.  
- Uses AntD Modal + Form for adding and editing contacts, with validation rules.

### 🏢 Companies Management
- CRUD functionality with real API interaction (POST/PUT/DELETE requests).  
- Company table with columns: **Name**, **Industry**, **Size**, **Website**, and **Actions**.  
- Directly updates backend data on every operation without redundant refetching.  
- Linked company data dynamically updates related contacts.

### 🙍 Profile Page
- Displays and allows editing of the current user's profile (name and avatar).  
- Controlled form inputs with live preview and validation.  
- Persists updates via API calls using the stored JWT token.

### 🧠 State Management
- Built with **Redux Toolkit (RTK)** using feature-based slices:
  - `auth` → manages login, token, and user state  
  - `contacts` → handles CRUD logic and API calls  
  - `companies` → manages company data and synchronization  
  - `ui` → controls modals, loaders, and messages  
- Async behavior implemented via **RTK Query** and thunks for optimized data fetching.

### 💾 Data & API Integration
- Fully integrated with **backend endpoints** for authentication and data persistence.  
- Each operation (create/edit/delete) triggers a single API request.  
- Reduces unnecessary re-fetches — updated data is merged locally for better performance.  
- Configurable base URL and endpoints for deployment flexibility.

### 📱 Responsive Design
- Mobile-friendly layout with collapsible sider and flexible AntD components.  
- Tables scroll horizontally on smaller viewports.  
- Consistent responsive experience across devices.

---

## 🧩 Tech Stack

- ⚛️ **React (Vite)**
- 🧰 **Redux Toolkit** (Slices + RTK Query)
- 💠 **Ant Design**
- 🔐 **JWT Authentication**
- 🔗 **React Router DOM**
- 🌐 **HTTP requests via axios/fetch**
- 🧹 **ESLint / Prettier**
