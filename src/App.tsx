/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Rocket, MessageCircle, Phone, TrendingUp, Megaphone, Palette, Video, ChevronRight, ChevronUp, ChevronDown, Share2, Layout, Users, Zap, Mail, ArrowRight, Search, Target, Settings, ChartBar, MapPin, Facebook, Instagram, Globe, MousePointerClick, PenTool, Film, X, Check, Star, Activity, Briefcase, Sparkles, Plus, Trash, Lock, Unlock, Menu, UploadCloud } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import campaignGrowthVisualization from './assets/images/Picsart_26-05-24_13-19-56-378.jpg.jpeg';
import mohsinCheema from './Photo.jpeg';

function ImageUpload({ value, onChange, label, className = "" }: { value?: string, onChange: (base64: string) => void, label?: string, className?: string }) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxSize = 800; // Resize to ensure local storage doesn't cap out

        if (width > height) {
          if (width > maxSize) {
            height *= maxSize / width;
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width *= maxSize / height;
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          onChange(dataUrl);
        }
      };
      if (typeof event.target?.result === 'string') {
        img.src = event.target.result;
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`space-y-1 ${className}`}>
      {label && <label className="text-[10px] font-bold text-white/50 uppercase font-mono">{label}</label>}
      <div className="relative flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-white/20 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer overflow-hidden group">
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full"
        />
        {value ? (
          <img src={value} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
        ) : (
          <div className="flex flex-col items-center text-white/60">
            <UploadCloud className="w-6 h-6 mb-1 text-white/40" />
            <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Upload Image</span>
          </div>
        )}
        {value && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-white text-xs font-bold uppercase tracking-widest bg-black/40 backdrop-blur-sm">
            Replace Image
          </div>
        )}
      </div>
    </div>
  );
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Rocket,
  MessageCircle,
  Phone,
  TrendingUp,
  Megaphone,
  Palette,
  Video,
  ChevronRight,
  Share2,
  Layout,
  Users,
  Zap,
  Mail,
  ArrowRight,
  Search,
  Target,
  Settings,
  ChartBar,
  MapPin,
  Facebook,
  Instagram,
  Globe,
  MousePointerClick,
  PenTool,
  Film,
  X,
  Check,
  Star,
  Activity,
  Briefcase,
  Sparkles,
  Plus,
  Trash,
  Lock,
  Unlock
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function useScrollSpy(ids: string[], options?: IntersectionObserverInit) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        ...options
      }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
        if (isBottom && ids.includes('contact')) {
          setActiveId('contact');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [ids, options]);

  return activeId;
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FacebookOfficial(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramOfficial(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokOfficial(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01V15c0 1.9-.83 3.65-2.26 4.85-1.42 1.19-3.32 1.76-5.17 1.54-1.85-.21-3.55-1.15-4.71-2.61-1.15-1.46-1.68-3.32-1.49-5.17.2-1.85 1.18-3.53 2.71-4.7C7.26 7.6 9.17 7.14 11 7.42V11.5c-1.12-.13-2.28.16-3.18.84a3.86 3.86 0 0 0-1.41 3.25 3.86 3.86 0 0 0 3.25 4.1 3.86 3.86 0 0 0 4.41-3.69l.01-16z" />
    </svg>
  );
}

function YoutubeOfficial(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn(
      "flex flex-col items-center font-poppins group transition-all duration-300 shrink-0 select-none", 
      className
    )}>
      {/* Top Text: CHEEMA */}
      <span className="text-[32px] sm:text-[38px] font-black text-white leading-none tracking-tight mb-2 drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
        CHEEMA
      </span>
      
      {/* Bottom Decoration: line — dot — Digitals — dot — line */}
      <div className="flex items-center justify-center w-full min-w-[180px] sm:min-w-[200px] gap-2 sm:gap-3">
        {/* Left Tapered Line */}
        <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#A855F7]/50 to-[#A855F7]" />
        
        {/* Left Dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.9)] shrink-0" />
        
        {/* Subtext: Digitals */}
        <span className="text-[13px] sm:text-[15px] font-medium leading-none tracking-wider px-1 whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] to-[#7C3AED] drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
          Digitals
        </span>
        
        {/* Right Dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.9)] shrink-0" />
        
        {/* Right Tapered Line */}
        <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#A855F7]/50 to-[#A855F7]" />
      </div>
    </div>
  );
}

