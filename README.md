# CA Monk – Blog Application

CA Monk Blog Application is a modern, responsive blog platform built using React and TypeScript as part of a frontend assignment.  
The project focuses on clean UI, real-world features, and production-ready frontend practices.

---

## Project Overview

This application allows users to browse, read, create, edit, delete, and share blog articles.  
It demonstrates proper state management, API handling, reusable components, and polished user experience.

---

## Features

- Blog listing with pagination  
- Search blogs and filter by category  
- Create new blog posts  
- Edit existing blogs  
- Delete blogs with confirmation  
- Advanced blog cover image handling:
  - Fixed aspect ratio (16:9)
  - Blurred background behind image
  - Full image visibility (no cropping)
  - Click to zoom image in modal
- Share blog articles:
  - Copy blog link
  - Share via WhatsApp
  - Share via LinkedIn
- Light / Dark theme toggle  
- Skeleton loaders during data fetch  
- Error handling with retry option  

---

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- React Router DOM
- TanStack Query (React Query)
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend (Mock API)
- JSON Server

---

## Folder Structure

src/
├── api/  
├── components/  
│   ├── blog/  
│   │   ├── BlogCard.tsx  
│   │   ├── BlogDetail.tsx  
│   │   ├── BlogList.tsx  
│   │   ├── CreateBlogForm.tsx  
│   │   ├── EditBlogForm.tsx  
│   │   ├── DeleteBlogDialog.tsx  
│   │   ├── ShareBlogDialog.tsx  
│   │   └── Pagination.tsx  
│   ├── ui/  
│   └── common/  
├── hooks/  
├── types/  
├── pages/  
├── main.tsx  
└── index.css  

---

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm
- Git

---

### Clone Repository

git clone <repository-url>  
cd ca  

---

### Install Dependencies

npm install  

---

### Start JSON Server

npm run server  

Backend will run at:  
http://localhost:3001/blogs  

Make sure `db.json` exists in the project root.

---

### Start Frontend

npm run dev  

Frontend will run at:  
http://localhost:8080  

---

## API Endpoints

GET    /blogs        – Get all blogs  
GET    /blogs/:id    – Get blog by ID  
POST   /blogs        – Create new blog  
PUT    /blogs/:id    – Update blog  
DELETE /blogs/:id    – Delete blog  

---

## Blog Object Structure

{
  "id": 1,
  "title": "Building a Successful Career as a CA",
  "category": ["CAREER"],
  "description": "A guide to building a strong CA career",
  "content": "Full blog content...",
  "date": "2026-01-18T10:00:00Z",
  "readTime": "5 min read",
  "coverImage": "https://images.pexels.com/...",
  "author": {
    "name": "Arjun Mehta",
    "role": "Senior Financial Analyst",
    "avatar": "https://..."
  }
}

---

## Image Handling Logic

- Aspect ratio based container (16:9)
- Same image used as blurred background
- Main image displayed using object-contain
- Click image to open zoom modal

This ensures images are fully visible, responsive, and professional.

---

## Share Article Feature

- Implemented using shadcn/ui Dialog
- Copy blog link to clipboard
- Share blog via WhatsApp
- Share blog via LinkedIn
- Toast notifications for feedback

---

## Scripts

npm run dev        – Start frontend  
npm run server     – Start JSON Server  
npm run build      – Build for production  
npm run preview    – Preview build  
npm run lint       – Run ESLint  

---

## Interview Explanation

This is a React and TypeScript based blog application using TanStack Query for server-state management.  
It includes CRUD operations, responsive image handling, social sharing, and a clean UI built with Tailwind CSS and shadcn UI components.

---

## Assignment Requirements Covered

- React with TypeScript  
- TanStack Query  
- Tailwind CSS  
- shadcn/ui  
- JSON Server  
- CRUD operations  
- Responsive design  
- Clean project structure  
- UI and UX polish  

---

## Author

Himanshu Goswami
