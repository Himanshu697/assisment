import axios from 'axios';
import { Blog } from '../types/blog';

// API base URL - change this to your JSON Server URL when running locally
const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Mock data for demo (used when API is not available)
const mockBlogs: Blog[] = [
  {
    id: 1,
    title: "The Future of Fintech in 2024",
    category: ["FINANCE", "TECH"],
    description: "Exploring how AI and blockchain are reshaping financial services and what it means for future...",
    date: "2026-01-15T09:12:45.120Z",
    coverImage: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "5 min read",
    content: `The intersection of finance and technology has never been more vibrant. As we look towards 2024, the role of the Chartered Accountant is evolving from mere bookkeeping to strategic financial analysis powered by AI.

## The Rise of Automated Accounting

Automation is no longer a buzzword; it's a reality. Routine tasks like data entry, reconciliation, and payroll processing are being automated at an unprecedented pace. This shift allows finance professionals to focus on high-value activities such as:

• Strategic financial planning and analysis (FP&A).
• Risk management and compliance auditing.
• Advisory services for business growth and sustainability.

## Blockchain: Beyond Cryptocurrency

While Bitcoin grabs the headlines, the underlying technology—blockchain—is quietly revolutionizing auditing. The immutable ledger provides a "single source of truth" that could potentially eliminate the need for sampling in audits, allowing for 100% verification of transactions.

> "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."

## Preparing for the Shift

To stay relevant, CAs must upskill. Understanding Python for data analysis, mastering visualization tools like PowerBI, and getting comfortable with AI-driven ERP systems are now essential skills. The traditional syllabus provides the foundation, but continuous learning builds the career.`,
    author: {
      name: "Arjun Mehta",
      role: "Senior Financial Analyst",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  },
  {
    id: 2,
    title: "Ace Your CA Finals",
    category: ["CAREER"],
    description: "Strategies and study plans to help you clear your exams in the first attempt without burning out.",
    date: "2026-01-15T04:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "8 min read",
    content: `Preparing for CA Finals can be overwhelming, but with the right strategy, you can conquer this challenge.

## Create a Realistic Study Schedule

The key is consistency over intensity. Plan your day in 3-hour blocks with adequate breaks.

## Focus on Conceptual Clarity

Don't just memorize - understand the underlying principles. This helps in application-based questions.

## Practice Previous Year Papers

This cannot be emphasized enough. RTPs and MTPs are goldmines for understanding exam patterns.`,
    author: {
      name: "Priya Sharma",
      role: "CA Topper 2023"
    }
  },
  {
    id: 3,
    title: "Understanding Tax Reforms",
    category: ["REGULATIONS"],
    description: "A comprehensive breakdown of the new tax laws introduced this fiscal year and their impact on...",
    date: "2026-01-10T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/53621/calculator-calculation-insurance-finance-53621.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "6 min read",
    content: `The new tax reforms bring significant changes that every professional should understand.

## Key Changes in Direct Taxation

The new tax slabs and exemptions have been restructured to benefit the middle class.

## GST Amendments

Several clarifications and rate changes have been introduced to streamline compliance.`,
    author: {
      name: "Rahul Verma",
      role: "Tax Consultant"
    }
  },
  {
    id: 4,
    title: "Soft Skills for Auditors",
    category: ["SKILLS"],
    description: "Why technical knowledge isn't enough. Mastering communication and negotiation in your audits.",
    date: "2026-01-03T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "4 min read",
    content: `Technical skills get you the job, but soft skills help you excel at it.

## Communication is Key

Being able to explain complex findings in simple terms is invaluable.

## Building Client Relationships

Trust and rapport make audits smoother and more productive.`,
    author: {
      name: "Neha Kapoor",
      role: "Audit Partner"
    }
  },
  {
    id: 5,
    title: "Audit Automation Tools",
    category: ["TECHNOLOGY"],
    description: "A review of the latest tools and software that are transforming the audit process.",
    date: "2025-12-27T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "7 min read",
    content: `The audit landscape is being transformed by technology.

## Top Tools in 2024

From AI-powered analytics to automated workpapers, here's what's making waves.

## Implementing Automation

How to introduce these tools in your practice without disruption.`,
    author: {
      name: "Vikram Singh",
      role: "Tech Lead, Big4"
    }
  },
  {
    id: 6,
    title: "Building Your Professional Network",
    category: ["CAREER", "SKILLS"],
    description: "How to leverage LinkedIn and industry events to grow your CA career exponentially.",
    date: "2025-12-20T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "5 min read",
    content: `Networking is not just about collecting business cards - it's about building meaningful professional relationships.

## LinkedIn Best Practices

Optimize your profile and engage consistently with relevant content.

## Industry Events

Attend conferences and seminars to meet like-minded professionals.`,
    author: {
      name: "Anita Desai",
      role: "Career Coach"
    }
  },
  {
    id: 7,
    title: "Excel Mastery for CAs",
    category: ["TECHNOLOGY", "SKILLS"],
    description: "Advanced Excel techniques every Chartered Accountant should know for efficient data analysis.",
    date: "2025-12-15T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "10 min read",
    content: `Excel remains the most powerful tool in a CA's arsenal.

## Advanced Formulas

Master VLOOKUP, INDEX-MATCH, and array formulas for complex data manipulation.

## Pivot Tables & Charts

Visualize and analyze large datasets effortlessly.`,
    author: {
      name: "Kiran Patel",
      role: "Excel Expert"
    }
  },
  {
    id: 8,
    title: "GST Compliance Checklist",
    category: ["REGULATIONS", "FINANCE"],
    description: "A complete monthly GST compliance checklist to never miss a deadline again.",
    date: "2025-12-10T00:00:00.000Z",
    coverImage: "https://images.pexels.com/photos/6863250/pexels-photo-6863250.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    readTime: "6 min read",
    content: `Stay on top of GST compliance with this comprehensive checklist.

## Monthly Returns

GSTR-1, GSTR-3B deadlines and reconciliation tips.

## Annual Compliance

GSTR-9 and audit requirements explained.`,
    author: {
      name: "Suresh Kumar",
      role: "GST Consultant"
    }
  }
];

let useMockData = false;

export const getBlogs = async (): Promise<Blog[]> => {
  try {
    const { data } = await api.get<Blog[]>('/blogs?_sort=date&_order=desc');
    return data;
  } catch (error) {
    // Fallback to mock data if API is not available
    useMockData = true;
    console.log('Using mock data - JSON Server not available');
    return mockBlogs;
  }
};

export const getBlogById = async (id: number): Promise<Blog> => {
  try {
    if (useMockData) {
      const blog = mockBlogs.find(b => b.id === id);
      if (!blog) throw new Error('Blog not found');
      return blog;
    }
    const { data } = await api.get<Blog>(`/blogs/${id}`);
    return data;
  } catch (error) {
    // Fallback to mock data
    const blog = mockBlogs.find(b => b.id === id);
    if (!blog) throw new Error('Blog not found');
    return blog;
  }
};

export const createBlog = async (payload: Blog): Promise<Blog> => {
  try {
    if (useMockData) {
      const newBlog = {
        ...payload,
        id: Math.max(...mockBlogs.map(b => b.id || 0)) + 1,
        date: new Date().toISOString()
      };
      mockBlogs.unshift(newBlog);
      return newBlog;
    }
    const { data } = await api.post<Blog>('/blogs', { ...payload, date: new Date().toISOString() });
    return data;
  } catch (error) {
    // Fallback to mock data
    const newBlog = {
      ...payload,
      id: Math.max(...mockBlogs.map(b => b.id || 0)) + 1,
      date: new Date().toISOString()
    };
    mockBlogs.unshift(newBlog);
    return newBlog;
  }
};

export const updateBlog = async (id: number, payload: Partial<Blog>): Promise<Blog> => {
  try {
    if (useMockData) {
      const index = mockBlogs.findIndex(b => b.id === id);
      if (index === -1) throw new Error('Blog not found');
      mockBlogs[index] = { ...mockBlogs[index], ...payload };
      return mockBlogs[index];
    }
    const { data } = await api.patch<Blog>(`/blogs/${id}`, payload);
    return data;
  } catch (error) {
    // Fallback to mock data
    const index = mockBlogs.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Blog not found');
    mockBlogs[index] = { ...mockBlogs[index], ...payload };
    return mockBlogs[index];
  }
};

export const deleteBlog = async (id: number): Promise<void> => {
  try {
    if (useMockData) {
      const index = mockBlogs.findIndex(b => b.id === id);
      if (index === -1) throw new Error('Blog not found');
      mockBlogs.splice(index, 1);
      return;
    }
    await api.delete(`/blogs/${id}`);
  } catch (error) {
    // Fallback to mock data
    const index = mockBlogs.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Blog not found');
    mockBlogs.splice(index, 1);
  }
};

// Get all unique categories from blogs
export const getCategories = (): string[] => {
  return ['FINANCE', 'TECH', 'CAREER', 'REGULATIONS', 'SKILLS', 'TECHNOLOGY'];
};