export default function App() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [formData, setFormData] = useState<any>(undefined);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // --- Admin and CMS state variables ---
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('cheema_admin_logged') === 'true';
  });
  const [isEditMode, setIsEditMode] = useState(() => {
    return localStorage.getItem('cheema_edit_mode') === 'true';
  });
  const [hasPassword, setHasPassword] = useState(() => {
    return !!localStorage.getItem('cheema_admin_password');
  });

  // Admin Modals Visibility State
  const [showPwdSetupModal, setShowPwdSetupModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showChangepwdModal, setShowChangepwdModal] = useState(false);

  // Dynamic Site Texts
  const [heroTag, setHeroTag] = useState(() => localStorage.getItem('cheema_hero_tag') || "Elite Digital Strategy");
  const [heroTitle, setHeroTitle] = useState(() => localStorage.getItem('cheema_hero_title') || "We Grow Your Business with Professional Digital Marketing Solutions");
  const [heroSubtitle, setHeroSubtitle] = useState(() => localStorage.getItem('cheema_hero_subtitle') || "Strategic growth, precision ad management, and high-impact creative solutions for ambitious brands. Elevate your presence in the digital landscape.");

  const [founderName, setFounderName] = useState(() => localStorage.getItem('cheema_founder_name') || "Mohsin Cheema");
  const [founderRole, setFounderRole] = useState(() => localStorage.getItem('cheema_founder_role') || "Founder & CEO — Cheema Digitals");
  const [founderBio, setFounderBio] = useState(() => localStorage.getItem('cheema_founder_bio') || "Mohsin Cheema leads Cheema Digitals with a focus on premium digital marketing, creative strategy, and result-driven business growth. His vision is to help brands build a strong digital presence with professional design, smart campaigns, and modern online solutions.");

  // Dynamic Site Lists
  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('cheema_services_list');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return SERVICES;
  });

  const [portfolio, setPortfolio] = useState(() => {
    const saved = localStorage.getItem('cheema_portfolio_list');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return PORTFOLIO_PROJECTS;
  });

  const [testimonials, setTestimonials] = useState(() => {
    const saved = localStorage.getItem('cheema_testimonials_list');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return TESTIMONIALS;
  });

  const [teamMembers, setTeamMembers] = useState(() => {
    const saved = localStorage.getItem('cheema_team_list');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return TEAM_MEMBERS;
  });

  const DEFAULT_SECTIONS = [
    { id: 'hero', name: 'Hero Banner', visible: true },
    { id: 'logos', name: 'Client Logos', visible: true },
    { id: 'services', name: 'Services', visible: true },
    { id: 'portfolio', name: 'Portfolio', visible: true },
    { id: 'process', name: 'Process / Methodology', visible: true },
    { id: 'ongoing', name: 'Ongoing Collaborations', visible: true },
    { id: 'testimonials', name: 'Testimonials / Reviews', visible: true },
    { id: 'founder', name: 'Founder Highlight', visible: true },
    { id: 'team', name: 'Leadership Team', visible: true },
    { id: 'contact', name: 'Contact Form', visible: true }
  ];

  const [layoutSections, setLayoutSections] = useState<any[]>(() => {
    const saved = localStorage.getItem('cheema_layout_sections');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return DEFAULT_SECTIONS;
  });

  const [customSections, setCustomSections] = useState<any[]>(() => {
    const saved = localStorage.getItem('cheema_custom_sections');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [processSteps, setProcessSteps] = useState<any[]>(() => {
    const saved = localStorage.getItem('cheema_process_list');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { console.error(e); }
    }
    return [
      { 
        title: "Understanding Your Business", 
        desc: "We begin by carefully understanding your business model, goals, and target audience.",
        icon: "Search",
        details: "Our discovery phase is the foundation of your success. We deep-dive into your market presence, identifying untapped opportunities where your competitors are falling short. By aligning our strategy with your core business values, we ensure every marketing dollar is spent with purpose and precision.",
        features: [
          "In-depth Market Analysis",
          "Competitor Benchmarking",
          "Audience Persona Creation",
          "Goal Alignment Sessions"
        ],
        benefits: "Eliminate guesswork and launch campaigns that resonate with your ideal customers from day one.",
        useCases: "Perfect for brands entering new markets or looking to pivot their digital presence for higher profitability."
      },
      { 
        title: "Strategy & Planning", 
        desc: "Based on your requirements, we develop a structured digital marketing strategy for maximum ROI.",
        icon: "Target",
        details: "Action without a plan is just noise. We engineer a bespoke roadmap that utilizes the right mix of platforms and tactics to hit your KPIs. Our tactical plans are flexible enough to adapt to market shifts but rigorous enough to maintain consistent growth trajectories.",
        features: [
          "Budget Optimization Mapping",
          "Platform Selection Strategy",
          "Content Calendar Blueprint",
          "KPI and Analytics Setup"
        ],
        benefits: "Clear transparency on how your investment will be distributed and what specific milestones to expect.",
        useCases: "Essential for established businesses scaling their budget or startups needing a professional go-to-market plan."
      },
      { 
        title: "Creative Design & Visual Content", 
        desc: "We create high-quality graphics and videos that represent your brand professionally and engage your audience.",
        icon: "Palette",
        details: "Design isn't just about looking good; it's about building trust. Our creative team produces high-impact visuals that transform passive scrollers into active leads. We focus on 'conversion-first' aesthetics that maintain your professional brand integrity while driving engagement.",
        features: [
          "High-Retention Video Editing",
          "Ad-Creative Production",
          "Brand Consistent Graphic Assets",
          "Landing Page Visual Design"
        ],
        benefits: "Increase your brand's perceived value and lower your cost-per-click with professional, trustworthy visuals.",
        useCases: "Ideal for e-commerce brands needing fresh ad content or professional services wanting to look 'top-tier'."
      },
      { 
        title: "Campaign Setup & Execution", 
        desc: "We professionally set up and launch campaigns across Facebook, Instagram, and Google Ads.",
        icon: "Rocket",
        details: "The 'Go-Live' phase is where technical precision meets market reality. We handle the complex plumbing of modern ad managers—pixels, tracking, and account structure—ensuring your campaigns launch without technical friction or wasted spend.",
        features: [
          "Multi-Platform Ad Execution",
          "Pixel & API Tracking Setup",
          "A/B Split Testing Frameworks",
          "Copywriting & Creative Deployment"
        ],
        benefits: "Peace of mind knowing your campaigns are structured by experts following latest platform best practices.",
        useCases: "Best for busy business owners who want to delegate the technical complexity of ad platforms to specialists."
      },
      { 
        title: "Optimization & Performance Management", 
        desc: "We continuously monitor performance, analyze data, and optimize campaigns to ensure better ROI.",
        icon: "Settings",
        details: "Launch day is just the beginning. Our true magic happens in the days and weeks that follow. We obsess over the data, killing underperforming ads and scaling the winners. We treat your budget like our own, constantly squeezing more value from every impression.",
        features: [
          "Daily Performance Monitoring",
          "Audience Scaling & Refinement",
          "Bid Strategy Optimization",
          "Creative Refresh Cycles"
        ],
        benefits: "Drastically reduce wasted spend and continuously lower your cost-per-lead over time.",
        useCases: "Mandatory for anyone running long-term growth campaigns where ad fatigue is a potential risk."
      },
      { 
        title: "Growth & Results Delivery", 
        desc: "Our focus is on delivering real business results — including visibility, engagement, and quality leads.",
        icon: "ChartBar",
        details: "We don't deliver just 'vanity metrics'. We focus on the bottom line. Our monthly reporting isn't just a list of numbers; it's a strategic summary of what worked, what we learned, and how we're going to win even bigger next month.",
        features: [
          "Detailed Performance Reporting",
          "ROI and ROAS Data Analysis",
          "Future Scaling Recommendations",
          "Monthly Strategy Review Calls"
        ],
        benefits: "Clear insight into your true business growth and a dedicated partner focused on your long-term success.",
        useCases: "For visionaries who want more than just an agency; they want a growth partner focused on the big picture."
      }
    ];
  });

  // Editor Dialog Active Item State
  const [editingType, setEditingType] = useState<'hero' | 'founder' | 'service' | 'portfolio' | 'testimonial' | 'team' | 'process' | 'custom_section' | null>(null);
  const [editingData, setEditingData] = useState<any>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Custom warning confirm state
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'service' | 'portfolio' | 'testimonial' | 'team' | 'process' | 'custom_section' | null, index: number | null }>({ type: null, index: null });

  // Custom Success Banner Notification 
  const [toastMessage, setToastMessage] = useState("");
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 4500);
  };

  // Check state & persistence updates
  const handleAdminTriggerClick = () => {
    if (!hasPassword) {
      setShowPwdSetupModal(true);
    } else if (!isAdmin) {
      setShowLoginModal(true);
    } else {
      const targetState = !isEditMode;
      setIsEditMode(targetState);
      localStorage.setItem('cheema_edit_mode', String(targetState));
      triggerToast(targetState ? "⚡ Admin Edit Mode is ACTIVE! Double click elements to customize." : "🛡️ Edit mode turned off. Public preview active.");
    }
  };

  const handleSetupPasswordSubmit = (password: string) => {
    localStorage.setItem('cheema_admin_password', password);
    setHasPassword(true);
    setShowPwdSetupModal(false);
    setIsAdmin(true);
    sessionStorage.setItem('cheema_admin_logged', 'true');
    setIsEditMode(true);
    localStorage.setItem('cheema_edit_mode', 'true');
    triggerToast("🎉 Root admin passcode registered! Edit Console Activated!");
  };

  const handleLoginSubmit = (password: string) => {
    const saved = localStorage.getItem('cheema_admin_password');
    if (saved && password === saved) {
      setIsAdmin(true);
      sessionStorage.setItem('cheema_admin_logged', 'true');
      setShowLoginModal(false);
      setIsEditMode(true);
      localStorage.setItem('cheema_edit_mode', 'true');
      triggerToast("🔒 Authorized successfully! Admin functions are now active.");
      return true;
    }
    return false;
  };

  const handleChangePasswordSubmit = (oldP: string, newP: string) => {
    const saved = localStorage.getItem('cheema_admin_password');
    if (saved && oldP === saved) {
      localStorage.setItem('cheema_admin_password', newP);
      setShowChangepwdModal(false);
      triggerToast("🔐 Passcode updated successfully!");
      return true;
    }
    return false;
  };

  const handleSaveChanges = () => {
    localStorage.setItem('cheema_hero_tag', heroTag);
    localStorage.setItem('cheema_hero_title', heroTitle);
    localStorage.setItem('cheema_hero_subtitle', heroSubtitle);
    localStorage.setItem('cheema_founder_name', founderName);
    localStorage.setItem('cheema_founder_role', founderRole);
    localStorage.setItem('cheema_founder_bio', founderBio);
    localStorage.setItem('cheema_services_list', JSON.stringify(services));
    localStorage.setItem('cheema_portfolio_list', JSON.stringify(portfolio));
    localStorage.setItem('cheema_testimonials_list', JSON.stringify(testimonials));
    localStorage.setItem('cheema_team_list', JSON.stringify(teamMembers));
    localStorage.setItem('cheema_layout_sections', JSON.stringify(layoutSections));
    localStorage.setItem('cheema_custom_sections', JSON.stringify(customSections));
    localStorage.setItem('cheema_process_list', JSON.stringify(processSteps));
    triggerToast("💾 Modifications saved and locked to local storage successfully!");
  };

  const handleExitEditMode = () => {
    setIsEditMode(false);
    localStorage.setItem('cheema_edit_mode', 'false');
    triggerToast("🛡️ Exited edit console. Admin menu remains locked.");
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setIsEditMode(false);
    sessionStorage.removeItem('cheema_admin_logged');
    localStorage.setItem('cheema_edit_mode', 'false');
    triggerToast("🚪 Signed out of administrator workspace successfully!");
  };

  // Card list edit actions
  const handleStartEditService = (service: any, index: number) => {
    setEditingType('service');
    setEditingIndex(index);
    setEditingData({ ...service });
  };

  const handleStartAddService = () => {
    setEditingType('service');
    setEditingIndex(null);
    setEditingData({
      title: '',
      description: '',
      icon: 'Globe',
      details: '',
      features: '',
      outcomes: '',
      benefits: '',
      useCases: ''
    });
  };

  const handleStartEditPortfolio = (project: any, index: number) => {
    setEditingType('portfolio');
    setEditingIndex(index);
    setEditingData({ ...project });
  };

  const handleStartAddPortfolio = () => {
    setEditingType('portfolio');
    setEditingIndex(null);
    setEditingData({
      title: '',
      subtitle: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=800&auto=format&fit=crop',
      challenge: '',
      solution: '',
      metrics: '',
      benefits: '',
      useCases: ''
    });
  };

  const handleStartEditTestimonial = (review: any, index: number) => {
    setEditingType('testimonial');
    setEditingIndex(index);
    setEditingData({ ...review });
  };

  const handleStartAddTestimonial = () => {
    setEditingType('testimonial');
    setEditingIndex(null);
    setEditingData({
      name: '',
      role: '',
      city: '',
      text: '',
      rating: 5
    });
  };

  const handleStartEditTeam = (member: any, index: number) => {
    setEditingType('team');
    setEditingIndex(index);
    setEditingData({ ...member });
  };

  const handleStartAddTeam = () => {
    setEditingType('team');
    setEditingIndex(null);
    setEditingData({
      name: '',
      role: '',
      description: ''
    });
  };

  const handleStartEditProcess = (step: any, index: number) => {
    setEditingType('process');
    setEditingIndex(index);
    setEditingData({
      title: step.title,
      desc: step.desc,
      icon: step.icon || 'Search',
      details: step.details || '',
      features: Array.isArray(step.features) ? step.features.join('\n') : step.features || '',
      benefits: step.benefits || '',
      useCases: step.useCases || ''
    });
  };

  const handleStartAddProcess = () => {
    setEditingType('process');
    setEditingIndex(null);
    setEditingData({
      title: '',
      desc: '',
      icon: 'Search',
      details: '',
      features: '',
      benefits: '',
      useCases: ''
    });
  };

  const handleDeleteStepAttempt = (index: number) => {
    setDeleteConfirm({ type: 'process', index });
  };

  const handleStartEditCustomSection = (section: any) => {
    const idx = customSections.findIndex(cs => cs.id === section.id);
    setEditingType('custom_section');
    setEditingIndex(idx >= 0 ? idx : null);
    setEditingData({ ...section });
  };

  const handleStartAddCustomSection = () => {
    setEditingType('custom_section');
    setEditingIndex(null);
    setEditingData({
      id: `custom_section_${Date.now()}`,
      name: `Custom Section ${customSections.length + 1}`,
      title: '',
      subtitle: '',
      content: '',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
    });
  };

  const handleDeleteCustomSectionAttempt = (sectionId: string) => {
    const idx = customSections.findIndex(cs => cs.id === sectionId);
    if (idx >= 0) {
      setDeleteConfirm({ type: 'custom_section', index: idx });
    }
  };

  const handleMoveSectionUp = (index: number) => {
    if (index === 0) return;
    setLayoutSections(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index - 1];
      copy[index - 1] = temp;
      return copy;
    });
    triggerToast("Moved section up in hierarchy!");
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setLayoutSections((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);
        return newItems;
      });
      triggerToast("Section layout rearranged!");
    }
  };

  const handleMoveSectionDown = (index: number) => {
    setLayoutSections(prev => {
      if (index === prev.length - 1) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index + 1];
      copy[index + 1] = temp;
      return copy;
    });
    triggerToast("Moved section down in hierarchy!");
  };

  const handleToggleSectionVisibility = (index: number) => {
    setLayoutSections(prev => prev.map((s, i) => i === index ? { ...s, visible: !s.visible } : s));
    triggerToast("Toggled section visibility layout rule!");
  };

  const handleResetSectionLayout = () => {
    if (window.confirm("Restore layout? This will revert section order, visibility, and delete customized custom sections from active layout flow. Proceed?")) {
      setLayoutSections(DEFAULT_SECTIONS);
      setCustomSections([]);
      localStorage.setItem('cheema_layout_sections', JSON.stringify(DEFAULT_SECTIONS));
      localStorage.setItem('cheema_custom_sections', JSON.stringify([]));
      triggerToast("🔄 Section configurations reverted to standard deployment settings!");
    }
  };

  const handleDeleteServiceAttempt = (index: number) => {
    setDeleteConfirm({ type: 'service', index });
  };

  const handleDeletePortfolioAttempt = (index: number) => {
    setDeleteConfirm({ type: 'portfolio', index });
  };

  const handleDeleteTestimonialAttempt = (index: number) => {
    setDeleteConfirm({ type: 'testimonial', index });
  };

  const handleDeleteTeamAttempt = (index: number) => {
    setDeleteConfirm({ type: 'team', index });
  };

  const executeDelete = () => {
    const { type, index } = deleteConfirm;
    if (index === null) return;
    if (type === 'service') {
      setServices(prev => prev.filter((_, i) => i !== index));
      triggerToast("Deleted service card from strategy deck.");
    } else if (type === 'portfolio') {
      setPortfolio(prev => prev.filter((_, i) => i !== index));
      triggerToast("Deleted portfolio piece from work showcase.");
    } else if (type === 'testimonial') {
      setTestimonials(prev => prev.filter((_, i) => i !== index));
      triggerToast("Deleted review item.");
    } else if (type === 'team') {
      setTeamMembers(prev => prev.filter((_, i) => i !== index));
      triggerToast("Removed staff leadership profile.");
    } else if (type === 'process') {
      setProcessSteps(prev => prev.filter((_, i) => i !== index));
      triggerToast("Deleted process step from workflow.");
    } else if (type === 'custom_section') {
      const targetSect = customSections[index];
      if (targetSect) {
        setLayoutSections(prev => prev.filter(s => s.id !== targetSect.id));
        setCustomSections(prev => prev.filter((_, i) => i !== index));
        triggerToast("Removed custom section completely.");
      }
    }
    setDeleteConfirm({ type: null, index: null });
  };

  const handleEditFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingType === 'hero') {
      setHeroTag(editingData.tag);
      setHeroTitle(editingData.title);
      setHeroSubtitle(editingData.subtitle);
      triggerToast("Hero panel texts loaded. Remember to click Save Changes to persist!");
    } else if (editingType === 'founder') {
      setFounderName(editingData.name);
      setFounderRole(editingData.role);
      setFounderBio(editingData.bio);
      triggerToast("Founder biography loaded. Click Save Changes to lock!");
    } else if (editingType === 'service') {
      const processedFeatures = typeof editingData.features === 'string'
        ? editingData.features.split('\n').map((s: string) => s.trim()).filter((s: string) => s !== '')
        : editingData.features;
      const card = { ...editingData, features: processedFeatures };
      if (editingIndex !== null) {
        setServices(prev => prev.map((s, i) => i === editingIndex ? card : s));
      } else {
        setServices(prev => [...prev, card]);
      }
      triggerToast("Service expertises deck refined! Remember to Save Changes.");
    } else if (editingType === 'portfolio') {
      const processedMetrics = typeof editingData.metrics === 'string'
        ? editingData.metrics.split('\n').map((s: string) => s.trim()).filter((s: string) => s !== '')
        : editingData.metrics;
      const card = { ...editingData, metrics: processedMetrics };
      if (editingIndex !== null) {
        setPortfolio(prev => prev.map((p, i) => i === editingIndex ? card : p));
      } else {
        setPortfolio(prev => [...prev, card]);
      }
      triggerToast("Portfolio work gallery updated!");
    } else if (editingType === 'testimonial') {
      if (editingIndex !== null) {
        setTestimonials(prev => prev.map((t, i) => i === editingIndex ? editingData : t));
      } else {
        setTestimonials(prev => [editingData, ...prev]);
      }
      triggerToast("Testimonials catalog refreshed!");
    } else if (editingType === 'team') {
      if (editingIndex !== null) {
        setTeamMembers(prev => prev.map((t, i) => i === editingIndex ? editingData : t));
      } else {
        setTeamMembers(prev => [...prev, editingData]);
      }
      triggerToast("Team roster synchronized!");
    } else if (editingType === 'process') {
      const processedFeatures = typeof editingData.features === 'string'
        ? editingData.features.split('\n').map((s: string) => s.trim()).filter((s: string) => s !== '')
        : editingData.features;
      const step = { ...editingData, features: processedFeatures };
      if (editingIndex !== null) {
        setProcessSteps(prev => prev.map((s, i) => i === editingIndex ? step : s));
      } else {
        setProcessSteps(prev => [...prev, step]);
      }
      triggerToast("Process strategic framework optimized!");
    } else if (editingType === 'custom_section') {
      if (editingIndex !== null) {
        setCustomSections(prev => prev.map((cs, i) => i === editingIndex ? editingData : cs));
        setLayoutSections(prev => prev.map(s => s.id === editingData.id ? { ...s, name: editingData.name } : s));
      } else {
        setCustomSections(prev => [...prev, editingData]);
        setLayoutSections(prev => [...prev, { id: editingData.id, name: editingData.name, visible: true }]);
      }
      triggerToast("Custom section configuration completed!");
    }
    setEditingType(null);
    setEditingData(null);
    setEditingIndex(null);
  };

  const openContactModal = (data?: any) => {
    if (data && (data._reactName || data.nativeEvent || data.target || typeof data.preventDefault === 'function')) {
      setFormData(undefined);
    } else {
      setFormData(data);
    }
    setIsContactModalOpen(true);
  };

  // Keyboard shortcut listener to reveal portal triggers
  useEffect(() => {
    let keystrokeMap = '';
    const handleCapture = (e: KeyboardEvent) => {
      keystrokeMap += e.key.toLowerCase();
      if (keystrokeMap.endsWith('admin')) {
        handleAdminTriggerClick();
        keystrokeMap = '';
      }
      if (keystrokeMap.length > 20) keystrokeMap = keystrokeMap.slice(-10);
    };
    window.addEventListener('keypress', handleCapture);
    return () => window.removeEventListener('keypress', handleCapture);
  }, [hasPassword, isAdmin, isEditMode]);

  return (
    <div className="min-h-screen text-on-background font-inter selection:bg-white/30 selection:text-white overflow-x-hidden relative">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] bg-[#0b0c14] overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[#4a25e1] rounded-full blur-[160px] opacity-[0.18]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#8b5cf6] rounded-full blur-[140px] opacity-[0.12]"></div>
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] bg-[#2e2a5e] rounded-full blur-[130px] opacity-25"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay"></div>
      </div>
      
      <ProgressBar />
      <Navbar 
        onContactClick={openContactModal} 
        isAdmin={isAdmin} 
        isEditMode={isEditMode} 
        onAdminClick={handleAdminTriggerClick}
        onLogoDoubleClick={handleAdminTriggerClick}
      />
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={layoutSections.map(s => s.id)}
          strategy={verticalListSortingStrategy}
        >
          {layoutSections.map((sect, index) => {
            const canMoveUp = index > 0;
            const canMoveDown = index < layoutSections.length - 1;

            const renderSectionElement = () => {
          switch (sect.id) {
            case 'hero':
              return (
                <Hero 
                  onContactClick={openContactModal} 
                  isEditMode={isEditMode}
                  heroTag={heroTag}
                  heroTitle={heroTitle}
                  heroSubtitle={heroSubtitle}
                  onEdit={() => {
                    setEditingType('hero');
                    setEditingIndex(null);
                    setEditingData({ tag: heroTag, title: heroTitle, subtitle: heroSubtitle });
                  }}
                />
              );
            case 'logos':
              return <InfiniteLogoScroll />;
            case 'services':
              return (
                <Services 
                  isEditMode={isEditMode}
                  services={services}
                  onEditService={handleStartEditService}
                  onAddService={handleStartAddService}
                  onDeleteService={handleDeleteServiceAttempt}
                  onMoveServiceUp={(idx) => setServices(prev => {
                    if (idx <= 0) return prev;
                    const arr = [...prev];
                    [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                    return arr;
                  })}
                  onMoveServiceDown={(idx) => setServices(prev => {
                    if (idx >= prev.length - 1) return prev;
                    const arr = [...prev];
                    [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                    return arr;
                  })}
                />
              );
            case 'portfolio':
              return (
                <Portfolio 
                  onContactClick={openContactModal} 
                  isEditMode={isEditMode}
                  portfolio={portfolio}
                  onEditPortfolio={handleStartEditPortfolio}
                  onAddPortfolio={handleStartAddPortfolio}
                  onDeletePortfolio={handleDeletePortfolioAttempt}
                  onMovePortfolioUp={(idx) => setPortfolio(prev => {
                    if (idx <= 0) return prev;
                    const arr = [...prev];
                    [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                    return arr;
                  })}
                  onMovePortfolioDown={(idx) => setPortfolio(prev => {
                    if (idx >= prev.length - 1) return prev;
                    const arr = [...prev];
                    [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                    return arr;
                  })}
                />
              );
            case 'process':
              return (
                <Process 
                  isEditMode={isEditMode}
                  steps={processSteps}
                  onEditStep={handleStartEditProcess}
                  onAddStep={handleStartAddProcess}
                  onDeleteStep={handleDeleteStepAttempt}
                  onMoveStepUp={(idx) => setProcessSteps(prev => {
                    if (idx <= 0) return prev;
                    const arr = [...prev];
                    [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                    return arr;
                  })}
                  onMoveStepDown={(idx) => setProcessSteps(prev => {
                    if (idx >= prev.length - 1) return prev;
                    const arr = [...prev];
                    [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                    return arr;
                  })}
                />
              );
            case 'ongoing':
              return (
                <OngoingProjects 
                  isEditMode={isEditMode}
                />
              );
            case 'testimonials':
              return (
                <Testimonials 
                  isEditMode={isEditMode}
                  testimonials={testimonials}
                  onEditTestimonial={handleStartEditTestimonial}
                  onAddTestimonial={handleStartAddTestimonial}
                  onDeleteTestimonial={handleDeleteTestimonialAttempt}
                  onSubmitReview={(newReview) => setTestimonials(prev => {
                    const next = [newReview, ...prev];
                    localStorage.setItem('cheema_testimonials_list', JSON.stringify(next));
                    return next;
                  })}
                  onMoveUp={(idx) => setTestimonials(prev => {
                    if (idx <= 0) return prev;
                    const arr = [...prev];
                    [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                    return arr;
                  })}
                  onMoveDown={(idx) => setTestimonials(prev => {
                    if (idx >= prev.length - 1) return prev;
                    const arr = [...prev];
                    [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                    return arr;
                  })}
                />
              );
            case 'founder':
              return (
                <FounderHighlight 
                  isEditMode={isEditMode}
                  founderName={founderName}
                  founderRole={founderRole}
                  founderBio={founderBio}
                  onEdit={() => {
                    setEditingType('founder');
                    setEditingIndex(null);
                    setEditingData({ name: founderName, role: founderRole, bio: founderBio });
                  }}
                />
              );
            case 'team':
              return (
                <Team 
                  isEditMode={isEditMode}
                  teamMembers={teamMembers}
                  onEditTeam={handleStartEditTeam}
                  onAddTeam={handleStartAddTeam}
                  onDeleteTeam={handleDeleteTeamAttempt}
                  onMoveUp={(idx) => setTeamMembers(prev => {
                    if (idx <= 0) return prev;
                    const arr = [...prev];
                    [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                    return arr;
                  })}
                  onMoveDown={(idx) => setTeamMembers(prev => {
                    if (idx >= prev.length - 1) return prev;
                    const arr = [...prev];
                    [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                    return arr;
                  })}
                />
              );
            case 'contact':
              return <Contact onContactClick={openContactModal} />;
            default: {
              const customSect = customSections.find(cs => cs.id === sect.id);
              if (!customSect) return null;
              return (
                <CustomSectionRenderer
                  section={customSect}
                  isEditMode={isEditMode}
                  onEdit={() => handleStartEditCustomSection(customSect)}
                  onDelete={() => handleDeleteCustomSectionAttempt(sect.id)}
                />
              );
            }
          }
        };

        return (
          <SectionContainer
            key={sect.id}
            id={sect.id}
            name={sect.name}
            visible={sect.visible !== false}
            isEditMode={isEditMode}
            onMoveUp={() => handleMoveSectionUp(index)}
            onMoveDown={() => handleMoveSectionDown(index)}
            onToggleVisibility={() => handleToggleSectionVisibility(index)}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
          >
            {renderSectionElement()}
          </SectionContainer>
        );
      })}
        </SortableContext>
      </DndContext>
      <Footer 
        onPrivacyClick={() => setShowPrivacyModal(true)} 
        onTermsClick={() => setShowTermsModal(true)} 
        onAdminTrigger={handleAdminTriggerClick}
      />
      <WhatsAppFab />

      {/* --- SUCCESS TOAST BUBBLE --- */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -40, x: "-50%" }}
            className="fixed top-24 left-1/2 z-[200] px-6 py-3.5 bg-gradient-to-r from-emerald-500/90 to-indigo-500/90 border border-emerald-400/30 text-white font-semibold text-xs rounded-full shadow-[0_12px_30px_rgba(16,185,129,0.35)] backdrop-blur-md flex items-center gap-2.5"
          >
            <Check className="w-4 h-4 text-emerald-300 animate-bounce" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ADMIN BOTTOM DASHBOARD PANELS (CMS CONTROLLER) --- */}
      {isAdmin && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#07080f]/80 backdrop-blur-3xl border border-white/10 p-4 rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 max-w-4xl w-[92%] transition-all duration-300">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isEditMode ? 'bg-emerald-400' : 'bg-yellow-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isEditMode ? 'bg-emerald-500' : 'bg-yellow-500'}`}></span>
            </span>
            <span className="text-white text-[11px] font-black tracking-widest font-mono uppercase">
              {isEditMode ? "⚡ Console: Edit Mode ACTIVE" : "🛡️ Console: Edit Mode LOCKED"}
            </span>
          </div>
          <div className="flex items-center flex-wrap gap-2">
            <button
              onClick={() => {
                const targetState = !isEditMode;
                setIsEditMode(targetState);
                localStorage.setItem('cheema_edit_mode', String(targetState));
                triggerToast(targetState ? "⚡ Admin Edit Mode is ACTIVE! Customize elements freely." : "🛡️ Edit mode locked. Showing standard visitor view.");
              }}
              className={`px-4.5 py-2 hover:scale-[1.02] active:scale-95 cursor-pointer rounded-xl font-extrabold text-[10px] tracking-widest uppercase transition-all duration-300 border ${
                isEditMode 
                  ? "bg-yellow-500/10 hover:bg-yellow-500/20 border-yellow-500/30 text-yellow-500" 
                  : "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-400"
              }`}
            >
              {isEditMode ? "Exit Edit Mode" : "Enter Edit Mode"}
            </button>
            
            {isEditMode && (
              <>
                <button
                  type="button"
                  onClick={handleStartAddCustomSection}
                  className="px-4.5 py-2 hover:scale-[1.02] active:scale-95 cursor-pointer rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-550/35 text-indigo-300 font-extrabold text-[10px] tracking-widest uppercase transition-all"
                >
                  ➕ Add Section
                </button>
                <button
                  type="button"
                  onClick={handleResetSectionLayout}
                  className="px-4.5 py-2 hover:scale-[1.02] active:scale-95 cursor-pointer rounded-xl bg-orange-500/15 hover:bg-orange-500/25 border border-orange-550/35 text-orange-300 font-extrabold text-[10px] tracking-widest uppercase transition-all"
                >
                  🔄 Reset Layout
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="px-4.5 py-2 hover:scale-[1.02] active:scale-95 cursor-pointer rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#8b5cf6] text-white font-extrabold text-[10px] tracking-widest uppercase flex items-center gap-1.5 shadow-[0_4px_15px_rgba(139,92,246,0.3)] transition-all"
                >
                  Save Changes
                </button>
              </>
            )}

            <button
              onClick={() => setShowChangepwdModal(true)}
              className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white font-extrabold text-[9px] tracking-widest uppercase transition-all"
            >
              Change Password
            </button>

            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 font-extrabold text-[9px] tracking-widest uppercase transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* --- FIRST TIME PASSWORD CONFIG DIALOG --- */}
      <AnimatePresence>
        {showPwdSetupModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-[#080911] border border-white/10 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.9)] text-center overflow-hidden"
            >
              <button 
                onClick={() => setShowPwdSetupModal(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#a78bfa]/15 border border-[#a78bfa]/30 flex items-center justify-center text-[#a78bfa] mb-4">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black font-lexend text-white">Setup Admin Password</h3>
                <p className="text-xs text-white/50 mt-1 font-inter">Create a password to secure and access your administration dashboard.</p>
              </div>

              <form onSubmit={(e: any) => {
                e.preventDefault();
                const pwd = e.target.pwd.value;
                const confirm = e.target.confirm.value;
                if (pwd !== confirm) {
                  alert("Passwords do not match!");
                  return;
                }
                handleSetupPasswordSubmit(pwd);
              }} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">Choose New Password</label>
                  <input
                    required
                    name="pwd"
                    type="password"
                    placeholder="Minimum 6 characters recommended..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">Confirm New Password</label>
                  <input
                    required
                    name="confirm"
                    type="password"
                    placeholder="Repeat chosen password..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 mt-2 bg-gradient-to-r from-emerald-400 to-[#6366f1] text-white text-xs font-black tracking-widest uppercase rounded-xl shadow-[0_4px_15px_rgba(16,185,129,0.35)] hover:scale-[1.01] active:scale-95 transition-all font-mono cursor-pointer"
                >
                  Create Admin Profile
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- STANDARD ADMIN LOGON DIALOG --- */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-[#080911] border border-white/10 rounded-[2.5rem] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.8)] text-center overflow-hidden"
            >
              <button 
                onClick={() => setShowLoginModal(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#a78bfa]/15 border border-[#a78bfa]/30 flex items-center justify-center text-[#a78bfa] mb-4">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black font-lexend text-white">Administrator Logon</h3>
                <p className="text-xs text-white/50 mt-1 font-inter">Enter password to enable administration panel.</p>
              </div>

              <form onSubmit={(e: any) => {
                e.preventDefault();
                const pwd = e.target.pwd.value;
                const ok = handleLoginSubmit(pwd);
                if (!ok) {
                  alert("Incorrect password. Access denied.");
                }
              }} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">Password</label>
                  <input
                    required
                    name="pwd"
                    type="password"
                    placeholder="Enter owner pass..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 mt-2 bg-gradient-to-r from-[#a78bfa] to-[#8b5cf6] text-white text-xs font-black tracking-widest uppercase rounded-xl shadow-[0_4px_15px_rgba(139,92,246,0.3)] hover:scale-[1.01] active:scale-95 transition-all font-mono cursor-pointer"
                >
                  Verify Access
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- CHANGE PASSWORD DIALOG --- */}
      <AnimatePresence>
        {showChangepwdModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-[#080911] border border-white/10 rounded-[2.5rem] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.8)] text-center overflow-hidden"
            >
              <button 
                onClick={() => setShowChangepwdModal(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <h3 className="text-xl font-black font-lexend text-white">Change Admin Password</h3>
                <p className="text-xs text-white/50 mt-1 font-inter">Provide your old passcode then registers a new one.</p>
              </div>

              <form onSubmit={(e: any) => {
                e.preventDefault();
                const oldP = e.target.oldP.value;
                const newP = e.target.newP.value;
                const confirm = e.target.confirm.value;
                if (newP !== confirm) {
                  alert("New passwords do not match!");
                  return;
                }
                const ok = handleChangePasswordSubmit(oldP, newP);
                if (!ok) {
                  alert("Old password incorrect. Change aborted.");
                }
              }} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">Old Password</label>
                  <input
                    required
                    name="oldP"
                    type="password"
                    placeholder="Current passcode..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">New Password</label>
                  <input
                    required
                    name="newP"
                    type="password"
                    placeholder="New passcode..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono">Confirm New Password</label>
                  <input
                    required
                    name="confirm"
                    type="password"
                    placeholder="Verify new passcode..."
                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-[#a78bfa]/40 text-white text-sm px-4 py-3 rounded-xl outline-none transition-all font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 mt-2 bg-gradient-to-r from-emerald-400 to-[#6366f1] text-white text-xs font-black tracking-widest uppercase rounded-xl shadow-[0_4px_15px_rgba(16,185,129,0.3)] hover:scale-[1.01] active:scale-95 transition-all font-mono cursor-pointer"
                >
                  Update Passcode
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- DELETION VERIFICATION DIALOG --- */}
      <AnimatePresence>
        {deleteConfirm.index !== null && (
          <div className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-[#11080b] border border-red-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.9)] text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4 animate-bounce">
                <Trash className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black font-lexend text-white">Confirm Permanent Deletion</h3>
              <p className="text-xs text-white/60 leading-relaxed mt-2 font-inter">
                Are you sure you want to delete this content piece permanently? This action cannot be undone and will modify your active site layout.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setDeleteConfirm({ type: null, index: null })}
                  className="flex-1 py-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white font-bold text-xs tracking-wide transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={executeDelete}
                  className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs tracking-wide shadow-[0_4px_12px_rgba(239,68,68,0.3)] hover:scale-[1.01] transition-all cursor-pointer"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- GENERAL CONTENT COMPONENT PROPERTY EDITOR MODAL --- */}
      <AnimatePresence>
        {editingType && editingType !== 'hero' && editingType !== 'founder' && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#080911] border border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.8)] my-8"
            >
              <button 
                onClick={() => {
                  setEditingType(null);
                  setEditingData(null);
                  setEditingIndex(null);
                }}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono bg-[#a78bfa]/10 px-3 py-1 rounded-full border border-[#a78bfa]/25">
                  Dynamic Card Form
                </span>
                <h3 className="text-2xl font-black font-lexend text-white mt-1.5 capitalize">
                  {editingIndex !== null ? `Edit ${editingType}` : `Create New ${editingType}`}
                </h3>
                <p className="text-xs text-white/50 mt-1 font-inter">Manage fields for this responsive piece of components.</p>
              </div>

              <form onSubmit={handleEditFormSubmit} className="space-y-4">
                {/* --- CUSTOM FORMS ON TYPE --- */}
                {editingType === 'service' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Service Title</label>
                        <input
                          required
                          type="text"
                          value={editingData.title}
                          onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Lucide Icon (e.g. Globe, Film)</label>
                        <select
                          value={editingData.icon}
                          onChange={(e) => setEditingData({ ...editingData, icon: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        >
                          {Object.keys(iconMap).map(iconName => (
                            <option key={iconName} value={iconName} className="bg-[#0b0c14]">{iconName}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Overview Description</label>
                      <textarea
                        required
                        rows={2}
                        value={editingData.description}
                        onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">In-Depth Details</label>
                      <textarea
                        required
                        rows={2}
                        value={editingData.details}
                        onChange={(e) => setEditingData({ ...editingData, details: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Expected Outcomes</label>
                        <input
                          required
                          type="text"
                          value={editingData.outcomes}
                          onChange={(e) => setEditingData({ ...editingData, outcomes: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Core Benefit</label>
                        <input
                          required
                          type="text"
                          value={editingData.benefits}
                          onChange={(e) => setEditingData({ ...editingData, benefits: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Best Use Cases</label>
                      <input
                        required
                        type="text"
                        value={editingData.useCases}
                        onChange={(e) => setEditingData({ ...editingData, useCases: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Sub-Features list (one per line)</label>
                      <textarea
                        rows={3}
                        defaultValue={Array.isArray(editingData.features) ? editingData.features.join('\n') : editingData.features}
                        onChange={(e) => setEditingData({ ...editingData, features: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none font-mono"
                        placeholder="e.g. Meta Google Optimization"
                      />
                    </div>
                  </div>
                )}

                {editingType === 'portfolio' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Project Title</label>
                        <input
                          required
                          type="text"
                          value={editingData.title}
                          onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Subtitle / Category</label>
                        <input
                          required
                          type="text"
                          value={editingData.subtitle}
                          onChange={(e) => setEditingData({ ...editingData, subtitle: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Brief Description</label>
                      <textarea
                        required
                        rows={2}
                        value={editingData.description}
                        onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                    <ImageUpload 
                      label="Showcase Image" 
                      value={editingData.image} 
                      onChange={(base64) => setEditingData({ ...editingData, image: base64 })} 
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">The Challenge</label>
                        <textarea
                          required
                          rows={2}
                          value={editingData.challenge}
                          onChange={(e) => setEditingData({ ...editingData, challenge: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">The Solution</label>
                        <textarea
                          required
                          rows={2}
                          value={editingData.solution}
                          onChange={(e) => setEditingData({ ...editingData, solution: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Project Benefits</label>
                        <input
                          required
                          type="text"
                          value={editingData.benefits}
                          onChange={(e) => setEditingData({ ...editingData, benefits: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Primary Use Cases</label>
                        <input
                          required
                          type="text"
                          value={editingData.useCases}
                          onChange={(e) => setEditingData({ ...editingData, useCases: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Campaign Performance Metrics (one per line)</label>
                      <textarea
                        rows={3}
                        defaultValue={Array.isArray(editingData.metrics) ? editingData.metrics.join('\n') : editingData.metrics}
                        onChange={(e) => setEditingData({ ...editingData, metrics: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none font-mono"
                        placeholder="e.g. CPA conversion reduced"
                      />
                    </div>
                  </div>
                )}

                {editingType === 'testimonial' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Client Name</label>
                        <input
                          required
                          type="text"
                          value={editingData.name}
                          onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Role / Tag</label>
                        <input
                          required
                          type="text"
                          value={editingData.role}
                          onChange={(e) => setEditingData({ ...editingData, role: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">City / Location</label>
                        <input
                          required
                          type="text"
                          value={editingData.city}
                          onChange={(e) => setEditingData({ ...editingData, city: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Review Text</label>
                      <textarea
                        required
                        rows={3}
                        value={editingData.text}
                        onChange={(e) => setEditingData({ ...editingData, text: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Star Rating (1 to 5)</label>
                      <input
                        required
                        type="number"
                        min={1}
                        max={5}
                        value={editingData.rating}
                        onChange={(e) => setEditingData({ ...editingData, rating: parseInt(e.target.value) || 5 })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                      />
                    </div>
                  </div>
                )}

                {editingType === 'team' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Staff Name</label>
                        <input
                          required
                          type="text"
                          value={editingData.name}
                          onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Position / Title</label>
                        <input
                          required
                          type="text"
                          value={editingData.role}
                          onChange={(e) => setEditingData({ ...editingData, role: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Bio & Responsibilities</label>
                      <textarea
                        required
                        rows={3}
                        value={editingData.description}
                        onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                  </div>
                )}

                {editingType === 'process' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Step Title</label>
                        <input
                          required
                          type="text"
                          value={editingData.title}
                          onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Icon (Lucide Name)</label>
                        <select
                          value={editingData.icon}
                          onChange={(e) => setEditingData({ ...editingData, icon: e.target.value })}
                          className="w-full bg-[#0d0f1a] border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        >
                          <option value="Search">Search</option>
                          <option value="Target">Target</option>
                          <option value="Palette">Palette</option>
                          <option value="Rocket">Rocket</option>
                          <option value="Settings">Settings</option>
                          <option value="ChartBar">ChartBar</option>
                          <option value="Zap">Zap</option>
                          <option value="Heart">Heart</option>
                          <option value="Globe">Globe</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Short Card Summary</label>
                      <input
                        required
                        type="text"
                        value={editingData.desc}
                        onChange={(e) => setEditingData({ ...editingData, desc: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Full Detail Description (Overlay View)</label>
                      <textarea
                        required
                        rows={3}
                        value={editingData.details}
                        onChange={(e) => setEditingData({ ...editingData, details: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Phase Milestones (One per line)</label>
                      <textarea
                        required
                        rows={3}
                        value={editingData.features}
                        onChange={(e) => setEditingData({ ...editingData, features: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none"
                        placeholder="Milestone 1&#10;Milestone 2&#10;Milestone 3"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Strategic Benefit</label>
                        <input
                          required
                          type="text"
                          value={editingData.benefits}
                          onChange={(e) => setEditingData({ ...editingData, benefits: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Best For / Use Cases</label>
                        <input
                          required
                          type="text"
                          value={editingData.useCases}
                          onChange={(e) => setEditingData({ ...editingData, useCases: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {editingType === 'custom_section' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Section Label / ID</label>
                        <input
                          required
                          disabled={editingIndex !== null}
                          type="text"
                          value={editingData.id}
                          onChange={(e) => setEditingData({ ...editingData, id: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none disabled:opacity-50"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Admin List Name</label>
                        <input
                          required
                          type="text"
                          value={editingData.name}
                          onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Display Title</label>
                        <input
                          required
                          type="text"
                          value={editingData.title}
                          onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Subtitle / Tagline</label>
                        <input
                          type="text"
                          value={editingData.subtitle}
                          onChange={(e) => setEditingData({ ...editingData, subtitle: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <ImageUpload 
                      label="Display Image" 
                      value={editingData.image} 
                      onChange={(base64) => setEditingData({ ...editingData, image: base64 })} 
                    />
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Body Content Text</label>
                      <textarea
                        required
                        rows={5}
                        value={editingData.content}
                        onChange={(e) => setEditingData({ ...editingData, content: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-[#0a0b12] text-xs p-3 rounded-lg outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingType(null);
                      setEditingData(null);
                      setEditingIndex(null);
                    }}
                    className="flex-1 py-3 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs tracking-wider uppercase transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-emerald-400 to-[#6366f1] text-white rounded-xl font-bold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(16,185,129,0.20)] hover:scale-[1.01] active:scale-95 transition-all outline-none"
                  >
                    Load to Page
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- HERO & FOUNDER TEXT BLOCKS GENERAL EDITOR DIALOG --- */}
      <AnimatePresence>
        {editingType && (editingType === 'hero' || editingType === 'founder') && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-[#080911] border border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
            >
              <button 
                onClick={() => {
                  setEditingType(null);
                  setEditingData(null);
                }}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono bg-[#a78bfa]/10 px-3 py-1 rounded-full border border-[#a78bfa]/25">
                  Text Segment Editor
                </span>
                <h3 className="text-2xl font-black font-lexend text-white mt-1.5">
                  {editingType === 'hero' ? 'Edit Hero Main Banner' : 'Edit Founder Credentials'}
                </h3>
                <p className="text-xs text-white/50 mt-1 font-inter">Recraft branding statements of this layout section.</p>
              </div>

              <form onSubmit={handleEditFormSubmit} className="space-y-4">
                {editingType === 'hero' && (
                  <div className="space-y-4 text-left">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Hero Subsection Tagline</label>
                      <input
                        required
                        type="text"
                        value={editingData.tag}
                        onChange={(e) => setEditingData({ ...editingData, tag: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Headlines Title</label>
                      <textarea
                        required
                        rows={2}
                        value={editingData.title}
                        onChange={(e) => setEditingData({ ...editingData, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none leading-relaxed"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Subtitle Explanation text</label>
                      <textarea
                        required
                        rows={3}
                        value={editingData.subtitle}
                        onChange={(e) => setEditingData({ ...editingData, subtitle: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                {editingType === 'founder' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Founder Full Name</label>
                        <input
                          required
                          type="text"
                          value={editingData.name}
                          onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Role Banner Description</label>
                        <input
                          required
                          type="text"
                          value={editingData.role}
                          onChange={(e) => setEditingData({ ...editingData, role: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase font-mono">Biography / Vision Summary</label>
                      <textarea
                        required
                        rows={4}
                        value={editingData.bio}
                        onChange={(e) => setEditingData({ ...editingData, bio: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 text-white text-xs p-3 rounded-lg outline-none resize-none leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingType(null);
                      setEditingData(null);
                    }}
                    className="flex-1 py-3 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs tracking-wider uppercase transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-[#a78bfa] to-[#6366f1] text-white rounded-xl font-bold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(139,92,246,0.20)] hover:scale-[1.01] active:scale-95 transition-all outline-none"
                  >
                    Apply Texts
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <PrivacyPolicyModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />
      <TermsConditionsModal isOpen={showTermsModal} onClose={() => setShowTermsModal(false)} />
      <PremiumContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} initialFormData={formData} />
    </div>
  );
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-[#8b5cf6] origin-[0%] z-[60]"
      style={{ scaleX }}
    />
  );
}

function Navbar({ 
  onContactClick,
  isAdmin,
  isEditMode,
  onAdminClick,
  onLogoDoubleClick
}: { 
  onContactClick: () => void;
  isAdmin: boolean;
  isEditMode: boolean;
  onAdminClick: () => void;
  onLogoDoubleClick: () => void;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useScrollSpy(['home', 'services', 'portfolio', 'process', 'ongoing-collaborations', 'testimonials', 'founder', 'leadership', 'contact']);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Process', id: 'process' },
    { name: 'Active Collaboration', id: 'ongoing-collaborations' },
    { name: 'Reviews', id: 'testimonials' },
    { name: 'Founder', id: 'founder' },
    { name: 'Leadership', id: 'leadership' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-4 right-4 z-50 md:left-1/2 md:-translate-x-1/2 md:max-w-7xl md:w-full"
    >
      <div className="bg-white/[0.06] backdrop-blur-[24px] backdrop-saturate-150 border border-white/10 rounded-[1.25rem] shadow-[0_8px_32px_rgba(0,0,0,0.25)] overflow-hidden">
        <div className="max-w-[1340px] mx-auto flex justify-between items-center px-4 sm:px-6 h-20">
          <a href="#home" onClick={(e) => scrollTo(e, 'home')} onDoubleClick={onLogoDoubleClick}>
            <Logo />
          </a>
          <div className="hidden lg:flex gap-0.5 xl:gap-1.5 bg-white/5 p-1 rounded-full border border-white/5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  className={cn(
                    "relative font-inter text-[10.5px] xl:text-[11.5px] font-black uppercase tracking-widest flex items-center justify-center whitespace-nowrap rounded-full px-2.5 xl:px-4.5 py-2.5 transition-all duration-500",
                    isActive 
                      ? "text-white" 
                      : "text-white/40 hover:text-white"
                  )}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navBubble"
                      className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-[0_4px_12px_rgba(255,255,255,0.1)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all duration-300"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-white/10"
            >
              <div className="flex flex-col py-4 px-4 bg-black/20 backdrop-blur-3xl">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      className={cn(
                        "relative font-inter text-xs font-bold uppercase tracking-widest py-3 px-4 rounded-xl transition-all duration-300",
                        isActive 
                          ? "text-white bg-white/10" 
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      )}
                      href={`#${item.id}`}
                      onClick={(e) => scrollTo(e, item.id)}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

function Hero({ 
  onContactClick, 
  isEditMode, 
  heroTag, 
  heroTitle, 
  heroSubtitle, 
  onEdit 
}: { 
  onContactClick: () => void; 
  isEditMode: boolean; 
  heroTag: string; 
  heroTitle: string; 
  heroSubtitle: string; 
  onEdit: () => void;
}) {
  const [showAnalytics, setShowAnalytics] = useState(false);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 px-4 md:px-8 overflow-hidden" id="home">
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-[#7c3aed]/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-[glow-pulse_5s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-[#3b82f6]/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none animate-[glow-pulse_7s_ease-in-out_infinite_reverse]" />
      <div className="max-w-[1280px] mx-auto w-full grid lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 relative group"
        >
          {isEditMode && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="absolute -top-6 -left-4 z-30 p-2.5 rounded-xl bg-[#a78bfa]/25 hover:bg-[#a78bfa]/45 border border-[#a78bfa]/40 text-[#a78bfa] hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-black font-mono shadow-md hover:shadow-[0_0_15px_rgba(167,139,250,0.5)] hover:-translate-y-1"
              title="Edit Hero Segment Content"
            >
              <PenTool className="w-3.5 h-3.5 animate-pulse" /> Edit Hero Section
            </button>
          )}

          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-[0_4px_15px_rgba(255,255,255,0.05)]">
            <Rocket className="text-[#a78bfa] w-4 h-4 animate-float" />
            <span className="text-[11px] font-bold text-white/90 uppercase tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">{heroTag}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-[2.5rem] sm:text-[3.75rem] lg:text-[4.5rem] font-black text-white font-lexend leading-[1.05] tracking-tighter drop-shadow-2xl">
            {heroTitle}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg text-white/80 max-w-xl leading-relaxed drop-shadow-md">
            {heroSubtitle}
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4 z-20">
            <motion.button 
              onClick={onContactClick}
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center bg-gradient-to-r from-white to-white/90 text-[#0b0914] text-base font-bold px-10 py-4 rounded-full shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.4)] transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Start Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.6 }}
          className="relative h-[500px] md:h-[650px] w-full rounded-[3rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-3xl p-4 shadow-[0_0_50px_rgba(74,37,225,0.3)] animate-float-reverse hover-tilt"
        >
          <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-[#130f26]">
            <img
              src={campaignGrowthVisualization}
              alt="Digital Marketing Campaign Growth Visualization"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-1000 ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914] via-transparent to-transparent"></div>
            
            <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 1.2, duration: 0.8 }}
               className="absolute bottom-6 left-6 right-6 p-4 rounded-[2rem] bg-[#1d1933]/90 border border-white/10 backdrop-blur-xl flex items-center justify-between cursor-pointer group active:scale-95 transition-all shadow-2xl"
               onClick={() => setShowAnalytics(!showAnalytics)}
            >
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#4a25e1]/30 flex items-center justify-center group-hover:bg-[#4a25e1]/50 transition-colors">
                    <TrendingUp className="w-6 h-6 text-[#a78bfa] group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Campaign Active</h4>
                    <p className="text-[#a78bfa] text-[13px] font-black tracking-wide">+124% Growth</p>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                 <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest hidden sm:block">View Analytics</span>
                 <motion.div
                   animate={{ rotate: showAnalytics ? 90 : 0 }}
                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
                 >
                   <ChevronRight className={cn("w-5 h-5 transition-colors", showAnalytics ? "text-[#a78bfa]" : "text-white/40")} />
                 </motion.div>
               </div>

               {/* Digital Analytics Popup */}
               <AnimatePresence>
                 {showAnalytics && (
                   <motion.div
                     initial={{ opacity: 0, y: 10, scale: 0.95 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     exit={{ opacity: 0, y: 10, scale: 0.95 }}
                     transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                     onClick={(e) => e.stopPropagation()}
                     className="absolute bottom-full left-0 right-0 mb-4 p-6 bg-[#0b0c14]/95 border border-white/20 rounded-[2.5rem] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 cursor-default"
                   >
                     <div className="flex items-center justify-between mb-6">
                       <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-[#a78bfa]/10 flex items-center justify-center">
                           <ChartBar className="w-4 h-4 text-[#a78bfa]" />
                         </div>
                         <h5 className="text-white font-black text-xs uppercase tracking-widest">Digital Analytics</h5>
                       </div>
                       <div className="flex items-center gap-1">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         <span className="text-green-500 text-[10px] font-black uppercase tracking-tight">Live Data</span>
                       </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                       {[
                         { label: 'Reach', value: '84.2k', progress: 85, icon: Users },
                         { label: 'Engagement', value: '12.4%', progress: 65, icon: Zap },
                         { label: 'Clicks', value: '4.2k', progress: 45, icon: MousePointerClick },
                         { label: 'Conversions', value: '2.8%', progress: 30, icon: Target },
                       ].map((stat, i) => (
                         <div key={i} className="space-y-2">
                           <div className="flex items-center justify-between">
                             <div className="flex items-center gap-1.5 text-white/40">
                               <stat.icon className="w-3 h-3" />
                               <span className="text-[10px] font-bold uppercase tracking-tight">{stat.label}</span>
                             </div>
                             <span className="text-white font-black text-[11px]">{stat.value}</span>
                           </div>
                           <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                             <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${stat.progress}%` }}
                               transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                               className="h-full bg-[#a78bfa] shadow-[0_0_8px_rgba(167,139,250,0.5)]"
                             />
                           </div>
                         </div>
                       ))}
                     </div>

                     <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                       <p className="text-white/30 text-[9px] font-medium leading-relaxed">
                         Real-time tracking powered by Cheema Digitals AI
                       </p>
                       <div className="flex -space-x-2">
                         {[1, 2, 3].map((n) => (
                           <div key={n} className="w-5 h-5 rounded-full border-2 border-[#0b0c14] bg-white/10 overflow-hidden">
                             <img src={`https://i.pravatar.cc/100?img=${n + 10}`} alt="Analyst" className="w-full h-full object-cover" />
                           </div>
                         ))}
                       </div>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfiniteLogoScroll() {
  const logos = [
    { name: "Google Ads", icon: Target },
    { name: "Meta Ads", icon: Share2 },
    { name: "Shopify", icon: Layout },
    { name: "Mailchimp", icon: Mail },
    { name: "TikTok Ads", icon: Video },
    { name: "Analytics", icon: ChartBar },
    { name: "Clutch", icon: Search },
    { name: "HubSpot", icon: Users }
  ];

  return (
    <div className="py-12 relative overflow-hidden bg-white/[0.02] border-y border-white/5 backdrop-blur-sm">
      <div className="flex animate-infinite-scroll">
        {[...logos, ...logos].map((logo, idx) => (
          <div key={idx} className="flex items-center gap-3 px-12 opacity-40 hover:opacity-100 transition-opacity whitespace-nowrap grayscale hover:grayscale-0">
            <logo.icon className="w-6 h-6 text-white" />
            <span className="text-white font-lexend font-bold text-sm tracking-widest uppercase">{logo.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SERVICES = [
  {
    title: 'Digital Marketing',
    description: 'Comprehensive strategies to elevate brand visibility and drive measurable conversions across all digital touchpoints.',
    icon: Globe,
    details: 'Our digital marketing ecosystem is designed to amplify your brand voice where it matters most. We don\'t just chase clicks; we engineer experiences that convert.',
    features: [
      'Omnichannel Strategy Development',
      'Search Engine Optimization (SEO)',
      'Content Marketing & Strategy',
      'Conversion Rate Optimization'
    ],
    outcomes: 'Expect an average 40% increase in qualified traffic and 25% growth in customer retention within the first 6 months.',
    benefits: 'Build long-term brand equity and a sustainable pipeline of incoming leads.',
    useCases: 'Perfect for established businesses looking to modernize their acquisition channels.'
  },
  {
    title: 'Ad Management',
    description: 'Targeted campaigns across Facebook, Instagram, and Google Ads engineered for maximum ROI and lead performance.',
    icon: MousePointerClick,
    details: 'Stop wasting budget on broad targeting. We use data-driven segments and hyper-local optimization to put your solution in front of the exact person searching for it.',
    features: [
      'Meta (Facebook/Instagram) Ads',
      'Google Search & Display Network',
      'TikTok Ad Campaigns',
      'Retargeting & LAL Strategy'
    ],
    outcomes: 'Our clients consistently see a 4x–7x ROAS (Return on Ad Spend) through precise targeting and creative testing.',
    benefits: 'Instant visibility and immediate traffic to your highest-converting offers.',
    useCases: 'Ideal for e-commerce stores or service providers looking for rapid sales growth.'
  },
  {
    title: 'Graphic Designing',
    description: 'Striking visual identities and creative assets that capture attention and communicate your brand story with precision.',
    icon: PenTool,
    details: 'Visual communication is the heartbeat of your brand. We design with intent, ensuring every pixel aligns with your core values and market positioning.',
    features: [
      'Brand Identity & Logo Design',
      'UI/UX Web & Mobile Design',
      'Social Media Creative Bundles',
      'Print & Digital Marketing Assets'
    ],
    outcomes: 'Transform your professional image with a consistent visual language that increases perceived brand value by up to 60%.',
    benefits: 'Consistent, premium look that instills confidence and professional trust in your audience.',
    useCases: 'Essential for companies undergoing a rebrand or launching new high-end products.'
  },
  {
    title: 'Video Editing',
    description: 'High-impact motion graphics and cinematic video content engineered to trend on modern high-speed digital platforms.',
    icon: Film,
    details: 'In the age of short-form content, attention is the currency. We create high-retention video assets that stop the scroll and drive engagement across TikTok, Reels, and YouTube.',
    features: [
      'Cinematic Short-Form Editing',
      '2D/3D Motion Graphics',
      'Color Grading & Professional Audio',
      'Storyboarding & Content Flow'
    ],
    outcomes: 'Boost engagement rates by 3x and triple your average watch time with psychology-backed editing techniques.',
    benefits: 'Viral-potential content that makes your brand "trend" and builds massive social proof.',
    useCases: 'Crucial for influencers, coaches, and brands scaling via TikTok and Instagram Reels.'
  }
];

function Services({ 
  isEditMode, 
  services, 
  onEditService, 
  onAddService, 
  onDeleteService,
  onMoveServiceUp,
  onMoveServiceDown
}: { 
  isEditMode: boolean; 
  services: any[]; 
  onEditService: (s: any, idx: number) => void; 
  onAddService: () => void; 
  onDeleteService: (idx: number) => void; 
  onMoveServiceUp?: (idx: number) => void;
  onMoveServiceDown?: (idx: number) => void;
}) {
  const [selectedService, setSelectedService] = useState<any | null>(null);

  return (
    <section className="py-24 px-4 md:px-8 relative z-10" id="services">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white font-lexend tracking-tight">Our Expertise</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Precision-engineered solutions tailored to dominate your specific market niche.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedService(service)}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="group relative bg-white/[0.04] border border-white/10 rounded-[3rem] p-8 cursor-pointer backdrop-blur-2xl flex flex-col hover:bg-white/[0.06] hover:border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-all overflow-hidden glass-card hover-tilt"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {isEditMode && (
                  <div className="absolute top-4 right-4 z-25 flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveServiceUp?.(index);
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveServiceDown?.(index);
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditService(service, index);
                      }}
                      className="p-2 rounded-lg bg-[#a78bfa]/20 hover:bg-[#a78bfa]/40 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer"
                      title="Edit Service Details"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteService(index);
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/35 text-red-400 hover:text-white transition-all cursor-pointer"
                      title="Delete Service"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/5 group-hover:bg-[#4a25e1] flex items-center justify-center mb-6 transition-all duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(74,37,225,0.4)]">
                  <Icon className="text-[#8b5cf6] group-hover:text-white transition-colors duration-500 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide drop-shadow-md">{service.title}</h3>
                <p className="text-[15px] text-white/70 leading-relaxed font-medium">
                  {service.description}
                </p>
              </motion.div>
            );
          })}

          {isEditMode && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              onClick={onAddService}
              className="group relative bg-white/[0.01] border-2 border-dashed border-white/10 hover:border-[#a78bfa]/40 rounded-[3rem] p-8 cursor-pointer backdrop-blur-2xl flex flex-col items-center justify-center min-h-[220px] text-center transition-all duration-500 animate-pulse hover:animate-none shadow-[0_4px_24px_rgba(0,0,0,0.1)] hover:bg-[#a78bfa]/5"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 group-hover:bg-[#a78bfa] flex items-center justify-center mb-4 transition-all duration-500">
                <Plus className="text-white group-hover:scale-110 transition-transform w-5 h-5 pointer-events-none" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Add New Service</h3>
              <p className="text-xs text-white/40 max-w-[180px]">Expand your professional expertises list.</p>
            </motion.div>
          )}
        </div>
      </div>

      <ServiceDetailModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
      />
    </section>
  );
}

const PORTFOLIO_PROJECTS = [
  {
    title: "Social Media Campaign (Real Estate)",
    subtitle: "Facebook & Instagram Ads",
    description: "We created high-converting ad creatives and targeted campaigns for a real estate client, helping them generate quality leads and improve brand visibility.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
    challenge: "The client was struggling to reach potential home buyers and was generating low-quality leads through traditional advertising methods.",
    solution: "We implemented a hyper-targeted Facebook and Instagram ad campaign, utilizing dynamic real estate ads and retargeting pixel data.",
    metrics: ["300% increase in lead volume", "45% reduction in CPA", "Over 2M impressions"],
    benefits: "Direct access to high-intent buyers and a massive reduction in wasted marketing spend.",
    useCases: "Highly effective for real estate developers and agencies looking for rapid inventory movement."
  },
  {
    title: "Graphic Designing",
    subtitle: "Brand Identity & Visuals",
    description: "Crafted stunning visual assets, custom logos, and engaging marketing materials designed to elevate brand presence in a crowded market.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
    challenge: "The brand lacked a cohesive visual identity, causing confusion among their target demographic and hindering brand recall.",
    solution: "We developed a comprehensive brand kit, including a modernized logo, consistent color palettes, typography, and marketing templates.",
    metrics: ["150% increase in brand mentions", "Complete brand rollout in 4 weeks", "Award-winning design package"],
    benefits: "Stronger brand authority and an instantly recognizable presence across all platforms.",
    useCases: "Perfect for brands moving from local to regional or national competition levels."
  },
  {
    title: "Video Editing",
    subtitle: "E-commerce",
    description: "Edited engaging short videos and ad creatives that helped increase product visibility and audience interaction.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
    challenge: "E-commerce client had low engagement rates on product description pages and social media channels.",
    solution: "We produced high-energy, fast-paced product showcase videos optimized for TikTok, Instagram Reels, and YouTube Shorts.",
    metrics: ["5x engagement rate on social media", "35% higher conversion rate on product pages", "Over 500k organic views"],
    benefits: "Increased 'dwell-time' and significantly higher conversion rates on direct-to-consumer websites.",
    useCases: "Essential for jewelry, fashion, and gadget brands where visual demonstration is the key to sales."
  },
  {
    title: "Social Media Management",
    subtitle: "Content & Strategy",
    description: "Managed complete social media accounts with creative posts, branding, and regular content scheduling.",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=800&auto=format&fit=crop",
    challenge: "The client did not have the internal resources for consistent posting, leading to a stagnant follower count and low community interaction.",
    solution: "We took over complete account management, creating a 30-day rolling content calendar, interactive stories, and prompt community engagement protocols.",
    metrics: ["120% organic follower growth", "Consistent posting 5x a week", "250% increase in community engagement"],
    benefits: "Active, thriving community and consistent brand voice without the burden of daily management.",
    useCases: "Ideal for busy founders and teams who value social presence but lack the time for daily upkeep."
  },
  {
    title: "Google Ads and Meta Ads",
    subtitle: "Search Optimization",
    description: "Created and optimized Google Ads campaigns to improve search visibility and drive targeted traffic.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    challenge: "High cost-per-click and low conversion rates on existing search campaigns due to broad matching and poor ad copy.",
    solution: "We restructured the account using Single Keyword Ad Groups (SKAGs), updated ad copy for higher CTR, and implemented rigorous negative keyword lists.",
    metrics: ["50% reduction in CPC", "2x increase in Conversion Rate", "Top 3 positions for primary keywords"],
    benefits: "Maximum efficiency for every search dollar and dominance in primary commercial search terms.",
    useCases: "Crucial for service-based businesses in high-competition industries like legal, insurance, or repairs."
  },
  {
    title: "Website Design Project",
    subtitle: "Business Website",
    description: "Designed a modern, responsive website with a clean layout and user-friendly structure.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    challenge: "Client possessed an outdated, slow website that was not mobile-responsive, resulting in a high bounce rate.",
    solution: "We designed and developed a custom, lightning-fast website focusing on mobile-first design, intuitive navigation, and clear calls to action.",
    metrics: ["60% decrease in bounce rate", "Sub-2 second page load time", "95+ Core Web Vitals score"],
    benefits: "A permanent, high-performance digital asset that works as a silent salesperson 24/7.",
    useCases: "A must-have for any modern business wanting to convert digital traffic into booked appointments or sales."
  }
];

function Portfolio({ 
  onContactClick, 
  isEditMode, 
  portfolio, 
  onEditPortfolio, 
  onAddPortfolio, 
  onDeletePortfolio,
  onMovePortfolioUp,
  onMovePortfolioDown
}: { 
  onContactClick: () => void;
  isEditMode: boolean;
  portfolio: any[];
  onEditPortfolio: (p: any, idx: number) => void;
  onAddPortfolio: () => void;
  onDeletePortfolio: (idx: number) => void;
  onMovePortfolioUp?: (idx: number) => void;
  onMovePortfolioDown?: (idx: number) => void;
}) {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Close modal when pressing Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <section className="py-24 px-4 md:px-8 relative z-10" id="portfolio">
      <div className="max-w-[1280px] mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: '-50px' }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white font-lexend tracking-tight">Our Work</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mt-4 mb-16">
            A showcase of our most impactful digital campaigns and creative projects.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {portfolio.map((project, idx) => (
             <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="group relative h-[420px] rounded-[3rem] overflow-hidden bg-[#130f26] border border-white/10 cursor-pointer hover:shadow-2xl hover:shadow-[#a78bfa]/30 transition-all duration-700 glass-card hover-tilt"
                onClick={() => setSelectedProject(project)}
             >
               <img 
                 src={project.image} 
                 alt={project.title}
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914] via-[#0b0914]/80 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />
               
               {isEditMode && (
                 <div className="absolute top-4 right-4 z-25 flex flex-col gap-1.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMovePortfolioUp?.(idx);
                      }}
                      className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMovePortfolioDown?.(idx);
                      }}
                      className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditPortfolio(project, idx);
                      }}
                      className="p-2.5 rounded-lg bg-[#a78bfa]/20 hover:bg-[#a78bfa]/40 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer shadow-md"
                      title="Edit Case Study details"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePortfolio(idx);
                      }}
                      className="p-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/35 text-red-400 hover:text-white transition-all cursor-pointer shadow-md"
                      title="Delete Portfolio Case"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                 </div>
               )}

               <div className="absolute inset-x-0 bottom-0 p-8 text-left flex flex-col justify-end transform transition-transform duration-500">
                  <span className="text-[#a78bfa] text-xs font-bold tracking-widest uppercase mb-2 block">{project.subtitle}</span>
                  <h3 className="text-xl font-bold text-white font-lexend mb-3 leading-tight">{project.title}</h3>
                  <p className="text-sm text-white/70 line-clamp-2 leading-relaxed mb-6">{project.description}</p>
                  <div className="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full glass-bubble text-xs font-black tracking-widest uppercase border border-white/10">
                    Learn More <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
               </div>
             </motion.div>
           ))}

           {isEditMode && (
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
               onClick={onAddPortfolio}
               className="group relative h-[420px] bg-white/[0.01] border-2 border-dashed border-white/10 hover:border-[#a78bfa]/40 rounded-[3rem] p-8 cursor-pointer backdrop-blur-2xl flex flex-col items-center justify-center text-center transition-all duration-500 animate-pulse hover:animate-none shadow-[0_4px_24px_rgba(0,0,0,0.1)] hover:bg-[#a78bfa]/5"
             >
               <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 group-hover:bg-[#a78bfa] flex items-center justify-center mb-4 transition-all duration-500">
                 <Plus className="text-white group-hover:scale-110 transition-transform w-5 h-5 pointer-events-none" />
               </div>
               <h3 className="text-base font-bold text-white mb-1">Add Case Study</h3>
               <p className="text-xs text-white/40 max-w-[180px]">Showcase another premium marketing success story.</p>
             </motion.div>
           )}
        </div>
        </div>
      
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0b0c14]/40 backdrop-blur-3xl border border-white/20 rounded-[3rem] shadow-2xl flex flex-col md:flex-row group"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center rounded-full glass-bubble text-white/80 hover:text-white border border-white/10"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image Section */}
              <div className="w-full md:w-2/5 h-64 md:h-auto shrink-0 relative overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="absolute inset-0 w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0b0c14] via-[#0b0c14]/20 to-transparent" />
              </div>

              {/* Content Section */}
              <div className="p-8 md:p-12 flex flex-col relative z-0 flex-1">
                <span className="text-[#a78bfa] text-xs font-black tracking-[0.2em] uppercase mb-3 block">
                  {selectedProject.subtitle}
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-white font-lexend mb-8 leading-tight">
                  {selectedProject.title}
                </h3>
                
                <div className="space-y-10">
                  <div className="relative">
                    <div className="absolute -left-6 top-0 w-1 h-full bg-[#a78bfa]/30 rounded-full" />
                    <h4 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-3">The Challenge</h4>
                    <p className="text-white/70 leading-relaxed text-sm md:text-base font-medium">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-6 top-0 w-1 h-full bg-[#a78bfa]/30 rounded-full" />
                    <h4 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-3">The Solution</h4>
                    <p className="text-white/70 leading-relaxed text-sm md:text-base font-medium">
                      {selectedProject.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-4">Impact & Results</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedProject.metrics.map((metric, i) => (
                        <div key={i} className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
                          <div className="w-8 h-8 rounded-full bg-[#a78bfa]/10 flex items-center justify-center shrink-0">
                            <TrendingUp className="w-4 h-4 text-[#a78bfa]" />
                          </div>
                          <span className="text-white/90 text-sm font-bold tracking-wide">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-[#a78bfa]/5 border border-[#a78bfa]/10 p-6 rounded-[2rem]">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-5 h-5 text-[#a78bfa]" />
                        <h4 className="text-[#a78bfa] font-lexend text-sm uppercase tracking-widest font-black">Strategic Benefit</h4>
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed tracking-wide italic leading-relaxed">{selectedProject.benefits}</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-5 h-5 text-white/40" />
                        <h4 className="text-white/40 font-lexend text-sm uppercase tracking-widest font-black">Best For</h4>
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed">{selectedProject.useCases}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10">
                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      onContactClick();
                    }} 
                    className="inline-flex bg-white text-black px-10 py-4 rounded-full font-black text-sm tracking-widest uppercase hover:bg-white/90 active:scale-95 shadow-[0_10px_30px_rgba(255,255,255,0.2)] transition-all items-center gap-2"
                  >
                    Start a Similar Project <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Process({ 
  isEditMode, 
  steps, 
  onEditStep, 
  onAddStep, 
  onDeleteStep,
  onMoveStepUp,
  onMoveStepDown
}: { 
  isEditMode: boolean; 
  steps: any[]; 
  onEditStep: (s: any, idx: number) => void; 
  onAddStep: () => void; 
  onDeleteStep: (idx: number) => void; 
  onMoveStepUp?: (idx: number) => void;
  onMoveStepDown?: (idx: number) => void;
}) {
  const [selectedStep, setSelectedStep] = useState<any | null>(null);

  return (
    <section className="py-24 px-4 md:px-8 relative z-10" id="process">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: '-50px' }}
           className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white font-lexend tracking-tight">Our Process</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mt-4">
            A structured approach to transforming your vision into measurable business growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = iconMap[step.icon] || Globe;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedStep(step)}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="group relative bg-white/[0.04] border border-white/10 rounded-[3rem] p-8 cursor-pointer backdrop-blur-2xl flex flex-col hover:bg-white/[0.06] hover:border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-all overflow-hidden glass-card hover-tilt"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {isEditMode && (
                  <div className="absolute top-4 right-4 z-25 flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveStepUp?.(idx);
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveStepDown?.(idx);
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditStep(step, idx);
                      }}
                      className="p-2 rounded-lg bg-[#a78bfa]/20 hover:bg-[#a78bfa]/40 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer"
                      title="Edit Process Step Details"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteStep(idx);
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/35 text-red-400 hover:text-white transition-all cursor-pointer"
                      title="Delete Process Step"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/5 group-hover:bg-[#4a25e1] flex items-center justify-center shrink-0 transition-all duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(74,37,225,0.4)]">
                    <Icon className="text-[#8b5cf6] group-hover:text-white transition-colors duration-500 w-6 h-6" />
                  </div>
                  <div className="text-4xl font-black text-white/10 group-hover:text-[#a78bfa]/20 transition-colors duration-300 font-lexend">
                    0{idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide drop-shadow-md">{step.title}</h3>
                <p className="text-[15px] text-white/70 leading-relaxed font-medium">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}

          {isEditMode && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={onAddStep}
              className="group relative bg-white/[0.01] border-2 border-dashed border-white/10 hover:border-[#a78bfa]/40 rounded-[3rem] p-8 cursor-pointer backdrop-blur-2xl flex flex-col items-center justify-center min-h-[220px] text-center transition-all duration-500 animate-pulse hover:animate-none shadow-md hover:bg-[#a78bfa]/5"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 group-hover:bg-[#a78bfa] flex items-center justify-center mb-4 transition-all duration-500">
                <Plus className="text-white group-hover:scale-110 transition-transform w-5 h-5 pointer-events-none" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Add New Step</h3>
              <p className="text-xs text-white/40 max-w-[180px]">Add another phase to your strategy framework.</p>
            </motion.div>
          )}
        </div>
      </div>
      <ProcessDetailModal 
        step={selectedStep} 
        onClose={() => setSelectedStep(null)} 
      />
    </section>
  );
}

function ProcessDetailModal({ step, onClose }: { step: any; onClose: () => void }) {
  if (!step) return null;
  const Icon = iconMap[step.icon] || Globe;

  return (
    <AnimatePresence>
      {step && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
            className="relative w-full max-w-2xl bg-[#0b0c14] border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between p-8 border-b border-white/5 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#a78bfa]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-lexend">{step.title}</h3>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Process Insight</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/50 transition-all"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-10">
              <div>
                <h4 className="text-white font-lexend text-lg mb-3">Professional Strategy</h4>
                <p className="text-white/60 leading-relaxed text-sm">
                  {step.details}
                </p>
              </div>

              <div>
                <h4 className="text-white font-lexend text-lg mb-4">Phase Milestones</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {step.features.map((feature: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                      <Check className="w-4 h-4 text-[#a78bfa] shrink-0" />
                      <span className="text-sm text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-[#a78bfa]/5 border border-[#a78bfa]/10 p-6 rounded-[2rem]">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-[#a78bfa]" />
                    <h4 className="text-[#a78bfa] font-lexend text-sm uppercase tracking-widest font-black">Strategic Benefit</h4>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{step.benefits}</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-white/40" />
                    <h4 className="text-white/40 font-lexend text-sm uppercase tracking-widest font-black">Best For</h4>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{step.useCases}</p>
                </div>
              </div>
              
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-3 bg-white text-black font-black py-5 rounded-full transition-all text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Understood
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const TEAM_MEMBERS = [
  {
    name: "Hira Yaseen",
    role: "Executive Secretary",
    description: "Assists the CEO with scheduling, communication, and administrative tasks while ensuring efficient coordination and smooth business operations.",
    socials: { facebook: "https://www.facebook.com/?_rdc=1&_rdr#", instagram: "https://instagram.com/" }
  },
  {
    name: "Ali Haider",
    role: "Video Editor",
    description: "A master of motion storytelling, creating high-impact reels and cinematic ad creatives for digital engagement.",
    socials: { facebook: "https://www.facebook.com/?_rdc=1&_rdr#", instagram: "https://instagram.com/" }
  },
  {
    name: "Ray Fahad",
    role: "Ads Specialist",
    description: "Expert in scaling brands through precision targeting on Facebook, Instagram, and Google Ads platforms.",
    socials: { facebook: "https://www.facebook.com/?_rdc=1&_rdr#", instagram: "https://instagram.com/" }
  },
  {
    name: "Zoya Khan",
    role: "Social Media Manager",
    description: "Driven by community engagement, managing content pipelines that foster deep audience connections.",
    socials: { facebook: "https://www.facebook.com/?_rdc=1&_rdr#", instagram: "https://instagram.com/" }
  },
  {
    name: "Zainab Malik",
    role: "Content Writer",
    description: "Writes professional captions, ad copy, and marketing content that connects with the audience and drives results.",
    socials: { facebook: "https://www.facebook.com/?_rdc=1&_rdr#", instagram: "https://instagram.com/" }
  }
];

function Team({ 
  isEditMode, 
  teamMembers, 
  onEditTeam, 
  onAddTeam, 
  onDeleteTeam,
  onMoveUp,
  onMoveDown
}: { 
  isEditMode: boolean; 
  teamMembers: any[]; 
  onEditTeam: (t: any, idx: number) => void; 
  onAddTeam: () => void; 
  onDeleteTeam: (idx: number) => void; 
  onMoveUp?: (idx: number) => void;
  onMoveDown?: (idx: number) => void;
}) {
  return (
    <section className="py-24 px-4 md:px-8 relative z-10" id="leadership">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: '-50px' }}
           className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white font-lexend tracking-tight">Leadership</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mt-4">
            The visionary minds driving Cheema Digitals toward global excellence.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {teamMembers.map((member, idx) => (
             <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="group relative bg-white/[0.04] border border-white/10 rounded-[3rem] p-8 md:p-10 cursor-pointer backdrop-blur-2xl flex flex-col justify-between hover:bg-white/[0.06] hover:border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-all glass-card hover-tilt"
             >
               {isEditMode && (
                 <div className="absolute top-4 right-4 z-40 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       onMoveUp?.(idx);
                     }}
                     className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                     title="Move Up"
                   >
                     <ChevronUp className="w-3.5 h-3.5" />
                   </button>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       onMoveDown?.(idx);
                     }}
                     className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                     title="Move Down"
                   >
                     <ChevronDown className="w-3.5 h-3.5" />
                   </button>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       onEditTeam(member, idx);
                     }}
                     className="p-2.5 rounded-lg bg-[#a78bfa]/20 hover:bg-[#a78bfa]/40 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer shadow-md"
                     title="Edit Member details"
                   >
                     <PenTool className="w-3.5 h-3.5" />
                   </button>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       onDeleteTeam(idx);
                     }}
                     className="p-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/35 text-red-400 hover:text-white transition-all cursor-pointer shadow-md"
                     title="Delete Member"
                   >
                     <Trash className="w-3.5 h-3.5" />
                   </button>
                 </div>
               )}
               <div>
                 <h3 className="text-3xl font-black text-white font-lexend tracking-tight mb-4 transition-all duration-500 whitespace-nowrap">
                   {member.name}
                 </h3>
                 <div className="inline-flex items-center px-3 py-1 rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#a78bfa] text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-6">
                    {member.role}
                 </div>
                 <p className="text-[15px] sm:text-base text-white/70 leading-relaxed font-medium">
                    {member.description}
                 </p>
               </div>
               <div className="w-12 h-px bg-white/20 mt-10 group-hover:w-full group-hover:bg-[#8b5cf6]/50 transition-all duration-500" />
             </motion.div>
           ))}
        </div>
        {isEditMode && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <button
              onClick={onAddTeam}
              className="px-8 py-4 rounded-full bg-white/5 border border-dashed border-white/20 text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3 mx-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Member
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function FounderHighlight() {
  return (
    <section className="py-24 px-4 md:px-8 relative z-10 overflow-hidden" id="founder">
      {/* High-end ambient highlight glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#a78bfa]/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#4a25e1]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-[#a78bfa] font-lexend tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Meet the Founder
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#a78bfa] to-[#6366f1] mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(167,139,250,0.5)]" />
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ 
              y: -8,
              transition: { duration: 0.3 }
            }}
            className="group relative max-w-xl w-full border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-3xl shadow-[0_24px_60px_rgba(0,0,0,0.4)] transition-all overflow-hidden hover-tilt glass-card"
          >
            {/* Subtle glow border */}
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-[#a78bfa]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-550 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a78bfa]/30 to-transparent" />

            <div className="relative flex flex-col items-center">
              {/* Profile Image with subtle glow & glassmorphic frame */}
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[450px] rounded-[2.5rem] overflow-hidden mb-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#0b0c14]/50 group-hover:border-[#a78bfa]/25 transition-all duration-500">
                <img
                  src={mohsinCheema}
                  alt="Mohsin Cheema"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              </div>

              {/* Bio & Details */}
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-black text-white font-lexend tracking-tight mb-2">
                  Mohsin Cheema
                </h3>
                <p className="text-xs sm:text-sm font-bold tracking-widest text-[#a78bfa] uppercase mb-6 bg-white/[0.04] border border-white/5 px-4 py-2 rounded-full inline-block backdrop-blur-sm shadow-sm">
                  Founder & CEO — Cheema Digitals
                </p>
                <p className="text-white/70 leading-relaxed font-normal text-sm sm:text-base max-w-md mx-auto">
                  Mohsin Cheema leads Cheema Digitals with a focus on premium digital marketing, creative strategy, and result-driven business growth. His vision is to help brands build a strong digital presence with professional design, smart campaigns, and modern online solutions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    rating: 5,
    text: "Cheema Digitals completely transformed our online presence. Within weeks, we started getting real leads and consistent growth.",
    name: "Ahmed R.",
    role: "Business Owner",
    city: "Lahore"
  },
  {
    rating: 5,
    text: "Highly professional team. Their social media strategy helped us scale our brand faster than expected.",
    name: "Sana K.",
    role: "Founder",
    city: "Sahiwal"
  },
  {
    rating: 5,
    text: "One of the best digital marketing agencies in Pakistan. Clean design, fast delivery, and excellent communication.",
    name: "Usman T.",
    role: "CEO",
    city: "Arifwala"
  },
  {
    rating: 5,
    text: "ہماری سیلز میں واضح اضافہ ہوا ہے۔ ٹیم بہت cooperative ہے اور results واقعی deliver کرتی ہے۔",
    name: "Ali M.",
    role: "E-commerce Owner",
    city: "Sahiwal"
  },
  {
    rating: 5,
    text: "From branding to ads, everything was handled perfectly. Truly a premium experience.",
    name: "Hira A.",
    role: "Startup Owner",
    city: "Lahore"
  }
];

function Testimonials({ 
  isEditMode, 
  testimonials, 
  onEditTestimonial, 
  onAddTestimonial, 
  onDeleteTestimonial,
  onSubmitReview,
  onMoveUp,
  onMoveDown
}: { 
  isEditMode: boolean; 
  testimonials: any[]; 
  onEditTestimonial: (t: any, idx: number) => void; 
  onAddTestimonial: () => void; 
  onDeleteTestimonial: (idx: number) => void; 
  onSubmitReview?: (review: any) => void;
  onMoveUp?: (idx: number) => void;
  onMoveDown?: (idx: number) => void;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New review form fields
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || !city.trim()) return;

    const newReview = {
      rating,
      text: text.trim(),
      name: name.trim(),
      role: role.trim() || 'Client',
      city: city.trim()
    };

    onSubmitReview?.(newReview);
    setIsModalOpen(false);

    // Reset fields
    setName('');
    setRole('');
    setCity('');
    setRating(5);
    setText('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="py-24 px-4 md:px-8 relative z-10 overflow-hidden" id="testimonials">
      {/* Particles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-[#a78bfa]/20 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-3 h-3 rounded-full bg-[#4a25e1]/20 animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 rounded-full bg-white/10 animate-pulse" />
      </div>
      <div className="max-w-[1280px] mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: '-50px' }}
           className="mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white font-lexend tracking-tight">Trusted by Leading Brands Across Pakistan 🇵🇰</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Real Results. Real Clients. Digital Growth That Delivers.</p>
          <div className="inline-flex items-center gap-2 bg-white/5 py-2 px-4 rounded-full border border-white/10 mt-6">
            <span className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </span>
            <span className="text-white font-bold text-sm tracking-widest">4.9 / 5 Average Rating</span>
            <span className="text-white/40 text-sm">Based on 120+ Happy Clients in Pakistan</span>
          </div>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                className="group relative bg-white/[0.04] border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-2xl hover:bg-white/[0.06] hover:border-white/20 transition-all glass-card shadow-[0_4px_24px_rgba(0,0,0,0.15)] text-left flex flex-col justify-between hover-tilt"
              >
                  {isEditMode && (
                    <div className="absolute top-4 right-4 z-40 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveUp?.(idx);
                        }}
                        className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                        title="Move Up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveDown?.(idx);
                        }}
                        className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white/50 hover:text-white transition-all cursor-pointer shadow-md"
                        title="Move Down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditTestimonial(t, idx);
                        }}
                        className="p-2.5 rounded-lg bg-[#a78bfa]/20 hover:bg-[#a78bfa]/40 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer shadow-md"
                        title="Edit Review details"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTestimonial(idx);
                        }}
                        className="p-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/35 text-red-400 hover:text-white transition-all cursor-pointer shadow-md"
                        title="Delete Review"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <div>
                    <div className="flex text-yellow-400 mb-6">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current shimmer-star" />)}
                    </div>
                    <p className="text-white/80 text-lg italic mb-8 min-h-[100px]">"{t.text}"</p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#4a25e1] flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {t.name.split(' ').map(s => s[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-bold truncate">{t.name}</p>
                      <p className="text-white/50 text-xs font-medium uppercase tracking-wider truncate">{t.role} • {t.city}</p>
                    </div>
                  </div>
              </motion.div>
            ))}
        </motion.div>

        {/* Add Review Action Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          {isEditMode ? (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onAddTestimonial}
              className="px-8 py-4 rounded-full bg-white/5 border border-dashed border-white/20 text-white font-black text-sm uppercase tracking-widest shadow-[0_10px_35px_rgba(0,0,0,0.3)] hover:bg-white/10 transition-all flex items-center gap-3 mx-auto"
            >
              <Plus className="w-4 h-4" />
              Add New Review
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-white font-black text-sm uppercase tracking-widest shadow-[0_10px_35px_rgba(139,92,246,0.3)] hover:shadow-[0_15px_40px_rgba(139,92,246,0.5)] transition-all flex items-center gap-3 mx-auto"
            >
              <PenTool className="w-4 h-4" />
              Add Your Review
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* New Review Submission Form Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-[#0b0c14]/95 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-10 shadow-[0_24px_50px_rgba(0,0,0,0.6)] overflow-hidden text-left z-10"
            >
              {/* Glow effects */}
              <div className="absolute top-0 right-1/4 w-32 h-32 bg-[#a78bfa]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-[#4a25e1]/10 rounded-full blur-2xl pointer-events-none" />

              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 relative z-10">
                <h3 className="text-2xl font-black text-white font-lexend tracking-tight">Share Your Experience</h3>
                <p className="text-white/60 text-sm mt-2">
                  We are proud to serve amazing businesses across Pakistan. Let us know how we did.
                </p>
              </div>

              <form onSubmit={handleReviewSubmit} className="space-y-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Full Name</label>
                    <input 
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ahmed Raza"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Designation / Role</label>
                    <input 
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Director, Owner"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">City Name</label>
                    <input 
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Peshawar, Multan, Karachi"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Your Rating</label>
                    <div className="flex items-center gap-2 h-[46px]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="hover:scale-110 active:scale-95 transition-all text-yellow-400"
                        >
                          <Star className={`w-6 h-6 ${rating >= star ? 'fill-current text-yellow-500' : 'text-white/30'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Review Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Tell us about your digital campaign growth..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa] transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full mt-4 bg-white text-black font-black py-4 px-6 rounded-full text-xs uppercase tracking-widest shadow-[0_8px_24px_rgba(255,255,255,0.15)] hover:bg-white/90 hover:shadow-[0_12px_30px_rgba(255,255,255,0.25)] transition-all text-center"
                >
                  Submit Review
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function OngoingProjects({ isEditMode, onAdminTrigger }: { isEditMode: boolean; onAdminTrigger?: () => void }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  interface Collaboration {
    id: string;
    companyName: string;
    location: string;
    companyType: string;
    description: string;
    services: string[];
    platforms: string[];
    status: string;
    websiteLink?: string;
    logoUrl?: string;
  }

  // Loaded from LocalStorage or initialized with premium Vigiwoods defaults
  const [collaborations, setCollaborations] = useState<Collaboration[]>(() => {
    const saved = localStorage.getItem('cheema_collaborations_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: "vigiwoods",
        companyName: "Vigiwoods Interior Design",
        location: "Abu Dhabi & Dubai",
        companyType: "Interior Design",
        description: "Cheema Digitals is actively managing the digital presence of Vigiwoods Interior Design through professional marketing, social media management, media handling, and client-focused digital strategies.",
        status: "Active & Ongoing Collaboration",
        services: [
          "Digital Marketing",
          "Social Media Management",
          "Social Media Growth",
          "Client Handling",
          "Inquiry Management",
          "Ad Management",
          "Campaign Optimization",
          "Professional Posts & Videos",
          "Facebook Management",
          "Instagram Management",
          "TikTok Management",
          "WhatsApp Handling",
          "Gmail & Business Communication Handling"
        ],
        platforms: ["Facebook", "Instagram", "TikTok", "WhatsApp", "Gmail"],
        websiteLink: "",
        logoUrl: ""
      }
    ];
  });

  const [showCollabForm, setShowCollabForm] = useState(false);
  const [editingCollab, setEditingCollab] = useState<Collaboration | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null);

  // Premium management form state
  const [formState, setFormState] = useState({
    companyName: '',
    location: '',
    companyType: '',
    description: '',
    status: 'Active Collaboration',
    servicesInput: '',
    platforms: [] as string[],
    websiteLink: '',
    logoUrl: ''
  });

  // Persists collaboration updates across browser loads
  useEffect(() => {
    localStorage.setItem('cheema_collaborations_v2', JSON.stringify(collaborations));
  }, [collaborations]);

  const handleStartAdd = () => {
    setEditingCollab(null);
    setFormState({
      companyName: '',
      location: '',
      companyType: '',
      description: '',
      status: 'Active Collaboration',
      servicesInput: '',
      platforms: ["Facebook", "Instagram", "TikTok", "WhatsApp", "Gmail"],
      websiteLink: '',
      logoUrl: ''
    });
    setShowCollabForm(true);
  };

  const handleStartEdit = (collab: Collaboration) => {
    setEditingCollab(collab);
    setFormState({
      companyName: collab.companyName,
      location: collab.location,
      companyType: collab.companyType || '',
      description: collab.description,
      status: collab.status,
      servicesInput: collab.services.join('\n'),
      platforms: collab.platforms || [],
      websiteLink: collab.websiteLink || '',
      logoUrl: collab.logoUrl || ''
    });
    setShowCollabForm(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceList = formState.servicesInput
      .split('\n')
      .map(s => s.trim())
      .filter(s => s !== '');

    const processedCollab: Collaboration = {
      id: editingCollab ? editingCollab.id : `collab_${Date.now()}`,
      companyName: formState.companyName,
      location: formState.location,
      companyType: formState.companyType,
      description: formState.description,
      services: serviceList,
      platforms: formState.platforms,
      status: formState.status,
      websiteLink: formState.websiteLink,
      logoUrl: formState.logoUrl
    };

    if (editingCollab) {
      setCollaborations(prev => prev.map(c => c.id === editingCollab.id ? processedCollab : c));
    } else {
      setCollaborations(prev => [...prev, processedCollab]);
    }
    setShowCollabForm(false);
  };

  const handleStartDelete = (id: string) => {
    setShowConfirmDelete(id);
  };

  const handleDeleteConfirm = () => {
    if (showConfirmDelete) {
      setCollaborations(prev => prev.filter(c => c.id !== showConfirmDelete));
      setShowConfirmDelete(null);
    }
  };

  // Render collaboration company's monogram or image logo
  const renderCollabLogo = (collab: Collaboration) => {
    if (collab.logoUrl) {
      return (
        <div className="relative w-12 h-12 rounded-xl border border-white/10 overflow-hidden bg-[#0a0b12] shadow-md flex items-center justify-center shrink-0">
          <img 
            src={collab.logoUrl} 
            alt={collab.companyName} 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
      );
    }

    const initials = collab.companyName
      .split(' ')
      .map(word => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#6366f1]/20 border border-[#a78bfa]/35 flex items-center justify-center font-lexend font-black text-[#a78bfa] text-xs shrink-0 self-center">
        {initials || "CD"}
      </div>
    );
  };

  const platformIcons: Record<string, { icon: any; desc: string }> = {
    "Facebook": { icon: Facebook, desc: "Community Feed & Ads" },
    "Instagram": { icon: Instagram, desc: "Aesthetic Portfolio Care" },
    "TikTok": { icon: Film, desc: "Video Outreach & Trends" },
    "WhatsApp": { icon: MessageCircle, desc: "Direct Lead Intake" },
    "Gmail": { icon: Mail, desc: "Business Communications" }
  };

  return (
    <section className="py-16 px-4 md:px-8 relative z-10 overflow-hidden font-inter" id="ongoing-collaborations">
      {/* Premium subtle ambient glows */}
      <div className="absolute top-[-10%] left-[-15%] w-[450px] h-[450px] bg-[#6366f1]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[450px] h-[450px] bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-150px' }}
          className="text-center mb-10 relative"
        >
          {/* Section title */}
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-[#a78bfa] text-xs font-bold tracking-widest uppercase bg-[#a78bfa]/10 px-4 py-1.5 rounded-full border border-[#a78bfa]/20 inline-block font-mono animate-pulse">
              Strategic Partnership
            </span>
          </div>
          <h2 className="text-3xl md:text-4.5xl font-black text-white font-lexend tracking-tight mt-1 mb-3">
            Active Collaboration
          </h2>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto font-inter">
            Powering exponential digital presence and secure communications for high-end brands.
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
        </motion.div>

        {/* Owner Operations Hub Control Strip */}
        {isEditMode && (
          <div className="flex flex-col sm:flex-row justify-between items-center p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 border border-emerald-500/20 backdrop-blur-md mb-8 w-full gap-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
              <span className="text-[11px] font-extrabold text-emerald-400 tracking-wider font-mono uppercase">Cheema Owner Workspace Enabled</span>
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleStartAdd}
                className="px-4 py-2 hover:scale-[1.02] active:scale-95 cursor-pointer rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#8b5cf6] text-white font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-[0_4px_15px_rgba(139,92,246,0.3)] transition-all"
              >
                <Plus className="w-4 h-4 text-white" /> Add Collaboration
              </button>
            </div>
          </div>
        )}

        {/* Active Collaborations Dynamic Display */}
        <div className="flex flex-col gap-8 w-full">
          {collaborations.map((collab, idx) => (
            <div className="flex justify-center w-full" key={collab.id}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-150px' }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="group relative max-w-3xl w-full border border-white/10 rounded-[2rem] p-6 md:p-8 backdrop-blur-3xl shadow-[0_24px_50px_rgba(0,0,0,0.4)] transition-all overflow-hidden hover-tilt glass-card"
              >
                {/* Hover Glow Border */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-[#a78bfa]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a78bfa]/30 to-transparent" />

                {/* Micro Action Overlays (Visible to Owner Admin only) */}
                {isEditMode && (
                  <div className="absolute top-6 right-6 z-20 flex gap-2">
                    <button
                      onClick={() => {
                        setCollaborations(prev => {
                          if (idx <= 0) return prev;
                          const arr = [...prev];
                          [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
                          localStorage.setItem('cheema_collaborations_v2', JSON.stringify(arr));
                          return arr;
                        });
                      }}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[#a78bfa]/60 hover:text-white transition-all cursor-pointer"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setCollaborations(prev => {
                          if (idx >= prev.length - 1) return prev;
                          const arr = [...prev];
                          [arr[idx], arr[idx+1]] = [arr[idx+1], arr[idx]];
                          localStorage.setItem('cheema_collaborations_v2', JSON.stringify(arr));
                          return arr;
                        });
                      }}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[#a78bfa]/60 hover:text-white transition-all cursor-pointer"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleStartEdit(collab)}
                      className="p-2 rounded-xl bg-[#a78bfa]/10 hover:bg-[#a78bfa]/25 border border-[#a78bfa]/30 text-[#a78bfa] hover:text-white transition-all cursor-pointer"
                      title="Edit Brand Information"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleStartDelete(collab.id)}
                      className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 text-red-400 hover:text-white transition-all cursor-pointer"
                      title="Remove Cooperation Card"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Header Content inside Glassmorphic Card */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    {renderCollabLogo(collab)}
                    <div>
                      <div className="flex items-center gap-1.5 text-[#a78bfa] font-mono text-[10px] font-bold tracking-widest uppercase bg-[#a78bfa]/10 px-3 py-1 rounded-full border border-[#a78bfa]/20 mb-2 inline-block">
                        <MapPin className="w-3 h-3 text-[#a78bfa]" /> {collab.location}
                      </div>
                      {collab.websiteLink ? (
                        <a 
                          href={collab.websiteLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="block text-xl md:text-2xl font-black text-white font-lexend tracking-tight group-hover:text-[#a78bfa] transition-colors duration-300"
                        >
                          {collab.companyName}
                        </a>
                      ) : (
                        <h3 className="text-xl md:text-2xl font-black text-white font-lexend tracking-tight group-hover:text-[#a78bfa] transition-colors duration-300">
                          {collab.companyName}
                        </h3>
                      )}
                    </div>
                  </div>
                  
                  {/* Premium small 'Active' glowing badge */}
                  <div className="flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 shadow-[0_0_12px_rgba(16,185,129,0.15)] shrink-0 mr-16 sm:mr-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-black tracking-widest uppercase text-emerald-400 font-mono">
                      {collab.status}
                    </span>
                  </div>
                </div>

                {/* Description Paragraph */}
                <p className="text-white/70 leading-relaxed text-sm md:text-base mb-6 font-inter">
                  {collab.description}
                </p>

                {/* Services Managed */}
                <div className="mb-6">
                  <h4 className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase mb-4.5 font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" /> Services Managed
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {collab.services.map((service, i) => (
                      <div 
                        key={i} 
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.01] border border-white/5 hover:border-[#a78bfa]/25 hover:bg-white/[0.03] transition-all duration-300 group/service"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 group-hover/service:bg-[#a78bfa]/15 group-hover/service:text-[#a78bfa] transition-all duration-300 border border-emerald-500/20 group-hover/service:border-[#a78bfa]/20 font-inter">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span className="text-xs font-semibold text-white/80 group-hover/service:text-white transition-colors duration-300 font-inter leading-tight">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Associated Channels */}
                {collab.platforms && collab.platforms.length > 0 && (
                  <div className="mb-6 pt-5 border-t border-white/5">
                    <h4 className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase mb-4 font-mono flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#a78bfa]" /> Channels Under Care
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {collab.platforms.map((platformName) => {
                        const info = platformIcons[platformName];
                        if (!info) return null;
                        const IconComp = info.icon;
                        return (
                          <div key={platformName} className="p-3 bg-white/[0.01] border border-white/5 hover:border-[#a78bfa]/20 hover:bg-white/[0.03] transition-all duration-300 rounded-xl flex flex-col justify-between">
                            <div className="flex items-center gap-2 mb-1">
                              <IconComp className="w-3.5 h-3.5 text-[#a78bfa]" />
                              <span className="text-[11px] font-extrabold text-white tracking-tight">{platformName}</span>
                            </div>
                            <span className="text-[9px] text-white/40 block font-medium leading-[1.2] mt-0.5">{info.desc}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Performance status bar */}
                <div className="pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-white/40 uppercase mb-2 font-mono">
                    <span>Performance Strategy Execution</span>
                    <span className="text-emerald-400 animate-pulse flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-emerald-400" /> Running smoothly
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 to-[#6366f1] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)] w-[94%]" />
                    <motion.div
                      className="absolute top-0 w-16 h-full bg-white/20 skew-x-12 blur-[1px]"
                      animate={{
                        left: ["-20%", "120%"],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: "linear",
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Collaboration Settings Dialog */}
      <AnimatePresence>
        {showCollabForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#090b11] border border-white/10 rounded-[2rem] p-6 sm:p-8 shadow-[0_24px_50px_rgba(0,0,0,0.8)] overflow-hidden my-8"
            >
              <button 
                onClick={() => setShowCollabForm(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-extrabold tracking-widest text-[#a78bfa] uppercase font-mono bg-[#a78bfa]/10 px-3 py-1 rounded-full border border-[#a78bfa]/25">
                    Workspace Control
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black font-lexend text-white">
                  {editingCollab ? "Edit Active Collaboration" : "Create New Collaboration"}
                </h3>
                <p className="text-xs text-white/45 mt-1 font-inter">Provide specifications for the company portfolio card.</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Company Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Vigiwoods Interior Design"
                      value={formState.companyName}
                      onChange={(e) => setFormState({...formState, companyName: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Location / Region</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Abu Dhabi & Dubai"
                      value={formState.location}
                      onChange={(e) => setFormState({...formState, location: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Company Industry / Type</label>
                    <input
                      type="text"
                      placeholder="e.g. Interior Design"
                      value={formState.companyType}
                      onChange={(e) => setFormState({...formState, companyType: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Project Status Label</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Active Collaboration"
                      value={formState.status}
                      onChange={(e) => setFormState({...formState, status: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all text-emerald-400 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Brief Description / Bio</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Describe Cheema Digitals' exact role, objectives and growth execution for this brand..."
                    value={formState.description}
                    onChange={(e) => setFormState({...formState, description: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all resize-none leading-relaxed"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Services Managed (one per line)</label>
                    <span className="text-[9px] text-[#a78bfa] font-mono">Recommended: list 5-12 services</span>
                  </div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Digital Marketing&#10;Social Media Management & Growth&#10;Client Handling & Inquiry Management"
                    value={formState.servicesInput}
                    onChange={(e) => setFormState({...formState, servicesInput: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all resize-none leading-relaxed font-mono"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono block">Channels / Platforms under Care</label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {["Facebook", "Instagram", "TikTok", "WhatsApp", "Gmail"].map((platform) => {
                      const isChecked = formState.platforms.includes(platform);
                      return (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => {
                            let updated = [...formState.platforms];
                            if (isChecked) {
                              updated = updated.filter(p => p !== platform);
                            } else {
                              updated.push(platform);
                            }
                            setFormState({...formState, platforms: updated});
                          }}
                          className={cn(
                            "py-2 px-3 border rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300",
                            isChecked 
                              ? "bg-[#a78bfa]/10 border-[#a78bfa]/40 text-white shadow-inner" 
                              : "bg-white/[0.01] border-white/5 text-white/40 hover:text-white hover:bg-white/[0.03]"
                          )}
                        >
                          <span className={cn("w-1.5 h-1.5 rounded-full", isChecked ? "bg-[#a78bfa]" : "bg-white/20")} />
                          {platform}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase font-mono">Website URL (optional)</label>
                    <input
                      type="url"
                      placeholder="e.g. https://example.com"
                      value={formState.websiteLink}
                      onChange={(e) => setFormState({...formState, websiteLink: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 focus:border-[#a78bfa]/40 text-white placeholder-white/20 text-xs px-4 py-3 rounded-lg outline-none transition-all"
                    />
                  </div>
                  <ImageUpload 
                    label="Company Logo (Optional)" 
                    value={formState.logoUrl} 
                    onChange={(base64) => setFormState({...formState, logoUrl: base64})} 
                  />
                </div>

                <div className="flex gap-3 pt-3 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowCollabForm(false)}
                    className="flex-1 py-3 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs tracking-wider uppercase transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-emerald-400 to-[#6366f1] text-white rounded-xl font-bold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(16,185,129,0.2)] hover:scale-[1.01] active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    {editingCollab ? "Save Changes" : "Publish"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Dialog Popup */}
      <AnimatePresence>
        {showConfirmDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-[#0e0a0f] border border-red-500/20 rounded-2xl p-6 shadow-[0_24px_50px_rgba(0,0,0,0.8)] text-center"
            >
              <div className="mx-auto w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-3 animate-bounce">
                <Trash className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-lexend">Confirm Permanent Deletion</h3>
              <p className="text-xs text-white/60 leading-relaxed mt-2 font-inter">
                Are you sure you want to delete this active collaboration card permanently? This action is irreversible.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowConfirmDelete(null)}
                  className="flex-1 py-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white font-bold text-xs tracking-wide transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs tracking-wide shadow-[0_4px_12px_rgba(239,68,68,0.3)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Contact({ onContactClick }: { onContactClick: (data: any) => void }) {
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    service: 'Digital Marketing'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDeliveryOpen(true);
  };

  return (
    <section className="py-24 px-4 md:px-8 relative z-10" id="contact">
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: '-50px' }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="text-left"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white font-lexend tracking-tight leading-[1.1] mb-6">Let's Build the <br/><span className="text-[#a78bfa]">Future Together.</span></h2>
          <p className="text-lg text-white/70 max-w-md mb-12">
            Ready to dominate your market? Fill out the form or reach out directly. Our experts are standing by.
          </p>
          
          <div className="space-y-4">
            <button 
              onClick={() => setIsPhoneModalOpen(true)}
              className="flex items-center gap-6 group p-5 md:p-4 -ml-4 rounded-[2rem] cursor-pointer w-full text-left glass-bubble transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#a78bfa]/20 transition-colors">
                <Phone className="w-5 h-5 text-[#a78bfa]" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">Call Us</span>
                <span className="block font-bold text-white text-base tracking-wide">+92 304 1143680</span>
              </div>
            </button>
            <a 
              href="mailto:cheema.official59@gmail.com" 
              className="flex items-center gap-6 group p-5 md:p-4 -ml-4 rounded-[2rem] cursor-pointer glass-bubble transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#a78bfa]/20 transition-colors">
                <MessageCircle className="w-5 h-5 text-[#a78bfa]" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">Email Us</span>
                <span className="block font-bold text-white text-base tracking-wide">cheema.official59@gmail.com</span>
              </div>
            </a>
            <a 
              href="https://maps.google.com/?q=City+Arifwala,+Pakistan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-6 group p-5 md:p-4 -ml-4 rounded-[2rem] cursor-pointer glass-bubble transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#a78bfa]/20 transition-colors">
                <MapPin className="w-5 h-5 text-[#a78bfa]" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-widest text-white/40 uppercase mb-1">Location</span>
                <span className="block font-bold text-white text-base tracking-wide">City Arifwala, Pakistan</span>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: '-50px' }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="bg-white/[0.04] border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] inset-shadow-sm inset-shadow-white/5"
        >
          {/* Premium Highlighted Title */}
          <div className="text-center mb-8">
            <motion.h3 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#c084fc] to-[#a78bfa] tracking-tight font-lexend drop-shadow-[0_0_15px_rgba(167,139,250,0.4)]"
            >
              Fill The Form & Contact Us
            </motion.h3>
            <div className="h-1 w-20 bg-gradient-to-r from-[#a78bfa] to-[#8b5cf6] mx-auto mt-3 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)] animate-pulse" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 flex flex-col items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="space-y-2 text-left">
                <label className="text-[10px] font-bold tracking-widest text-white/55 uppercase">Full Name</label>
                <input 
                  required
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/60 focus:bg-white/10 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] transition-all duration-300 font-medium text-sm"
                />
              </div>
              <div className="space-y-2 text-left">
                <label className="text-[10px] font-bold tracking-widest text-white/55 uppercase">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+92 300 0000000" 
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/60 focus:bg-white/10 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] transition-all duration-300 font-medium text-sm"
                />
              </div>
            </div>
            
            <div className="space-y-2 text-left w-full">
              <label className="text-[10px] font-bold tracking-widest text-white/55 uppercase">Email Address</label>
              <input 
                required
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/60 focus:bg-white/10 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] transition-all duration-300 font-medium text-sm"
              />
            </div>
            
            <div className="space-y-2 text-left w-full">
              <label className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Your Message</label>
              <textarea 
                required
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your goals..." 
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/60 focus:bg-white/10 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] transition-all duration-300 font-medium text-sm resize-none"
              ></textarea>
            </div>
            
            <button type="submit" className="group relative w-full bg-gradient-to-r from-white to-white/90 text-black font-black py-4 rounded-full mt-4 hover:shadow-[0_15px_40px_rgba(255,255,255,0.3)] active:scale-95 transition-all duration-300 text-sm uppercase tracking-widest overflow-hidden">
              <span className="relative z-10 transition-transform duration-300 group-hover:scale-105 inline-block">Send Message</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            </button>
          </form>
        </motion.div>
      </div>
      <PhoneSelectionModal isOpen={isPhoneModalOpen} onClose={() => setIsPhoneModalOpen(false)} />
      <ContactDeliveryModal isOpen={isDeliveryOpen} onClose={() => setIsDeliveryOpen(false)} formData={formData} />
    </section>
  );
}

function ContactDeliveryModal({ isOpen, onClose, formData }: { isOpen: boolean; onClose: () => void; formData: { name: string; phone: string; email: string; message: string } }) {
  const generateMessage = () => {
    return `New Client Inquiry:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}`;
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(generateMessage());
    window.open(`https://wa.me/923041143680?text=${text}`, '_blank');
    onClose();
  };

  const handleEmail = () => {
    const subject = encodeURIComponent('New Client Inquiry');
    const body = encodeURIComponent(generateMessage());
    window.location.href = `mailto:cheema.official59@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-[#0b0c14]/95 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-10 shadow-[0_24px_50px_rgba(0,0,0,0.6)] overflow-hidden text-center"
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#a78bfa]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-[#25D366]/10 rounded-full blur-2xl pointer-events-none" />

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-8 relative z-10">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#4a25e1] flex items-center justify-center mx-auto mb-6 shadow-lg border border-white/10"
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>
                
              <h3 className="text-2xl font-black text-white font-lexend tracking-tight">Choose Delivery Method</h3>
              <p className="text-white/60 text-sm mt-3 leading-relaxed max-w-xs mx-auto">
                How would you like to dispatch your contact message to our experts?
              </p>
            </div>

            <div className="space-y-4 relative z-10">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-black py-4 px-6 rounded-full transition-all group shadow-[0_8px_24px_rgba(37,211,102,0.25)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span className="tracking-wider uppercase text-xs font-black">Send via WhatsApp</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEmail}
                className="w-full flex items-center justify-center gap-4 bg-white hover:bg-white/90 text-black font-black py-4 px-6 rounded-full transition-all group shadow-[0_8px_24px_rgba(255,255,255,0.15)] hover:shadow-[0_12px_30px_rgba(255,255,255,0.25)]"
              >
                <Mail className="w-5 h-5 text-black" />
                <span className="tracking-wider uppercase text-xs font-black">Send via Email</span>
              </motion.button>
            </div>
            
            <div className="mt-8 text-[11px] text-white/30 tracking-widest font-mono uppercase relative z-10">
              Instant Connection Guarantee
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Footer({ 
  onPrivacyClick, 
  onTermsClick,
  onAdminTrigger
}: { 
  onPrivacyClick: () => void; 
  onTermsClick: () => void;
  onAdminTrigger?: () => void;
}) {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl mx-4 md:mx-auto mb-12 py-12 px-6 md:px-10 bg-white/[0.04] backdrop-blur-[24px] backdrop-saturate-150 border border-white/10 rounded-[3rem] relative z-10 mt-24 shadow-[0_-12px_40px_rgba(0,0,0,0.3)]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[#a78bfa]/40 to-transparent"></div>
      
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-12">
        {/* Left Section: Brand & Legal */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <div className="space-y-4">
            <Logo className="md:-ml-1" />
            <p 
              onDoubleClick={onAdminTrigger} 
              className="font-inter text-[10px] font-medium text-white/50 hover:text-white/80 transition-colors cursor-pointer select-none tracking-[0.2em] uppercase text-center w-full"
            >
              © 2026 Cheema Digitals. All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 relative z-10">
            <button
              onClick={onPrivacyClick}
              className="font-inter text-[10px] font-black text-white/40 hover:text-[#a78bfa] px-6 py-2.5 rounded-full cursor-pointer tracking-[0.2em] uppercase glass-bubble transition-all hover:shadow-[0_0_15px_rgba(167,139,250,0.3)] hover:border-[#a78bfa]/40"
            >
              Privacy
            </button>
            <button
              onClick={onTermsClick}
              className="font-inter text-[10px] font-black text-white/40 hover:text-[#a78bfa] px-6 py-2.5 rounded-full cursor-pointer tracking-[0.2em] uppercase glass-bubble transition-all hover:shadow-[0_0_15px_rgba(167,139,250,0.3)] hover:border-[#a78bfa]/40"
            >
              Terms
            </button>
          </div>
        </div>

        {/* Right Section: Social Links */}
        <div className="flex flex-col md:flex-row flex-wrap justify-center md:justify-end items-center gap-3 relative z-10">
          {[
            { name: 'Facebook', href: 'https://www.facebook.com/?_rdc=1&_rdr#', icon: FacebookOfficial },
            { name: 'Instagram', href: 'https://instagram.com/', icon: InstagramOfficial },
            { name: 'TikTok', href: 'https://tiktok.com/', icon: TikTokOfficial },
            { name: 'YouTube', href: 'https://youtube.com/@mohsincheema-222?si=7D6JDE4zIrSkU-7-', icon: YoutubeOfficial }
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-inter text-[11px] font-black text-white/60 hover:text-white px-7 py-3.5 rounded-full cursor-pointer tracking-[0.15em] uppercase glass-bubble group whitespace-nowrap transition-all duration-300 hover:shadow-[0_0_15px_rgba(167,139,250,0.3)] hover:border-[#a78bfa]/40 hover:-translate-y-1"
            >
              <link.icon className="w-4 h-4 text-[#a78bfa] group-hover:scale-125 transition-transform duration-300" />
              <span>{link.name}</span>
            </a>
          ))}
        </div>
        
        {/* Floating particles background for footer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[3rem]">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#a78bfa]/40 rounded-full animate-pulse-slow" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#4a25e1]/40 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-white/20 rounded-full animate-float-reverse pointer-events-none" />
        </div>
      </div>
    </motion.footer>
  );
}

function PrivacyPolicyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[80vh] overflow-hidden bg-[#0b0c14]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_24px_48px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <div className="p-8 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-2xl font-black text-white font-lexend tracking-tight">Privacy Policy</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-8">
              <p className="text-white/70 leading-relaxed">
                At Cheema Digitals, we respect your privacy and are committed to protecting your personal information.
              </p>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Information We Collect</h3>
                <p className="text-white/60 leading-relaxed">
                  We may collect personal information such as your name, email address, phone number, and business details when you contact us or use our services.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">How We Use Your Information</h3>
                <ul className="list-disc list-inside text-white/60 space-y-2 leading-relaxed">
                  <li>To provide and improve our services</li>
                  <li>To communicate with you</li>
                  <li>To process inquiries and projects</li>
                  <li>For marketing and promotional purposes (only with your consent)</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Data Protection</h3>
                <p className="text-white/60 leading-relaxed">
                  We take appropriate security measures to protect your data from unauthorized access, alteration, or disclosure.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Third-Party Services</h3>
                <p className="text-white/60 leading-relaxed">
                  We may use trusted third-party tools (e.g., analytics, ads platforms) which may collect limited data as per their policies.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Your Rights</h3>
                <p className="text-white/60 leading-relaxed">
                  You can request to access, update, or delete your personal data at any time.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Contact Us</h3>
                <p className="text-white/60 leading-relaxed">
                  If you have any questions about this policy, contact us at:<br />
                  <a href="mailto:cheema.official59@gmail.com" className="text-[#a78bfa] hover:underline font-medium">cheema.official59@gmail.com</a>
                </p>
              </section>

              <div className="pt-8 border-t border-white/5">
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/30">
                  Last Updated: 2026
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function TermsConditionsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[80vh] overflow-hidden bg-[#0b0c14]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_24px_48px_rgba(0,0,0,0.5)] flex flex-col"
          >
            <div className="p-8 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-2xl font-black text-white font-lexend tracking-tight">Terms & Conditions</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-8">
              <p className="text-white/70 leading-relaxed">
                Welcome to Cheema Digitals. By accessing our website, you agree to these terms.
              </p>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Services</h3>
                <p className="text-white/60 leading-relaxed">
                  We provide digital marketing, website design, and related services. All services are subject to agreement and pricing discussed with the client.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Payments</h3>
                <ul className="list-disc list-inside text-white/60 space-y-2 leading-relaxed">
                  <li>Payments must be made as agreed before or during project execution</li>
                  <li>No refunds once the project has started unless agreed otherwise</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Intellectual Property</h3>
                <p className="text-white/60 leading-relaxed">
                  All designs and content remain the property of Cheema Digitals until full payment is made.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">User Responsibilities</h3>
                <p className="text-white/60 leading-relaxed">
                  You agree not to misuse our website or services for illegal or unauthorized purposes.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Limitation of Liability</h3>
                <p className="text-white/60 leading-relaxed">
                  We are not responsible for any indirect damages or losses resulting from the use of our services.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Changes to Terms</h3>
                <p className="text-white/60 leading-relaxed">
                  We may update these terms at any time without prior notice.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold text-white font-lexend">Contact</h3>
                <p className="text-white/60 leading-relaxed">
                  For any queries, contact us at:<br />
                  <a href="mailto:cheema.official59@gmail.com" className="text-[#a78bfa] hover:underline font-medium">cheema.official59@gmail.com</a>
                </p>
              </section>

              <div className="pt-8 border-t border-white/5">
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/30">
                  Last Updated: 2026
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PremiumContactModal({ isOpen, onClose, initialFormData }: { isOpen: boolean; onClose: () => void; initialFormData?: { name: string; phone: string; email: string; message: string; service: string; skipToStep2?: boolean } }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: initialFormData?.name || '',
    phone: initialFormData?.phone || '',
    email: initialFormData?.email || '',
    service: initialFormData?.service || 'Digital Marketing',
    message: initialFormData?.message || ''
  });

  // Keep state in sync if initialFormData changes (e.g. if the modal is reopened with new data)
  useEffect(() => {
    if (initialFormData) {
      setFormData({
        name: initialFormData.name || '',
        phone: initialFormData.phone || '',
        email: initialFormData.email || '',
        service: initialFormData.service || 'Digital Marketing',
        message: initialFormData.message || ''
      });
      if (initialFormData.skipToStep2) {
        setStep(2);
      } else {
        setStep(1);
      }
    } else {
      setStep(1);
    }
  }, [initialFormData, isOpen]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const services = [
    'Digital Marketing',
    'Ad Management',
    'Graphic Designing',
    'Video Editing'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate brief processing
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 600);
  };

  const generateMessage = () => {
    return `New Client Inquiry:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service: ${formData.service}
Message: ${formData.message}`;
  };

  const handleWhatsAppRedirection = () => {
    setShowSuccess(true);
    const text = encodeURIComponent(generateMessage());
    const whatsappUrl = `https://wa.me/923041143680?text=${text}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      handleClose();
    }, 1500);
  };

  const handleEmailRedirection = () => {
    setShowSuccess(true);
    const subject = encodeURIComponent('New Client Inquiry');
    const body = encodeURIComponent(generateMessage());
    const mailtoUrl = `mailto:cheema.official59@gmail.com?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      window.location.href = mailtoUrl;
      handleClose();
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    // Reset state after a short delay to allow closing animation
    setTimeout(() => {
      setStep(1);
      setShowSuccess(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Digital Marketing',
        message: ''
      });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-hidden bg-[#0b0c14]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_24px_48px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {showSuccess ? (
              <div className="p-12 flex flex-col items-center text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 rounded-full bg-[#a78bfa]/20 flex items-center justify-center border border-[#a78bfa]/30"
                >
                  <Zap className="w-10 h-10 text-[#a78bfa]" />
                </motion.div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-white font-lexend tracking-tight">Redirecting Now...</h2>
                  <p className="text-white/60">Preparing your message for instant delivery.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-white/10 flex justify-between items-center">
                  <h2 className="text-2xl font-black text-white font-lexend tracking-tight">
                    {step === 1 ? 'Start Your Project' : 'Choose where to send your message'}
                  </h2>
                  <button 
                    onClick={handleClose}
                    className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                  <div className="p-8 overflow-y-auto custom-scrollbar">
                  {step === 1 ? (
                    <form onSubmit={handleNextStep} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase ml-4">Full Name</label>
                          <input 
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            type="text" 
                            placeholder="John Doe" 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/10 transition-all font-medium text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase ml-4">Phone Number</label>
                          <input 
                            required
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            type="tel" 
                            placeholder="+92 300 0000000" 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/10 transition-all font-medium text-sm"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase ml-4">Email Address</label>
                        <input 
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          type="email" 
                          placeholder="john@example.com" 
                          className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/10 transition-all font-medium text-sm"
                        />
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase ml-4">Selected Service</label>
                        <select 
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-[#13111c] border border-white/10 rounded-full px-6 py-3.5 text-white focus:outline-none focus:border-[#a78bfa]/50 transition-all font-medium text-sm appearance-none cursor-pointer"
                        >
                          {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase ml-4">Your Message</label>
                        <textarea 
                          required
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us about your digital goals..." 
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/10 transition-all font-medium text-sm resize-none"
                        />
                      </div>

                      <motion.button 
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit" 
                        className="w-full bg-white text-black font-black py-4 rounded-full mt-4 hover:bg-[#a78bfa] hover:text-white transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                          <>Continue <ArrowRight className="w-4 h-4" /></>
                        )}
                      </motion.button>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <p className="text-center text-white/60 text-sm mb-8">Choose where to send your inquiry message for instant connectivity.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleWhatsAppRedirection}
                          className="flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-all group"
                        >
                          <div className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)]">
                            <WhatsAppIcon className="w-8 h-8 fill-current text-white" />
                          </div>
                          <div className="text-center">
                            <span className="block text-white font-bold text-lg mb-1">WhatsApp</span>
                            <span className="block text-[#25D366] text-[10px] font-bold uppercase tracking-widest">Instant Reply</span>
                          </div>
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleEmailRedirection}
                          className="flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] bg-[#a78bfa]/10 border border-[#a78bfa]/20 hover:bg-[#a78bfa]/20 transition-all group"
                        >
                          <div className="w-16 h-16 rounded-full bg-[#a78bfa] flex items-center justify-center shadow-[0_0_20px_rgba(167,139,250,0.4)]">
                            <Mail className="w-8 h-8 text-white" />
                          </div>
                          <div className="text-center">
                            <span className="block text-white font-bold text-lg mb-1">Email</span>
                            <span className="block text-[#a78bfa] text-[10px] font-bold uppercase tracking-widest">Professional</span>
                          </div>
                        </motion.button>
                      </div>
                      
                      <button 
                        onClick={() => setStep(1)}
                        className="w-full text-white/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest py-4"
                      >
                        Go Back to Form
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ServiceDetailModal({ 
  service, 
  onClose 
}: { 
  service: typeof SERVICES[0] | null; 
  onClose: () => void; 
}) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (service) {
      setStep(1);
      setIsSuccess(false);
    }
  }, [service]);

  if (!service) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {service && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
            className="relative w-full max-w-2xl bg-[#0b0c14] border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-white/5 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#a78bfa]/10 flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-lexend">{service.title}</h3>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">
                    {step === 1 ? 'Expertise Details' : 'Start Your Project'}
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/50 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/30">
                      <Check className="w-10 h-10 text-green-500" />
                    </div>
                    <h4 className="text-2xl font-black text-white font-lexend mb-2">Request Received!</h4>
                    <p className="text-white/60">Our strategy team will contact you within 24 hours.</p>
                    <button 
                      onClick={onClose}
                      className="mt-8 px-8 py-3 bg-white text-black font-black rounded-full uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all"
                    >
                      Close Window
                    </button>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div>
                      <h4 className="text-white font-lexend text-lg mb-3">Strategic Overview</h4>
                      <p className="text-white/60 leading-relaxed text-sm">
                        {service.details}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-white font-lexend text-lg mb-4">What's Included</h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                            <Check className="w-4 h-4 text-[#a78bfa] shrink-0" />
                            <span className="text-sm text-white/80">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#a78bfa]/5 border border-[#a78bfa]/10 p-6 rounded-[2rem]">
                      <div className="flex items-center gap-2 mb-2">
                        <ChartBar className="w-5 h-5 text-[#a78bfa]" />
                        <h4 className="text-[#a78bfa] font-lexend text-sm uppercase tracking-widest font-black">Proven Results</h4>
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed italic">"{service.outcomes}"</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="w-5 h-5 text-[#a78bfa]" />
                          <h4 className="text-[#a78bfa] font-lexend text-sm uppercase tracking-widest font-black">Strategic Benefit</h4>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">{service.benefits}</p>
                      </div>

                      <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-5 h-5 text-white/40" />
                          <h4 className="text-white/40 font-lexend text-sm uppercase tracking-widest font-black">Best For</h4>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">{service.useCases}</p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => setStep(2)}
                        className="w-full flex items-center justify-center gap-3 bg-white text-black font-black py-5 rounded-full transition-all text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Start a Similar Project
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center mb-8">
                      <p className="text-white/60 text-sm">
                        Tell us about your project so we can create a similar solution for you.
                      </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-4">Selected Service</label>
                          <input 
                            readOnly 
                            value={service.title} 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white/50 text-sm cursor-not-allowed outline-none focus:border-[#a78bfa]/50 transition-colors"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-4">Your Name</label>
                          <input 
                            required
                            placeholder="John Doe" 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm outline-none focus:border-[#a78bfa]/50 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-4">Email Address</label>
                          <input 
                            required
                            type="email"
                            placeholder="john@example.com" 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm outline-none focus:border-[#a78bfa]/50 transition-colors"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-4">Phone Number</label>
                          <input 
                            required
                            placeholder="+1 234 567 890" 
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm outline-none focus:border-[#a78bfa]/50 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-4">Project Details</label>
                        <textarea 
                          required
                          rows={4}
                          placeholder="Describe your goals and vision..." 
                          className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-4 text-white text-sm outline-none focus:border-[#a78bfa]/50 transition-colors resize-none"
                        />
                      </div>
                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 bg-white/5 border border-white/10 text-white font-black py-4 rounded-full transition-all text-xs uppercase tracking-widest hover:bg-white/10"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-[2] bg-white text-black font-black py-4 rounded-full transition-all text-xs uppercase tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                        >
                          {isSubmitting ? 'Sending...' : 'Request Strategy Call'}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PhoneSelectionModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const handleCall = () => {
    window.location.href = 'tel:+923041143680';
    onClose();
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hi, I'm interested in your digital marketing services.");
    window.open(`https://wa.me/923041143680?text=${text}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-[#0b0c14] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-[#a78bfa]/20 flex items-center justify-center mx-auto mb-4 border border-[#a78bfa]/30">
                <Phone className="w-8 h-8 text-[#a78bfa]" />
              </div>
              <h3 className="text-xl font-black text-white font-lexend">Contact Us</h3>
              <p className="text-white/50 text-sm mt-1 tracking-wide">+92 304 1143680</p>
            </div>

            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCall}
                className="w-full flex items-center justify-center gap-3 bg-white text-black font-black py-4 rounded-full transition-all text-sm uppercase tracking-widest"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-black py-4 rounded-full transition-all text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(37,211,102,0.3)]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                WhatsApp
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function WhatsAppFab() {
  return (
    <motion.a
      href="https://wa.me/923041143680"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_30px_rgba(37,211,102,0.4)] flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8 fill-current text-white" />
    </motion.a>
  );
}

interface CustomSectionProps {
  section: {
    id: string;
    name: string;
    title: string;
    subtitle: string;
    content: string;
    image?: string;
  };
  isEditMode: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

function CustomSectionRenderer({ section, isEditMode, onEdit, onDelete }: CustomSectionProps) {
  return (
    <section id={section.id} className="relative py-24 px-4 sm:px-6 lg:px-8 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              {section.subtitle && (
                <span className="text-xs font-bold tracking-widest text-[#a78bfa] uppercase font-mono bg-[#a78bfa]/10 px-3 py-1 rounded-full border border-[#a78bfa]/25 mb-4 inline-block">
                  {section.subtitle}
                </span>
              )}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-lexend leading-tight">
                {section.title || section.name}
              </h2>
            </div>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed whitespace-pre-line font-inter">
              {section.content}
            </p>
            {isEditMode && (
              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={onEdit}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold uppercase transition"
                >
                  Edit Content
                </button>
                <button
                  type="button"
                  onClick={onDelete}
                  className="px-4 py-2 bg-red-500/15 hover:bg-red-500/25 text-red-400 rounded-lg text-xs font-bold uppercase transition"
                >
                  Delete Section
                </button>
              </div>
            )}
          </div>
          {section.image && (
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#a78bfa] to-[#6366f1] rounded-2xl blur-lg opacity-30 group-hover:opacity-40 transition-all duration-500"></div>
              <img
                src={section.image}
                alt={section.title}
                referrerPolicy="no-referrer"
                className="relative w-full rounded-2xl border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SectionContainerProps {
  id: string;
  name: string;
  visible: boolean;
  isEditMode: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleVisibility: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  children: React.ReactNode;
  key?: any;
}

function SectionContainer({
  id,
  name,
  visible,
  isEditMode,
  onMoveUp,
  onMoveDown,
  onToggleVisibility,
  canMoveUp,
  canMoveDown,
  children
}: SectionContainerProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (!visible && !isEditMode) {
    return null;
  }

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`relative group/container ${isEditMode ? 'border-2 border-dashed border-[#6366f1]/25 my-8 p-3 rounded-3xl transition-all duration-300 hover:border-[#6366f1]/50' : ''}`}
    >
      {isEditMode && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#090a15] border border-white/15 px-4 py-2 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.8)] opacity-100 sm:opacity-0 sm:group-hover/container:opacity-100 transition-opacity duration-300">
          <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white" title="Drag to reorder">
            <Menu className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold tracking-wider text-white/50 uppercase font-mono mr-2">
            {name} {!visible && <span className="text-red-400 font-bold">(HIDDEN)</span>}
          </span>
          <button
            type="button"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-35 disabled:hover:text-white/70 transition"
            title="Move Section Up"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-35 disabled:hover:text-white/70 transition"
            title="Move Section Down"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onToggleVisibility}
            className={`px-3 py-1 rounded text-[10px] font-black uppercase transition ${visible ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'}`}
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        </div>
      )}
      <div className={!visible && isEditMode ? 'opacity-40 filter scale-[0.99] border border-red-500/20 rounded-2xl overflow-hidden' : ''}>
        {children}
      </div>
    </div>
  );
}
