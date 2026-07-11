/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, FormEvent } from 'react';
import { 
  Camera, 
  Video, 
  Calendar, 
  Layers, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Search, 
  Sliders, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  HelpCircle, 
  LogOut, 
  SlidersHorizontal,
  FolderOpen,
  Info,
  Clock,
  MapPin,
  Sparkles,
  ShieldAlert,
  User,
  Plus,
  Tv,
  Film,
  Download,
  AlertTriangle,
  Mail,
  Phone,
  Briefcase,
  FileText,
  CreditCard,
  Printer
} from 'lucide-react';

import { INITIAL_SERVICES, INITIAL_CREATORS, INITIAL_BOOKINGS } from './mockData';
import { Service, Booking, User as CreatorType, UserRole } from './types';

// Sleek silver-apple style branding logo with custom gradients
const IclicksLogo = ({ className = "h-10", watermark = false }) => {
  if (watermark) {
    return (
      <div className="flex flex-col items-center justify-center select-none pointer-events-none opacity-[0.03] text-center p-12 transform rotate-[-8deg]">
        <div className="flex flex-col items-center gap-4 mb-3">
          {/* Silver Apple-like silhouette SVG */}
          <svg className="w-40 h-40 text-white fill-current" viewBox="0 0 170 170">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.93-14.38-6.21-3.21-2.68-7.07-7.34-11.58-13.97-4.51-6.63-8.15-13.9-10.9-21.81-2.75-7.91-4.12-15.82-4.12-23.73 0-11.7 2.92-21.54 8.77-29.51 5.85-7.97 13.12-11.96 21.81-11.96 3.69 0 8.02 1.03 13 3.09 4.98 2.06 8.44 3.09 10.38 3.09 1.63 0 5.17-1.03 10.62-3.09 5.45-2.06 9.5-3.04 12.14-2.94 9.13.37 16.26 3.86 21.39 10.46-8.21 4.98-12.23 11.75-12.06 20.31.22 6.94 2.8 12.75 7.73 17.43 4.93 4.68 10.85 7.18 17.76 7.5 1.5 4.3 3.09 8.7 4.77 13.2zm-22.95-104c0-6.17 2.22-11.72 6.67-16.67 4.54-5.06 9.81-7.85 15.82-8.37.13 6.17-2.1 11.66-6.67 16.48-4.58 4.82-9.87 7.42-15.82 7.56z" />
          </svg>
          <div className="flex flex-col items-center leading-none text-center">
            <span className="font-display font-black text-7xl tracking-widest text-white">
              iCLICKS
            </span>
            <span className="font-mono text-sm tracking-[0.45em] text-cyber-cyan font-bold uppercase mt-3">
              CAPTURE • CORRECT • CREATE
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/50 mt-2 uppercase">
              Captured exclusively by iPhone Pro Systems
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Shiny silver apple logo */}
      <svg className="w-8 h-8 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]" viewBox="0 0 170 170" fill="currentColor">
        <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.93-14.38-6.21-3.21-2.68-7.07-7.34-11.58-13.97-4.51-6.63-8.15-13.9-10.9-21.81-2.75-7.91-4.12-15.82-4.12-23.73 0-11.7 2.92-21.54 8.77-29.51 5.85-7.97 13.12-11.96 21.81-11.96 3.69 0 8.02 1.03 13 3.09 4.98 2.06 8.44 3.09 10.38 3.09 1.63 0 5.17-1.03 10.62-3.09 5.45-2.06 9.5-3.04 12.14-2.94 9.13.37 16.26 3.86 21.39 10.46-8.21 4.98-12.23 11.75-12.06 20.31.22 6.94 2.8 12.75 7.73 17.43 4.93 4.68 10.85 7.18 17.76 7.5 1.5 4.3 3.09 8.7 4.77 13.2zm-22.95-104c0-6.17 2.22-11.72 6.67-16.67 4.54-5.06 9.81-7.85 15.82-8.37.13 6.17-2.1 11.66-6.67 16.48-4.58 4.82-9.87 7.42-15.82 7.56z" />
      </svg>
      <div className="flex flex-col items-start leading-none select-none">
        <div className="font-display font-black text-xl tracking-tighter text-white flex items-baseline">
          <span className="text-white">wethe</span>
          <span className="text-white font-light">i</span>
          <span className="bg-gradient-to-r from-white via-cyber-cyan to-electric-blue bg-clip-text text-transparent font-black tracking-tight">CLICKS</span>
        </div>
        <span className="font-mono text-[7px] tracking-[0.24em] text-on-surface-variant uppercase font-medium mt-0.5">
          CAPTURE • CORRECT • CREATE
        </span>
      </div>
    </div>
  );
};

// Reusable Waterproof Watermark Background Component
const WatermarkBackground = ({ children }: { children?: React.ReactNode }) => (
  <div className="relative w-full min-h-[90vh] flex flex-col">
    {/* The actual absolute watermark in the background */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 flex items-center justify-center">
      <IclicksLogo watermark />
    </div>
    {/* Render children directly */}
    {children}
  </div>
);

export default function App() {
  // Global State
  const [services] = useState<Service[]>(INITIAL_SERVICES);
  const [creators, setCreators] = useState<CreatorType[]>(INITIAL_CREATORS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  
  // Auth state
  const [currentRole, setCurrentRole] = useState<UserRole>('client');
  const [currentUser, setCurrentUser] = useState<CreatorType | null>(null);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [showLoginOverlay, setShowLoginOverlay] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Client states
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('Oct 14, 2026');
  const [selectedTime, setSelectedTime] = useState<string>('02:30 PM');
  const [clientNameInput, setClientNameInput] = useState<string>('');
  const [clientEmailInput, setClientEmailInput] = useState<string>('');
  const [clientBriefInput, setClientBriefInput] = useState<string>('');
  const [clientLocationInput, setClientLocationInput] = useState<string>('Studio B');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Client Portal & Profile states
  const [clientTab, setClientTab] = useState<'landing' | 'portal' | 'ai_studio'>('landing');
  const [clientPortalSection, setClientPortalSection] = useState<'profile' | 'bookings' | 'billing'>('profile');
  const [activeClientPersona, setActiveClientPersona] = useState<string>('Julian V.');
  const [invoiceToView, setInvoiceToView] = useState<Booking | null>(null);
  const [showProfileSuccessToast, setShowProfileSuccessToast] = useState<boolean>(false);

  // AI Concept Studio States
  const [aiStudioSubTab, setAiStudioSubTab] = useState<'image_generator' | 'search_grounding'>('image_generator');
  const [generatedImages, setGeneratedImages] = useState<Array<{
    id: string;
    prompt: string;
    base64: string;
    size: string;
    aspectRatio: string;
    timestamp: Date;
  }>>([
    {
      id: 'IMG-1',
      prompt: 'A sleek iPhone 16 Pro camera lenses module close-up on a minimalist dark raw concrete podium, bathed in premium high-contrast neon teal and silver studio lights.',
      base64: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=800&q=80',
      size: '1K',
      aspectRatio: '1:1',
      timestamp: new Date()
    },
    {
      id: 'IMG-2',
      prompt: 'Cinematic wide capture of modern brutalist architecture with dark concrete arches, dramatic sunset shadows, and sharp neon blue accent stripes, cinematic shot on iPhone.',
      base64: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      size: '2K',
      aspectRatio: '16:9',
      timestamp: new Date()
    }
  ]);
  const [imagePrompt, setImagePrompt] = useState<string>('');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [imageAspectRatio, setImageAspectRatio] = useState<string>('1:1');
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [imageGenError, setImageGenError] = useState<string>('');

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResultText, setSearchResultText] = useState<string>('');
  const [searchResultSources, setSearchResultSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string>('');

  const handleGenerateImage = async (e: FormEvent) => {
    e.preventDefault();
    if (!imagePrompt.trim()) return;

    setIsGeneratingImage(true);
    setImageGenError('');
    
    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: imagePrompt,
          imageSize,
          aspectRatio: imageAspectRatio
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        const newImg = {
          id: `IMG-${Date.now()}`,
          prompt: imagePrompt,
          base64: `data:image/png;base64,${data.base64}`,
          size: imageSize,
          aspectRatio: imageAspectRatio,
          timestamp: new Date()
        };
        setGeneratedImages(prev => [newImg, ...prev]);
        setImagePrompt('');
      } else {
        setImageGenError(data.error || "Failed to generate image.");
      }
    } catch (err: any) {
      console.error(err);
      setImageGenError(err.message || "Network error. Please make sure the dev server is fully running.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSearchGrounding = async (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSearchError('');
    setSearchResultText('');
    setSearchResultSources([]);

    try {
      const response = await fetch("/api/search-grounding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: searchQuery })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSearchResultText(data.text);
        setSearchResultSources(data.sources || []);
      } else {
        setSearchError(data.error || "Failed to query Search Grounding.");
      }
    } catch (err: any) {
      console.error(err);
      setSearchError(err.message || "Network error. Please make sure the dev server is fully running.");
    } finally {
      setIsSearching(false);
    }
  };

  // Client Profiles details mapping
  const [clientProfiles, setClientProfiles] = useState<Record<string, {
    name: string;
    email: string;
    phone: string;
    company: string;
    bio: string;
    avatar: string;
  }>>({
    'Julian V.': {
      name: 'Julian Vance',
      email: 'julian@vanguard.com',
      phone: '+1 (555) 234-5678',
      company: 'Vanguard Studios',
      bio: 'Visual content director looking to create high-contrast cinematic pieces.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    'Elena Rossi': {
      name: 'Elena Rossi',
      email: 'elena.rossi@luxury.com',
      phone: '+1 (555) 987-6543',
      company: 'Rossi Luxury Horology',
      bio: 'Exquisite timepieces and mechanical wonders visual captures.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    'Marc K.': {
      name: 'Marc Koenig',
      email: 'marc@keynotesummit.org',
      phone: '+1 (555) 456-7890',
      company: 'Keynote Tech Summits',
      bio: 'Dynamic live coverage and main keynote digital assets production.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    'Studio Archi': {
      name: 'Studio Archi Adm',
      email: 'contact@studioarchi.design',
      phone: '+1 (555) 321-0987',
      company: 'Archi Design Group',
      bio: 'Architectural documentation and high-contrast minimal compositions.',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  });

  // Active form state for the selected client profile
  const [profileForm, setProfileForm] = useState({
    name: 'Julian Vance',
    email: 'julian@vanguard.com',
    phone: '+1 (555) 234-5678',
    company: 'Vanguard Studios',
    bio: 'Visual content director looking to create high-contrast cinematic pieces.'
  });

  // Sync profile form when active client persona changes or profiles are updated
  useEffect(() => {
    const profile = clientProfiles[activeClientPersona];
    if (profile) {
      setProfileForm({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        company: profile.company,
        bio: profile.bio
      });
    }
  }, [activeClientPersona, clientProfiles]);

  // Admin view states
  const [adminTab, setAdminTab] = useState<'dashboard' | 'bookings' | 'creators'>('dashboard');
  const [adminSearchQuery, setAdminSearchQuery] = useState<string>('');
  const [assigningBookingId, setAssigningBookingId] = useState<string | null>(null);
  const [selectedCreatorForAssign, setSelectedCreatorForAssign] = useState<string>('');

  // Creator view states
  const [creatorTab, setCreatorTab] = useState<'schedule' | 'analytics' | 'settings'>('schedule');
  const [selectedBookingForBrief, setSelectedBookingForBrief] = useState<Booking | null>(null);

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([
    'New brief received for "Dynamic Reels" shoot.',
    'System operational: 12 active creators today.'
  ]);

  // Automated log-in triggers
  const handleAutoLogin = (role: UserRole, userEmail?: string) => {
    setCurrentRole(role);
    if (role === 'admin') {
      const adminUser = creators.find(c => c.id === 'marcus') || creators[1];
      setCurrentUser(adminUser);
    } else if (role === 'creator') {
      const targetEmail = userEmail || 'julian@wetheiclicks.com';
      const creatorUser = creators.find(c => c.email === targetEmail) || creators[0];
      setCurrentUser(creatorUser);
    } else {
      setCurrentUser(null); // Client Mode
      setClientTab('portal'); // Redirect directly to Client Portal when simulating Client Login
      setActiveClientPersona('Julian V.'); // Default persona
    }
    setShowLoginOverlay(false);
    setLoginError('');
  };

  // Manual Log-in
  const handleManualLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      setLoginError('Please enter an email address.');
      return;
    }
    
    // Check if admin email
    if (loginEmail.toLowerCase() === 'admin@wetheiclicks.com') {
      handleAutoLogin('admin');
      return;
    }

    // Check if any creator
    const foundCreator = creators.find(c => c.email.toLowerCase() === loginEmail.toLowerCase());
    if (foundCreator) {
      setCurrentRole('creator');
      setCurrentUser(foundCreator);
      setShowLoginOverlay(false);
      setLoginError('');
      return;
    }

    // Fallback: guest client login
    setCurrentRole('client');
    setCurrentUser(null);
    setClientTab('portal'); // Go to Client Portal
    
    // Match client profile by email or create dynamically
    const foundClientKey = Object.keys(clientProfiles).find(
      k => clientProfiles[k].email.toLowerCase() === loginEmail.trim().toLowerCase()
    );
    if (foundClientKey) {
      setActiveClientPersona(foundClientKey);
    } else {
      const dynamicName = loginEmail.split('@')[0]
        .split('.')
        .map(p => p.charAt(0).toUpperCase() + p.slice(1))
        .join(' ');
      
      const newProfile = {
        name: dynamicName,
        email: loginEmail.trim(),
        phone: '+1 (555) 012-3456',
        company: 'Independent Creator',
        bio: 'Welcome to your premium wetheiclicks portal space.',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
      };
      
      setClientProfiles(prev => ({
        ...prev,
        [dynamicName]: newProfile
      }));
      setActiveClientPersona(dynamicName);
    }
    
    setShowLoginOverlay(false);
    setLoginError('');
  };

  const handleLogout = () => {
    setCurrentRole('client');
    setCurrentUser(null);
    setClientTab('landing'); // Back to landing page on logout
  };

  // Submit client booking
  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!clientNameInput || !clientEmailInput) {
      alert('Please fill out your Name and Email Address.');
      return;
    }

    const service = selectedService || services[0];
    const newBookingId = `WTC-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: Booking = {
      id: newBookingId,
      clientName: clientNameInput.trim(),
      clientAvatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000)}?auto=format&fit=crop&w=150&q=80`,
      serviceId: service.id,
      serviceName: service.name,
      date: selectedDate,
      time: selectedTime,
      location: clientLocationInput,
      status: 'pending',
      amount: service.price,
      img: service.id === 'reels' 
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0OMd3kmv-cmZjdPnDkyqxo43H6HAhbQVLFkxcdsjCbi8fXanS58iJb2gEtGsk8KsIYQd4oa-QX_ee_yq6ZAPFcTDxpDav4D9aZdyFKZyylYqoqWPQFgZYkfZdrHG7aLyeZ-9hv2ejXKsa1byS3OP_rAeu7BYPEOGJGPdidETvuXVuedWPWGQmB1FguWLfBEjWw2_iCFYnEtZmv6sGG_tFQptlozZFLxx15Zu3sYJHMlmd2DvKPd9P'
        : service.id === 'portraits'
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbrO6y5ozCcz-pGDq1IG9XLK6OCIHrJpzZqSGsTNUQCWjU4jbBZAy7szQ_lAsgG6xYW7m3dp-IKLnZTkC9zOAvSw1AyHw6yXwmnlmej0PblR8Cvcr2gfJgGr2nWdEMcz9NGSoz1iqsV-fMyLAHQZeWmyaj5wEM-XfyrMtO6Euhf9KnBWSckhKRqZs5JF0RaIoY9_l3oyzJ57FwQljFI6WDyhVhGVRs5MxCK0tCuniUNlxIGQcfFKKg'
        : 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGo92g1D5-G4MNDvhfEDgIbmk1G6j62-q7eosYrpje1-5ecDwg_bVTY9b1rcnw_Ni_-Kp07ocDRIMHSo6EYqDu3TQd6cSLD2AjU_9GX2STZyrJlwubtr8ZNUPwvaP0AJvtOluC4b-uRimFOb_MG3i4Csfr7a0uSlU655VDTH0slQWIoeD06jnTYMSyjOuXSfeSnZnC2JY5wt3TYN3dEdFB1UwRrRJoU1uB7DYszrlGOTTgPoociR45',
      iso: '4K RAW',
      brief: clientBriefInput || 'A standard high-performance custom visual shoot with premium editing.'
    };

    // Update or add profile for clientNameInput
    const personaName = clientNameInput.trim();
    if (!clientProfiles[personaName]) {
      const newProfile = {
        name: personaName,
        email: clientEmailInput.trim(),
        phone: '+1 (555) 012-3456',
        company: clientLocationInput || 'Personal Studio',
        bio: clientBriefInput.trim() || 'A new custom high-contrast visual project with wetheiclicks.',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
      };
      setClientProfiles(prev => ({
        ...prev,
        [personaName]: newProfile
      }));
    }
    setActiveClientPersona(personaName);

    setBookings([newBooking, ...bookings]);
    setBookingSuccess(true);
    setNotifications([`New client booking pending approval: ${newBookingId}`, ...notifications]);
  };

  // Assign creator to booking
  const handleAssignCreator = (bookingId: string) => {
    if (!selectedCreatorForAssign) return;
    const targetCreator = creators.find(c => c.id === selectedCreatorForAssign);
    if (!targetCreator) return;

    setBookings(bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: 'assigned',
          assignedCreatorId: targetCreator.id,
          assignedCreatorName: targetCreator.name,
          assignedCreatorAvatar: targetCreator.avatar
        };
      }
      return b;
    }));
    
    setAssigningBookingId(null);
    setSelectedCreatorForAssign('');
  };

  // Toggle booking complete status (for creators/admin)
  const toggleBookingCompleted = (bookingId: string) => {
    setBookings(bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: b.status === 'completed' ? 'assigned' : 'completed'
        };
      }
      return b;
    }));
  };

  // Save Client profile
  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setClientProfiles(prev => ({
      ...prev,
      [activeClientPersona]: {
        ...prev[activeClientPersona],
        name: profileForm.name,
        email: profileForm.email,
        phone: profileForm.phone,
        company: profileForm.company,
        bio: profileForm.bio
      }
    }));
    setShowProfileSuccessToast(true);
    setTimeout(() => setShowProfileSuccessToast(false), 3000);
  };

  // Clear booking flow state
  const resetBookingForm = () => {
    setSelectedService(null);
    setBookingStep(1);
    setClientNameInput('');
    setClientEmailInput('');
    setClientBriefInput('');
    setBookingSuccess(false);
    setShowBookingModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-deep-void text-on-surface">
      
      {/* PERSISTENT FLOATING DEMO AUTOMATED LOGIN PANEL (Awesome Dev Tool) */}
      <div className="fixed bottom-6 left-6 z-50 glass-card rounded-xl p-4 max-w-xs shadow-2xl border-white/10 glow-effect hidden md:block">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-cyber-cyan font-bold tracking-widest flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyber-cyan" />
            AUTOMATED LOGINS
          </span>
          <span className="text-[10px] bg-electric-blue/20 text-electric-blue border border-electric-blue/30 px-1.5 py-0.5 rounded font-mono">
            DEV PANEL
          </span>
        </div>
        <p className="text-[11px] text-on-surface-variant mb-3 leading-relaxed">
          Instantly simulate different users to test restricted dashboards and interactive state flow.
        </p>
        <div className="space-y-1.5">
          <button 
            id="login-as-client"
            onClick={() => handleAutoLogin('client')} 
            className={`w-full text-left px-3 py-1.5 rounded text-xs font-medium flex items-center justify-between transition-colors ${currentRole === 'client' && clientTab === 'portal' ? 'bg-electric-blue text-white' : 'bg-white/5 hover:bg-white/10 text-on-surface'}`}
          >
            <span>👤 Guest Client</span>
            <span className="font-mono text-[9px] opacity-70">Client Portal</span>
          </button>
          <button 
            id="login-as-creator"
            onClick={() => handleAutoLogin('creator', 'julian@wetheiclicks.com')} 
            className={`w-full text-left px-3 py-1.5 rounded text-xs font-medium flex items-center justify-between transition-colors ${currentRole === 'creator' && currentUser?.id === 'julian' ? 'bg-electric-blue text-white' : 'bg-white/5 hover:bg-white/10 text-on-surface'}`}
          >
            <span>📷 Julian V. (Team)</span>
            <span className="font-mono text-[9px] opacity-70">Creator Hub</span>
          </button>
          <button 
            id="login-as-admin"
            onClick={() => handleAutoLogin('admin')} 
            className={`w-full text-left px-3 py-1.5 rounded text-xs font-medium flex items-center justify-between transition-colors ${currentRole === 'admin' ? 'bg-electric-blue text-white' : 'bg-white/5 hover:bg-white/10 text-on-surface'}`}
          >
            <span>💼 Marcus Thorne (Admin)</span>
            <span className="font-mono text-[9px] opacity-70">Admin Console</span>
          </button>
        </div>
        <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-on-surface-variant">
          <span>Active View:</span>
          <span className="font-mono text-cyber-cyan font-bold capitalize">
            {currentRole === 'client' ? (clientTab === 'landing' ? 'Client Landing' : 'Client Portal') : `${currentRole} Portal`}
          </span>
        </div>
      </div>

      {/* TOP HEADER NAVIGATION */}
      <header className="fixed top-0 w-full z-40 bg-deep-void/80 backdrop-blur-xl border-b border-white/10 h-20">
        <div className="flex justify-between items-center px-6 md:px-12 h-full max-w-7xl mx-auto w-full">
          <div 
            onClick={() => {
              setCurrentRole('client');
              setClientTab('landing');
            }}
            className="cursor-pointer"
          >
            <IclicksLogo />
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
            <a 
              href="#pillars" 
              onClick={() => {
                setCurrentRole('client');
                setClientTab('landing');
              }}
              className={`transition-colors cursor-pointer ${currentRole === 'client' && clientTab === 'landing' ? 'text-white' : 'text-on-surface-variant hover:text-white'}`}
            >
              Services
            </a>
            <a 
              href="#portfolio" 
              onClick={() => {
                setCurrentRole('client');
                setClientTab('landing');
              }}
              className={`transition-colors cursor-pointer ${currentRole === 'client' && clientTab === 'landing' ? 'text-white' : 'text-on-surface-variant hover:text-white'}`}
            >
              Portfolio
            </a>
            <a 
              onClick={() => {
                setCurrentRole('client');
                setClientTab('portal');
              }}
              className={`transition-colors cursor-pointer ${currentRole === 'client' && clientTab === 'portal' ? 'text-cyber-cyan font-bold' : 'text-on-surface-variant hover:text-white'}`}
            >
              Client Portal
            </a>
            <a 
              onClick={() => {
                setCurrentRole('client');
                setClientTab('ai_studio');
              }}
              className={`transition-colors cursor-pointer flex items-center gap-1 ${currentRole === 'client' && clientTab === 'ai_studio' ? 'text-cyber-cyan font-bold' : 'text-on-surface-variant hover:text-white'}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
              AI Concept Studio
            </a>
            
            {/* Quick dashboard shortcuts depending on simulated login status */}
            {currentRole === 'admin' && (
              <span className="text-cyber-cyan border border-cyber-cyan/30 bg-cyber-cyan/10 px-2 py-1 rounded text-[10px] animate-pulse">
                ADMIN MODE
              </span>
            )}
            {currentRole === 'creator' && (
              <span className="text-electric-blue border border-electric-blue/30 bg-electric-blue/10 px-2 py-1 rounded text-[10px]">
                CREATOR LOGGED IN
              </span>
            )}
          </nav>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-xs font-semibold text-white leading-tight">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-mono uppercase">
                    {currentUser.role}
                  </span>
                </div>
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20 hover:border-electric-blue transition-colors">
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button 
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-on-surface-variant hover:text-error hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowLoginOverlay(true)}
                  className="font-mono text-xs text-on-surface-variant hover:text-white px-4 py-2 transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <button 
                  id="book-now-button"
                  onClick={() => {
                    setCurrentRole('client');
                    setShowBookingModal(true);
                  }}
                  className="bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-xs uppercase font-bold tracking-widest px-6 py-2.5 rounded-lg transition-all active:scale-95 shadow-lg shadow-electric-blue/20 cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* RENDER DYNAMIC WORKSPACE BASED ON ROLE ACCESS */}
      <main className="flex-1 pt-20">

        {/* 1. MAIN CLIENT EXPERIENCE */}
        {currentRole === 'client' && (
          <div className="animate-fade-in relative min-h-[90vh]">
            <WatermarkBackground />
            
            {clientTab === 'landing' && (
              <div className="relative z-10">
            
            {/* HERO SECTION */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-12 overflow-hidden border-b border-white/5">
              {/* Glow spots */}
              <div className="absolute top-1/4 -left-20 w-96 h-96 bg-electric-blue/10 blur-[150px] rounded-full pointer-events-none"></div>
              <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyber-cyan/10 blur-[150px] rounded-full pointer-events-none"></div>
              
              <div className="px-6 md:px-12 w-full max-w-5xl z-10 text-center">
                <div className="inline-block mb-6 px-4 py-1.5 glass-morphism rounded-full select-none">
                  <span className="font-mono text-[11px] text-cyber-cyan uppercase tracking-[0.2em] font-medium">
                    ⚡ Premium Visual Engineering
                  </span>
                </div>
                
                <h1 className="font-display text-5xl md:text-7xl leading-tight tracking-tighter mb-8 font-bold">
                  <span className="text-white block sm:inline">Capture. </span>
                  <span className="text-on-surface-variant block sm:inline">Correct. </span>
                  <span className="gradient-text block sm:inline">Create.</span>
                </h1>
                
                <p className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                  High-end photography and cinematic reels for creators who demand digital precision, automated workflow, and artistic excellence.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="w-full sm:w-auto bg-gradient-to-r from-electric-blue to-cyber-cyan px-10 py-4 rounded-xl font-display text-base font-bold text-white glow-effect transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
                  >
                    Start Your Project
                  </button>
                  <a 
                    href="#portfolio"
                    className="w-full sm:w-auto text-center glass-morphism px-10 py-4 rounded-xl font-display text-base font-bold text-white border border-white/20 hover:bg-white/5 transition-all cursor-pointer"
                  >
                    View Portfolio
                  </a>
                </div>
              </div>

              {/* Viewfinder corner overlays */}
              <div className="absolute inset-x-8 md:inset-x-20 inset-y-28 pointer-events-none opacity-40 hidden sm:block">
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/50"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/50"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/50"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/50"></div>
                
                <div className="absolute top-4 left-6 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                  REC ● 4K 60FPS
                </div>
                <div className="absolute bottom-4 right-6 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                  ISO 400 | F/2.8
                </div>
              </div>
            </section>

            {/* PILLARS / SERVICES BENTO GRID */}
            <section id="pillars" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="mb-16">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-electric-blue block mb-2">HOW WE DELIVER</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Our Tech-First Pillars</h2>
                <div className="h-1 w-24 bg-gradient-to-r from-electric-blue to-cyber-cyan mt-4"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Capture */}
                <div className="md:col-span-5 relative glass-morphism rounded-2xl overflow-hidden group min-h-[380px] flex flex-col justify-end p-8">
                  <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-55 transition-opacity duration-500">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoR5WIrv51_1TGVKLzxvj46Bk4xIbIXFapPxtEKo6mm7iebjNuuhtjgxMKogNApzSa87hiX975qYtSxkRuf0Et9xSr1i5QMrxb7Rz2Iuh1PTWLIrXoWAUzP3C19qwmbYKr2jDoi0EO7NkdNRildbYYz5aR9cfFHY3pRrDABbRMGHZkvPFThupD7jiHY7VVlqH3BjCTsBXzSDjck6-PmO_-UqqPzxhZuj8LFW54_cpKWFOf3qFLpVLP" 
                      alt="Capture stage"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-deep-void/40 to-transparent z-10"></div>
                  
                  <div className="relative z-20">
                    <span className="font-mono text-[11px] text-cyber-cyan tracking-widest uppercase block mb-1">STAGE 01</span>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">Capture</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      Precision recording using industry-leading optics and high-bitrate sensors for uncompromising raw quality.
                    </p>
                  </div>
                </div>

                {/* Correct */}
                <div className="md:col-span-7 relative glass-morphism rounded-2xl overflow-hidden group min-h-[380px] flex flex-col justify-end p-8">
                  <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-55 transition-opacity duration-500">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlOysCDG4Vng_2IXk0YSh8ZwpLEpQE0yq3l_cH-_wuEiv4i4nGSEY05o4EgRIiaWrHVSy-kzJ1BzfmadI9atwtAeiHCYnk0_ZH4Sx7x9Sgc9iBqMtZ_AxPmkPA8nBWobEqKX5rT8TK4xT5iz48EUjAW3UcATi9NMTBjoaqaj0zQcKG11fcC4LwUo7FA338ooBzCSp0oKAGQNB-K3ctdeb3WqvaUsOHaxLoyiHCiII8AK0z6nmdbAyY" 
                      alt="Correct stage"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-deep-void/40 to-transparent z-10"></div>
                  
                  <div className="relative z-20">
                    <span className="font-mono text-[11px] text-cyber-cyan tracking-widest uppercase block mb-1">STAGE 02</span>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">Correct</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed max-w-md">
                      Advanced post-processing workflow including high-fidelity color grading, skin retouching, and optical stabilization.
                    </p>
                  </div>
                </div>

                {/* Create */}
                <div className="md:col-span-12 relative glass-morphism rounded-2xl overflow-hidden group min-h-[250px] flex flex-col justify-center p-8 md:p-12">
                  <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-45 transition-opacity duration-500">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuANtUCcPFEliFldYzi6SpMggotrstDzxYLi2mAMCWzvIJYR4g-ey385eUDZ_IahOqM7Sz_oJSmOjL7zPG6pyzPQBK_CUlgW3jRVChGoCRf4tkQ0UsJZXFbTUTxnvs3UTuogfi1maD9-rSGIc7CGPWSMuAJhgcQ9Pmceq1L4pNE0UiA9bGwQkBuJaYrhoTpBFlAGuewXRTB49Odq9h_ZIuEjop97ux2DbvQwp-Qr1jc0xQ5xl3TxzbU0" 
                      alt="Create stage"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-deep-void via-deep-void/10 to-transparent z-10"></div>
                  
                  <div className="relative z-20 max-w-xl">
                    <span className="font-mono text-[11px] text-cyber-cyan tracking-widest uppercase block mb-1">STAGE 03</span>
                    <h3 className="font-display text-3xl font-bold text-white mb-3">Create</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      Turning corrected assets into high-impact visual stories tailored for premium brand positioning and social dominance.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* PORTFOLIO SHOWCASE ASYMMETRIC */}
            <section id="portfolio" className="bg-surface-container-lowest py-24 border-t border-b border-white/5">
              <div className="px-6 md:px-12 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-cyan block mb-2">CURATED WORK</span>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Featured Portfolio</h2>
                    <p className="text-on-surface-variant text-sm mt-3 max-w-md font-light">
                      Browse our latest collection of premium architectural photography, short-form video productions, and product commercials.
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="text-electric-blue font-mono text-xs uppercase font-bold tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform cursor-pointer"
                  >
                    Book Your Session Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Case study 1 */}
                  <div className="flex flex-col gap-4">
                    <div className="aspect-[4/5] relative glass-morphism overflow-hidden rounded-2xl group">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcyagDzu_LgMsT05iGLvSF6vQVRZZm0q-vm1onNwd0uofYS_dTLfec_tcwU_5pIcqL_b2GFku9u5Luj9e7epU7ggwOW32XqpGjCJJCtKGTanRMC_KX2dkQUz3q88mutqeWtRk_XCqEgUNTeZAi1RaKMt9dqyygcBs0FLkEQlRnAD0W_ahqqsaSR9J8FHsHwqra-c1KZDxAUimTGggKrDC0cnbL9kWeGGd2znG3RtxUQSAMnpA0ltPx" 
                        alt="Urban Tech Editorial"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute top-3 left-3 border-t border-l border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-3 right-3 border-t border-r border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-on-surface-variant">01 / BRANDING</span>
                      <h4 className="font-display text-lg font-bold text-white mt-1">Urban Tech Editorial</h4>
                    </div>
                  </div>

                  {/* Case study 2 */}
                  <div className="flex flex-col gap-4 md:translate-y-12">
                    <div className="aspect-[4/5] relative glass-morphism overflow-hidden rounded-2xl group">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdiafFIODojqYD5d7J30XVx9krWfHyT2QH4XXDShYc9er4gs5Wdgs-UWhVno3pbUMaItbNIuzesnxiq_PqET7O0orXqMwNz8ZhJ0hlbQuBRs2XH3MAGQ3j4TGCYAHa4S2VPo803sRAigmxK7UbNdop7ZPqqfLRO_DxmPLE1bqFqVtjSmGf6yKArPeKGefE-jX9LLItXj_96sJkGcwB3AYSU6RDR68_iNnocXwUCpWzNy_LgZ6jjNdw" 
                        alt="Neon Glass Residence"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute top-3 left-3 border-t border-l border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-3 right-3 border-t border-r border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-on-surface-variant">02 / ARCHITECTURE</span>
                      <h4 className="font-display text-lg font-bold text-white mt-1">Neon Glass Residence</h4>
                    </div>
                  </div>

                  {/* Case study 3 */}
                  <div className="flex flex-col gap-4">
                    <div className="aspect-[4/5] relative glass-morphism overflow-hidden rounded-2xl group">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYj9LeohD7vaMoD3InlwOH6_DTRV_RNvn3eWJaqUySLjmUcI2WY8tO9DZM66V3FwNZVeFCB7P5iII6nSqTuNGWFoJDNUElIKu0UVqDaa5cyMu3Y11qGJ38Ckq7I5FzT7YihALZ_7ZAxVU-09OTY3DOR71xfCQgauDtOiVUV7SeENt3R8blcV6ynejxX2zMHEI8SHm90Njcbk_wbBAfeTZZ7C10li9-dvMGn1NyXt3KtlZnKSIFyu4i" 
                        alt="Optic Core Product Shot"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute top-3 left-3 border-t border-l border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-3 right-3 border-t border-r border-white/40 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-on-surface-variant">03 / PRODUCT</span>
                      <h4 className="font-display text-lg font-bold text-white mt-1">Optic Core Product Shot</h4>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PRECISION WORKFLOW */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-cyan block mb-2">INTELLIGENT PIPELINE</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Precision Workflow</h2>
                <p className="text-on-surface-variant text-sm mt-4 max-w-md mx-auto font-light">
                  Our automated booking system ensures a seamless, structured transition from initial creative concept to high-fidelity asset delivery.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-morphism p-8 rounded-2xl flex flex-col items-center text-center hover:bg-electric-blue/5 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-6">
                    <Calendar className="w-5 h-5 text-electric-blue" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">Sync &amp; Schedule</h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    Select your service and pick an available studio slot. Our system automatically manages team availability and gear preparation.
                  </p>
                </div>

                <div className="glass-morphism p-8 rounded-2xl flex flex-col items-center text-center hover:bg-electric-blue/5 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-6">
                    <Camera className="w-5 h-5 text-electric-blue" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">The Shoot</h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    High-precision on-location or in-studio execution. Real-time digital tethering ensures immediate client-side preview and verification.
                  </p>
                </div>

                <div className="glass-morphism p-8 rounded-2xl flex flex-col items-center text-center hover:bg-electric-blue/5 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-5 h-5 text-electric-blue" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">Digital Polish</h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    AI-enhanced and manually post-processed. Corrected exposures, color grading curves, and skin retouching meet pristine standards.
                  </p>
                </div>

                <div className="glass-morphism p-8 rounded-2xl flex flex-col items-center text-center hover:bg-electric-blue/5 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-6">
                    <Layers className="w-5 h-5 text-electric-blue" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">Instant Delivery</h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    Direct access to your high-resolution masters and 4K reels via our secure, integrated portal immediately upon post-pro completion.
                  </p>
                </div>
              </div>
            </section>

            {/* FINAL CTA SECTION */}
            <section className="py-24 bg-deep-void relative overflow-hidden border-t border-white/5">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-cyber-cyan opacity-5"></div>
              <div className="px-6 md:px-12 max-w-5xl mx-auto relative z-10 text-center">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-8">
                  Ready to elevate your visual identity?
                </h2>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="bg-gradient-to-r from-electric-blue to-cyber-cyan px-12 py-5 rounded-xl font-display text-lg font-bold text-white shadow-2xl shadow-electric-blue/30 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer animate-pulse"
                  >
                    Book Your Session
                  </button>
                  <a 
                    onClick={() => setShowBookingModal(true)}
                    className="font-mono text-xs uppercase font-bold tracking-widest text-on-surface-variant hover:text-white border-b border-transparent hover:border-electric-blue transition-all pb-1 cursor-pointer"
                  >
                    Request Custom Quote
                  </a>
                </div>
              </div>
            </section>
            
            </div>
            )}

            {clientTab === 'portal' && (
              /* RENDER HIGH-FIDELITY CLIENT PORTAL */
              <div className="relative z-10 py-12 px-6 md:px-12 max-w-7xl mx-auto min-h-[80vh] space-y-10 animate-fade-in">
                {/* Profile header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-cyber-cyan">
                      <img 
                        src={clientProfiles[activeClientPersona]?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"} 
                        alt="Client Avatar" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-cyber-cyan uppercase font-bold tracking-wider">
                          CLIENT WORKSPACE
                        </span>
                        <span className="bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-[9px] font-mono px-2 py-0.5 rounded uppercase">
                          captured by iPhone
                        </span>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                        {clientProfiles[activeClientPersona]?.name || "Client Portal"}
                      </h2>
                      <p className="text-on-surface-variant text-xs mt-0.5 font-mono">
                        Space: {clientProfiles[activeClientPersona]?.company || "Independent"}
                      </p>
                    </div>
                  </div>

                  {/* Persona Switcher to test and simulate client spaces */}
                  <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-xl border border-white/5">
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                      Switch Profile:
                    </span>
                    <select 
                      value={activeClientPersona}
                      onChange={(e) => setActiveClientPersona(e.target.value)}
                      className="bg-deep-void border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono cursor-pointer focus:border-cyber-cyan"
                    >
                      {Object.keys(clientProfiles).map(key => (
                        <option key={key} value={key}>
                          {clientProfiles[key].name} ({clientProfiles[key].company})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Main Client Dashboard Tabs Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Sub-navigation */}
                  <div className="lg:col-span-3 space-y-2">
                    <button 
                      onClick={() => setClientPortalSection('profile')}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${clientPortalSection === 'profile' ? 'bg-cyber-cyan text-black font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                    >
                      <User className="w-4 h-4" />
                      Contact Info
                    </button>
                    <button 
                      onClick={() => setClientPortalSection('bookings')}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${clientPortalSection === 'bookings' ? 'bg-cyber-cyan text-black font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                    >
                      <Calendar className="w-4 h-4" />
                      Booking History
                    </button>
                    <button 
                      onClick={() => setClientPortalSection('billing')}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${clientPortalSection === 'billing' ? 'bg-cyber-cyan text-black font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                    >
                      <FileText className="w-4 h-4" />
                      Billing &amp; Invoices
                    </button>

                    <div className="pt-6 border-t border-white/5 mt-6">
                      <div className="bg-surface-container p-4 rounded-xl border border-white/5 space-y-2">
                        <div className="flex items-center gap-1.5 text-cyber-cyan">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-mono text-[9px] uppercase tracking-wider font-bold">Captured on iPhone</span>
                        </div>
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          All events and shoots are captured exclusively using high-end iOS equipment with custom professional rig stabilization and LUT parameters.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Portal Content panels */}
                  <div className="lg:col-span-9 space-y-6">
                    
                    {/* SECTION 1: PROFILE MANAGEMENT */}
                    {clientPortalSection === 'profile' && (
                      <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden space-y-6 animate-fade-in">
                        {/* Corner markers */}
                        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-white/10"></div>
                        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-white/10"></div>

                        <div className="space-y-1">
                          <h3 className="font-display text-xl font-bold text-white">Contact Information</h3>
                          <p className="text-on-surface-variant text-xs">
                            Manage your official contact credentials, organization parameters, and artistic styling preferences.
                          </p>
                        </div>

                        {showProfileSuccessToast && (
                          <div className="bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs rounded-lg p-3 flex items-center gap-2 animate-pulse">
                            <CheckCircle className="w-4 h-4" />
                            <span>Contact credentials updated and synced to all active shoot metadata successfully.</span>
                          </div>
                        )}

                        <form onSubmit={handleSaveProfile} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                                FULL NAME
                              </label>
                              <input 
                                type="text" 
                                required
                                value={profileForm.name}
                                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-cyber-cyan focus:ring-0"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                                EMAIL ADDRESS
                              </label>
                              <input 
                                type="email" 
                                required
                                value={profileForm.email}
                                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-cyber-cyan focus:ring-0"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                                TELEPHONE CONTACT
                              </label>
                              <input 
                                type="text" 
                                value={profileForm.phone}
                                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-cyber-cyan focus:ring-0"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                                COMPANY / ORGANIZATION
                              </label>
                              <input 
                                type="text" 
                                value={profileForm.company}
                                onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
                                className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-cyber-cyan focus:ring-0"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                              BRAND DIRECTION &amp; PREFERENCES
                            </label>
                            <textarea 
                              rows={3}
                              value={profileForm.bio}
                              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                              className="w-full bg-deep-void border border-white/10 rounded-lg p-4 text-sm text-white focus:border-cyber-cyan focus:ring-0 resize-none"
                            />
                          </div>

                          <button 
                            type="submit"
                            className="bg-cyber-cyan text-black font-mono text-xs uppercase font-bold tracking-widest px-6 py-3 rounded-lg hover:bg-cyber-cyan/90 transition-colors cursor-pointer"
                          >
                            Save Profile Credentials ✓
                          </button>
                        </form>
                      </div>
                    )}

                    {/* SECTION 2: BOOKING HISTORY */}
                    {clientPortalSection === 'bookings' && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-display text-xl font-bold text-white">Booking History</h3>
                            <p className="text-on-surface-variant text-xs">
                              Review your customized studio capture slots, live production parameters, and creative briefs.
                            </p>
                          </div>
                          <button 
                            onClick={() => setShowBookingModal(true)}
                            className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-widest text-cyber-cyan cursor-pointer"
                          >
                            Book New Session +
                          </button>
                        </div>

                        <div className="space-y-4">
                          {bookings
                            .filter(b => b.clientName.toLowerCase().includes(clientProfiles[activeClientPersona]?.name.toLowerCase()) || 
                                         b.clientName.toLowerCase().includes(activeClientPersona.toLowerCase()))
                            .map((b) => (
                              <div 
                                key={b.id} 
                                className="glass-card rounded-xl p-6 relative group hover:border-cyber-cyan/20 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                              >
                                {/* Corner markers */}
                                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20"></div>
                                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20"></div>

                                <div className="flex items-center gap-4 flex-1">
                                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10 relative">
                                    <img src={b.img} alt={b.serviceName} className="w-full h-full object-cover" />
                                    <div className="absolute bottom-0.5 right-0.5 text-[8px] bg-black/80 px-1 text-cyber-cyan font-mono uppercase">
                                      iPhone
                                    </div>
                                  </div>

                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      {b.status === 'pending' ? (
                                        <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-400 text-[10px] font-mono rounded border border-yellow-500/20">
                                          PENDING APPROVAL
                                        </span>
                                      ) : b.status === 'assigned' ? (
                                        <span className="px-2 py-0.5 bg-electric-blue/10 text-electric-blue text-[10px] font-mono rounded border border-electric-blue/20">
                                          CREATOR ASSIGNED
                                        </span>
                                      ) : (
                                        <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-mono rounded border border-green-500/20">
                                          COMPLETED
                                        </span>
                                      )}
                                      <span className="font-mono text-xs text-on-surface-variant">Slot {b.id}</span>
                                      <span className="text-[10px] text-cyber-cyan font-mono border border-cyber-cyan/30 bg-cyber-cyan/5 px-1.5 rounded uppercase">
                                        Captured by iPhone
                                      </span>
                                    </div>

                                    <h4 className="font-display text-base font-bold text-white">
                                      {b.serviceName}
                                    </h4>

                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant font-light">
                                      <span className="flex items-center gap-1">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {b.date}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        {b.time}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {b.location}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex flex-col items-end gap-2 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                                  {b.assignedCreatorId && (
                                    <div className="flex items-center gap-2 mb-1.5">
                                      <div className="w-6 h-6 rounded-full overflow-hidden border border-cyber-cyan">
                                        <img src={b.assignedCreatorAvatar} alt={b.assignedCreatorName} className="w-full h-full object-cover" />
                                      </div>
                                      <span className="text-xs text-white font-semibold">{b.assignedCreatorName}</span>
                                    </div>
                                  )}
                                  <div className="flex gap-2">
                                    <button 
                                      onClick={() => setSelectedBookingForBrief(b)}
                                      className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded text-xs text-white font-mono uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      View Brief Specs
                                    </button>
                                    {b.status === 'completed' && (
                                      <button 
                                        onClick={() => setInvoiceToView(b)}
                                        className="bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/20 px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer font-bold"
                                      >
                                        Invoice Receipt
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}

                          {bookings.filter(b => b.clientName.toLowerCase().includes(clientProfiles[activeClientPersona]?.name.toLowerCase()) || 
                                                 b.clientName.toLowerCase().includes(activeClientPersona.toLowerCase())).length === 0 && (
                            <div className="glass-card p-12 rounded-2xl text-center space-y-3">
                              <Calendar className="w-12 h-12 text-on-surface-variant mx-auto opacity-30" />
                              <h4 className="text-white font-bold font-display text-lg">No Booking History Found</h4>
                              <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                                You do not have any active or completed booking slots. Use the form to submit your digital asset requirements.
                              </p>
                              <button 
                                onClick={() => setShowBookingModal(true)}
                                className="bg-cyber-cyan text-black font-mono text-xs uppercase font-bold tracking-widest px-6 py-2.5 rounded-lg hover:bg-cyber-cyan/90 transition-all cursor-pointer mt-2"
                              >
                                Book Now
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SECTION 3: INVOICES & BILLING */}
                    {clientPortalSection === 'billing' && (
                      <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden space-y-6 animate-fade-in">
                        {/* Corner markers */}
                        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-white/10"></div>
                        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-white/10"></div>

                        <div className="space-y-1 pb-4 border-b border-white/5">
                          <h3 className="font-display text-xl font-bold text-white">Billing &amp; Invoices</h3>
                          <p className="text-on-surface-variant text-xs">
                            Secure, printable ivory invoice logs for completed capture sessions. Prices are decided and customized by the Administrator.
                          </p>
                        </div>

                        {/* Payment warning/notice - "payment is not needed displayed in website" */}
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex gap-3 text-xs text-amber-300 leading-relaxed">
                          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-mono uppercase font-bold text-[10px] block mb-1">ONLINE PAYMENTS DEACTIVATED</span>
                            <p>
                              In accordance with the client team agreement, direct credit card charges or online billing portals are not displayed on this workspace. 
                              All pricing amounts are decided custom-made by the Administrator and processed securely offline.
                            </p>
                          </div>
                        </div>

                        {/* Invoices List */}
                        <div className="space-y-4">
                          <span className="font-mono text-[9px] text-cyber-cyan uppercase tracking-widest block font-bold">
                            COMPLETED SESSION INVOICES
                          </span>

                          <div className="divide-y divide-white/5 font-mono text-xs">
                            {bookings
                              .filter(b => (b.clientName.toLowerCase().includes(clientProfiles[activeClientPersona]?.name.toLowerCase()) || 
                                           b.clientName.toLowerCase().includes(activeClientPersona.toLowerCase())))
                              .map((b) => (
                                <div key={b.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-white font-bold">#INV-WTC-{b.id.split('-')[1] || '7832'}</span>
                                      <span className={`px-2 py-0.2 text-[9px] font-mono rounded ${b.status === 'completed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'}`}>
                                        {b.status.toUpperCase()}
                                      </span>
                                    </div>
                                    <p className="text-on-surface-variant text-[11px] font-sans">
                                      {b.serviceName} • {b.date}
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                    <div className="text-right">
                                      <p className="text-white font-bold">${b.amount.toFixed(2)}</p>
                                      <p className="text-[10px] text-on-surface-variant">Custom Cost</p>
                                    </div>
                                    <button 
                                      onClick={() => setInvoiceToView(b)}
                                      className="bg-cyber-cyan text-black hover:bg-cyber-cyan/90 font-mono text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded transition-colors cursor-pointer"
                                    >
                                      VIEW INVOICE
                                    </button>
                                  </div>
                                </div>
                              ))}

                            {bookings.filter(b => (b.clientName.toLowerCase().includes(clientProfiles[activeClientPersona]?.name.toLowerCase()) || 
                                                 b.clientName.toLowerCase().includes(activeClientPersona.toLowerCase()))).length === 0 && (
                              <div className="py-8 text-center text-on-surface-variant font-light">
                                No completed productions or custom cost estimations found.
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            )}

            {clientTab === 'ai_studio' && (
              /* RENDER THE AI CONCEPT STUDIO WORKSPACE */
              <div className="relative z-10 py-12 px-6 md:px-12 max-w-7xl mx-auto min-h-[80vh] space-y-10 animate-fade-in text-white">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-8">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                      </div>
                      <span className="font-mono text-xs text-cyber-cyan uppercase font-bold tracking-wider">
                        AI CONCEPT STUDIO
                      </span>
                    </div>
                    <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
                      Creative Simulation Workspace
                    </h2>
                    <p className="text-on-surface-variant text-sm mt-1 max-w-2xl font-light">
                      Design and research shoot concepts. Generate cinematic visual assets using the specialized <span className="text-cyber-cyan">gemini-3-pro-image-preview</span> engine, or tap live search trends with <span className="text-cyber-cyan">gemini-3.5-flash</span> search grounding.
                    </p>
                  </div>
                  
                  {/* Mode Selector */}
                  <div className="flex gap-2 p-1 bg-surface-container-lowest rounded-xl border border-white/5 w-full md:w-auto shrink-0">
                    <button
                      onClick={() => setAiStudioSubTab('image_generator')}
                      className={`flex-1 md:flex-initial px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-all ${aiStudioSubTab === 'image_generator' ? 'bg-cyber-cyan text-deep-void shadow-lg' : 'text-on-surface-variant hover:text-white hover:bg-white/5'}`}
                    >
                      Image Generator
                    </button>
                    <button
                      onClick={() => setAiStudioSubTab('search_grounding')}
                      className={`flex-1 md:flex-initial px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-all ${aiStudioSubTab === 'search_grounding' ? 'bg-cyber-cyan text-deep-void shadow-lg' : 'text-on-surface-variant hover:text-white hover:bg-white/5'}`}
                    >
                      Search Grounding
                    </button>
                  </div>
                </div>

                {/* Subtab 1: Image Generator */}
                {aiStudioSubTab === 'image_generator' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Form: Controls */}
                    <div className="lg:col-span-5 glass-card rounded-2xl p-6 border-white/10 space-y-6">
                      <div className="border-b border-white/5 pb-4">
                        <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                          <Sliders className="w-4 h-4 text-cyber-cyan" />
                          Generator Controls
                        </h3>
                        <p className="text-on-surface-variant text-xs mt-1">
                          Configure image generation size, ratio, and scene parameters.
                        </p>
                      </div>

                      <form onSubmit={handleGenerateImage} className="space-y-6">
                        {/* Prompt Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                            Shoot Concept Prompt
                          </label>
                          <textarea
                            value={imagePrompt}
                            onChange={(e) => setImagePrompt(e.target.value)}
                            rows={4}
                            placeholder="Describe your creative vision in detail, e.g., 'Sleek iPhone Pro mockup on brutalist concrete slab, dark neon lighting, hyperrealistic studio photography...'"
                            className="w-full bg-deep-void border border-white/10 rounded-xl p-3 text-sm text-white focus:border-cyber-cyan focus:outline-none placeholder:text-white/20 leading-relaxed font-sans"
                            disabled={isGeneratingImage}
                          />
                        </div>

                        {/* Image Size Selection (Affordance for 1K, 2K, 4K) */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <label className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                              Output Resolution
                            </label>
                            <span className="text-[10px] text-cyber-cyan font-mono uppercase font-bold bg-cyber-cyan/10 px-2 py-0.5 rounded border border-cyber-cyan/20">
                              {imageSize === '1K' && '1024 x 1024px'}
                              {imageSize === '2K' && '2048 x 2048px'}
                              {imageSize === '4K' && '4096 x 4096px'}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {(['1K', '2K', '4K'] as const).map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setImageSize(size)}
                                disabled={isGeneratingImage}
                                className={`py-2 px-3 rounded-lg font-mono text-xs uppercase font-bold border transition-all ${imageSize === size ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan shadow-[0_0_15px_rgba(0,209,255,0.1)]' : 'border-white/10 bg-white/5 text-on-surface hover:border-white/30'}`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                          <p className="text-[10px] text-on-surface-variant font-light italic">
                            High-quality upscaling via gemini-3-pro-image-preview.
                          </p>
                        </div>

                        {/* Aspect Ratio */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                            Aspect Ratio
                          </label>
                          <div className="grid grid-cols-4 gap-2">
                            {[
                              { label: '1:1 Square', value: '1:1' },
                              { label: '16:9 Landscape', value: '16:9' },
                              { label: '9:16 Portrait', value: '9:16' },
                              { label: '4:3 Classic', value: '4:3' }
                            ].map((ratio) => (
                              <button
                                key={ratio.value}
                                type="button"
                                onClick={() => setImageAspectRatio(ratio.value)}
                                disabled={isGeneratingImage}
                                className={`py-2 px-1 rounded-lg font-mono text-[10px] font-bold border transition-all ${imageAspectRatio === ratio.value ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan' : 'border-white/10 bg-white/5 text-on-surface hover:border-white/30'}`}
                              >
                                {ratio.value}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Prompt Inspirations */}
                        <div className="space-y-2 pt-2">
                          <span className="block text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                            Concept Inspirations
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              'iPhone 16 Pro camera lenses module close-up on brutalist podium, neon teal studio lights',
                              'Cinematic editorial portrait under dramatic geometric golden-hour shadows',
                              'Brutalist concrete architecture with dark sunset shadows, minimal shot on iPhone',
                              'Dark futuristic workspace with neon blue keyboard reflecting on sleek glass desk'
                            ].map((insp, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setImagePrompt(insp)}
                                disabled={isGeneratingImage}
                                className="text-[10px] bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white border border-white/5 rounded-full px-2.5 py-1 text-left line-clamp-1 max-w-full transition-all cursor-pointer"
                              >
                                {idx === 0 && '📸 Lens Module'}
                                {idx === 1 && '👥 Portrait shadow'}
                                {idx === 2 && '🏢 Brutalist raw'}
                                {idx === 3 && '💻 Desk neon'}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Error message */}
                        {imageGenError && (
                          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{imageGenError}</span>
                          </div>
                        )}

                        {/* Submit Button */}
                        <button
                          type="submit"
                          disabled={isGeneratingImage || !imagePrompt.trim()}
                          className={`w-full py-3 px-4 rounded-xl font-mono text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${isGeneratingImage ? 'bg-white/10 text-white/40 border border-white/5' : 'bg-cyber-cyan text-deep-void hover:bg-cyber-cyan/90 font-bold shadow-lg shadow-cyber-cyan/20 active:scale-[0.98]'}`}
                        >
                          {isGeneratingImage ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              <span>Rendering {imageSize} UHD Concept...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" />
                              <span>Generate Reference Asset</span>
                            </>
                          )}
                        </button>
                      </form>
                    </div>

                    {/* Right Panel: Gallery workspace */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                          <Layers className="w-4 h-4 text-cyber-cyan" />
                          Creative Concept Releases
                        </h3>
                        <span className="font-mono text-xs text-on-surface-variant font-bold">
                          {generatedImages.length} Saved Visuals
                        </span>
                      </div>

                      {/* Generating Shimmer Loader */}
                      {isGeneratingImage && (
                        <div className="glass-card rounded-2xl border-white/10 p-5 space-y-4 animate-pulse">
                          <div className="relative bg-white/5 rounded-xl flex items-center justify-center border border-white/5 overflow-hidden" style={{ aspectRatio: imageAspectRatio === '16:9' ? '16/9' : imageAspectRatio === '9:16' ? '9/16' : '1/1' }}>
                            <div className="flex flex-col items-center gap-3 text-center p-6 text-on-surface-variant">
                              <div className="w-8 h-8 border-2 border-cyber-cyan border-t-transparent rounded-full animate-spin"></div>
                              <span className="font-mono text-xs text-cyber-cyan font-bold uppercase tracking-wider animate-pulse">
                                Simulating {imageSize} Asset Canvas...
                              </span>
                              <span className="text-[10px] text-white/50 max-w-sm leading-relaxed">
                                Deploying gemini-3-pro-image-preview pipeline to compile resolution, light vectors, and cinematic rendering textures.
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Asset Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {generatedImages.map((img) => (
                          <div key={img.id} className="glass-card rounded-2xl border-white/10 overflow-hidden group hover:border-cyber-cyan/30 transition-all duration-300 flex flex-col justify-between">
                            {/* Image container with exact aspect ratio */}
                            <div className="relative bg-deep-void overflow-hidden border-b border-white/5" style={{ aspectRatio: img.aspectRatio === '16:9' ? '16/9' : img.aspectRatio === '9:16' ? '9/16' : '1/1' }}>
                              <img
                                src={img.base64}
                                alt={img.prompt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-3 left-3 flex gap-1.5">
                                <span className="bg-deep-void/80 backdrop-blur-md border border-white/10 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                                  {img.size}
                                </span>
                                <span className="bg-deep-void/80 backdrop-blur-md border border-white/10 text-cyber-cyan font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                                  {img.aspectRatio}
                                </span>
                              </div>
                            </div>

                            {/* Prompt and info */}
                            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                              <p className="text-xs text-on-surface-variant font-light leading-relaxed line-clamp-3">
                                "{img.prompt}"
                              </p>
                              
                              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                                <span className="text-[9px] text-white/30 font-mono">
                                  {img.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                                <button
                                  onClick={() => {
                                    const link = document.createElement('a');
                                    link.href = img.base64;
                                    link.download = `${img.id}-${img.size}.png`;
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                  }}
                                  className="text-[10px] text-cyber-cyan hover:text-white font-mono uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Download Asset
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Subtab 2: Search Grounding */}
                {aiStudioSubTab === 'search_grounding' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Form: Query */}
                    <div className="lg:col-span-5 glass-card rounded-2xl p-6 border-white/10 space-y-6">
                      <div className="border-b border-white/5 pb-4">
                        <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                          <Search className="w-4 h-4 text-cyber-cyan" />
                          Deploy Intel Scout
                        </h3>
                        <p className="text-on-surface-variant text-xs mt-1">
                          Query the Google Search index via Gemini for real-time photography insights, gear news, or locations.
                        </p>
                      </div>

                      <form onSubmit={handleSearchGrounding} className="space-y-6">
                        {/* Search Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                            Search Inquiry
                          </label>
                          <textarea
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            rows={3}
                            placeholder="What do you want to research? e.g. 'Live weather conditions in Los Angeles today for filming', 'Best concrete brutalist photo locations in Berlin'..."
                            className="w-full bg-deep-void border border-white/10 rounded-xl p-3 text-sm text-white focus:border-cyber-cyan focus:outline-none placeholder:text-white/20 leading-relaxed font-sans"
                            disabled={isSearching}
                          />
                        </div>

                        {/* Suggestions */}
                        <div className="space-y-2 pt-2">
                          <span className="block text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                            Popular Inquiry Coordinates
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              'What is the exact sunset time and weather forecast in New York City today?',
                              'Best outdoor brutalist concrete architectural shoot locations in Berlin with addresses',
                              'What are the trending visual design color palettes for fashion photography in summer?',
                              'Top-rated portable carbon-fiber light stands for mobile iPhone outdoor shoots'
                            ].map((q, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setSearchQuery(q)}
                                disabled={isSearching}
                                className="text-[10px] bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white border border-white/5 rounded-full px-2.5 py-1 text-left line-clamp-1 max-w-full transition-all cursor-pointer"
                              >
                                {idx === 0 && '🌇 NYC Sunset Weather'}
                                {idx === 1 && '🏢 Berlin Brutalism'}
                                {idx === 2 && '🎨 Color Palette Trends'}
                                {idx === 3 && '🎥 Portable Light Stands'}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Error display */}
                        {searchError && (
                          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{searchError}</span>
                          </div>
                        )}

                        {/* Submit Button */}
                        <button
                          type="submit"
                          disabled={isSearching || !searchQuery.trim()}
                          className={`w-full py-3 px-4 rounded-xl font-mono text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${isSearching ? 'bg-white/10 text-white/40 border border-white/5' : 'bg-cyber-cyan text-deep-void hover:bg-cyber-cyan/90 font-bold shadow-lg shadow-cyber-cyan/20 active:scale-[0.98]'}`}
                        >
                          {isSearching ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              <span>Scanning Search Index...</span>
                            </>
                          ) : (
                            <>
                              <Search className="w-4 h-4" />
                              <span>Deploy Intel Scout</span>
                            </>
                          )}
                        </button>
                      </form>
                    </div>

                    {/* Right Panel: Scout Console */}
                    <div className="lg:col-span-7 glass-card rounded-2xl border-white/10 p-6 min-h-[400px] flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                          <h3 className="font-display text-lg font-bold text-cyber-cyan flex items-center gap-2">
                            <Tv className="w-4 h-4 text-cyber-cyan" />
                            Scouted Intelligence Console
                          </h3>
                          <span className="font-mono text-[9px] bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan px-2 py-0.5 rounded uppercase">
                            GROUNDED DATA ON
                          </span>
                        </div>

                        {/* Empty state */}
                        {!isSearching && !searchResultText && (
                          <div className="py-16 text-center text-on-surface-variant font-light flex flex-col items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 relative">
                              <div className="absolute inset-0 rounded-full border border-cyber-cyan/30 animate-ping opacity-30"></div>
                              <Search className="w-6 h-6 text-cyber-cyan" />
                            </div>
                            <div>
                              <p className="font-mono text-xs uppercase font-bold text-white tracking-wider">Scout Idle</p>
                              <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-1 leading-relaxed">
                                Coordinate your query in the left panel and click 'Deploy Intel Scout' to fetch verified search results directly from Google index.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Loading State */}
                        {isSearching && (
                          <div className="py-16 text-center flex flex-col items-center gap-4 animate-pulse">
                            <div className="w-16 h-16 rounded-full border-2 border-cyber-cyan border-t-transparent animate-spin flex items-center justify-center">
                              <Sparkles className="w-5 h-5 text-cyber-cyan" />
                            </div>
                            <div>
                              <p className="font-mono text-xs uppercase font-bold text-cyber-cyan tracking-wider">Retrieving Grounded Telemetry</p>
                              <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-1 leading-relaxed">
                                Resolving query variables, scanning index vectors, and filtering live search-grounded citations...
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Search Result Text Display */}
                        {searchResultText && (
                          <div className="space-y-6">
                            {/* Answer text */}
                            <div className="space-y-4 text-sm text-white/90 leading-relaxed font-sans bg-white/5 rounded-xl p-5 border border-white/5 max-h-[400px] overflow-y-auto">
                              {searchResultText.split('\n\n').map((paragraph, index) => {
                                if (paragraph.trim().startsWith('*') || paragraph.trim().startsWith('-')) {
                                  // Render lists
                                  return (
                                    <ul key={index} className="list-disc pl-5 space-y-1 text-on-surface-variant">
                                      {paragraph.split('\n').map((li, liIdx) => (
                                        <li key={liIdx}>{li.replace(/^[\s*-]+/, '').trim()}</li>
                                      ))}
                                    </ul>
                                  );
                                }
                                return (
                                  <p key={index} className="text-on-surface-variant leading-relaxed">
                                    {paragraph}
                                  </p>
                                );
                              })}
                            </div>

                            {/* Sources */}
                            {searchResultSources.length > 0 && (
                              <div className="space-y-3">
                                <span className="block font-mono text-[10px] text-cyber-cyan uppercase tracking-wider font-bold">
                                  Verified Search Sources ({searchResultSources.length})
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  {searchResultSources.map((source, sIdx) => (
                                    <a
                                      key={sIdx}
                                      href={source.uri}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-between p-3 bg-deep-void border border-white/10 rounded-xl hover:border-cyber-cyan/40 hover:bg-white/5 transition-all group"
                                    >
                                      <div className="flex items-center gap-2.5 truncate">
                                        <div className="w-6 h-6 rounded-lg bg-cyber-cyan/10 flex items-center justify-center shrink-0">
                                          <Info className="w-3.5 h-3.5 text-cyber-cyan" />
                                        </div>
                                        <div className="text-left truncate">
                                          <p className="text-xs font-semibold text-white truncate group-hover:text-cyber-cyan transition-colors">
                                            {source.title}
                                          </p>
                                          <p className="text-[10px] text-on-surface-variant truncate">
                                            {source.uri}
                                          </p>
                                        </div>
                                      </div>
                                      <ArrowRight className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-cyber-cyan group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Footer banner */}
                      <div className="pt-4 border-t border-white/5 text-[10px] text-on-surface-variant font-mono flex justify-between items-center mt-6">
                        <span>Index Sync: Active (Real-Time)</span>
                        <span className="text-cyber-cyan">Models: gemini-3.5-flash / googleSearch</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}


        {/* 2. ADMIN CONSOLE EXPERIENCE */}
        {currentRole === 'admin' && (
          <WatermarkBackground>
            <div className="relative z-10 flex min-h-[90vh]">
            {/* Sidebar nav */}
            <aside className="w-64 bg-surface-container-lowest border-r border-white/5 flex flex-col justify-between py-6 shrink-0 hidden md:flex">
              <div className="px-6">
                <span className="font-mono text-[10px] text-cyber-cyan tracking-[0.25em] uppercase block mb-1 font-bold">
                  ADMIN CONSOLE
                </span>
                <div className="mt-2">
                  <IclicksLogo />
                </div>
                
                <div className="mt-8 space-y-1">
                  <button 
                    onClick={() => setAdminTab('dashboard')}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${adminTab === 'dashboard' ? 'bg-electric-blue text-white font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                  >
                    <Layers className="w-4 h-4" />
                    Dashboard
                  </button>
                  <button 
                    onClick={() => setAdminTab('bookings')}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${adminTab === 'bookings' ? 'bg-electric-blue text-white font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                  >
                    <Calendar className="w-4 h-4" />
                    Slot Bookings
                  </button>
                  <button 
                    onClick={() => setAdminTab('creators')}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${adminTab === 'creators' ? 'bg-electric-blue text-white font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                  >
                    <Users className="w-4 h-4" />
                    Team Creators
                  </button>
                </div>
              </div>

              <div className="px-6 pt-6 border-t border-white/5 space-y-2">
                <div className="bg-surface-container p-3 rounded-lg border border-white/5 text-[11px]">
                  <div className="flex items-center gap-2 text-green-400 mb-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    <span className="font-bold">SYSTEM ONLINE</span>
                  </div>
                  <span className="text-on-surface-variant">All pipelines normal. 12 creators active on set.</span>
                </div>
              </div>
            </aside>

            {/* Main Admin Dashboard area */}
            <div className="flex-1 p-6 md:p-12 overflow-x-hidden">
              <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                <div>
                  <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                    {adminTab === 'dashboard' && 'Performance Dashboard'}
                    {adminTab === 'bookings' && 'Slot Management'}
                    {adminTab === 'creators' && 'Team Creator Hub'}
                  </h2>
                  <p className="text-on-surface-variant text-sm mt-1">
                    {adminTab === 'dashboard' && 'Real-time oversight of capture operations and studio throughput.'}
                    {adminTab === 'bookings' && 'Manage schedules, assign creators, and review client briefs.'}
                    {adminTab === 'creators' && 'Track availability, ratings, and active project counts for the crew.'}
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full border border-white/5 text-[11px] font-mono">
                  <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse"></span>
                  <span className="text-cyber-cyan">SERVER STATUS:</span>
                  <span className="text-white font-bold">OPERATIONAL</span>
                </div>
              </header>

              {/* ADMIN DASHBOARD VIEW */}
              {adminTab === 'dashboard' && (
                <div className="space-y-10 animate-fade-in">
                  
                  {/* METRICS BENTO GRID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Metric 1 */}
                    <div className="glass-card p-6 rounded-xl relative overflow-hidden group hover:border-electric-blue/30 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30"></div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-mono text-xs text-on-surface-variant font-bold">TOTAL BOOKINGS</span>
                        <Calendar className="w-4 h-4 text-electric-blue" />
                      </div>
                      <div className="font-display text-4xl font-bold text-white mb-2">
                        {bookings.length + 1280}
                      </div>
                      <div className="flex items-center gap-1.5 text-cyber-cyan text-xs font-mono">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+12% vs last month</span>
                      </div>
                    </div>

                    {/* Metric 2 */}
                    <div className="glass-card p-6 rounded-xl relative overflow-hidden group hover:border-electric-blue/30 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30"></div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-mono text-xs text-on-surface-variant font-bold">EST. REVENUE</span>
                        <TrendingUp className="w-4 h-4 text-electric-blue" />
                      </div>
                      <div className="font-display text-4xl font-bold text-white mb-2">
                        ${((bookings.reduce((sum, b) => sum + b.amount, 0) + 84200) / 1000).toFixed(1)}k
                      </div>
                      <div className="flex items-center gap-1.5 text-cyber-cyan text-xs font-mono">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+8.4% growth</span>
                      </div>
                    </div>

                    {/* Metric 3 */}
                    <div className="glass-card p-6 rounded-xl relative overflow-hidden group hover:border-electric-blue/30 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30"></div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-mono text-xs text-on-surface-variant font-bold">ACTIVE CREATORS</span>
                        <Users className="w-4 h-4 text-electric-blue" />
                      </div>
                      <div className="font-display text-4xl font-bold text-white mb-2">
                        {creators.length}
                      </div>
                      <div className="text-on-surface-variant text-xs font-mono">
                        <span>9 currently on set today</span>
                      </div>
                    </div>

                    {/* Metric 4 */}
                    <div className="glass-card p-6 rounded-xl relative overflow-hidden group hover:border-electric-blue/30 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30"></div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-mono text-xs text-on-surface-variant font-bold">POST-PRO RATE</span>
                        <CheckCircle className="w-4 h-4 text-electric-blue" />
                      </div>
                      <div className="font-display text-4xl font-bold text-white mb-2">
                        98%
                      </div>
                      <div className="flex items-center gap-1.5 text-cyber-cyan text-xs font-mono">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Target fully achieved</span>
                      </div>
                    </div>
                  </div>

                  {/* MIDDLE GRID: RECENT BOOKINGS & REVENUE MIX CHART */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Recent Bookings List */}
                    <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden flex flex-col justify-between">
                      <div className="p-6 border-b border-white/5 flex justify-between items-center">
                        <h3 className="font-display text-lg font-bold text-white">Recent Client Bookings</h3>
                        <button 
                          onClick={() => setAdminTab('bookings')}
                          className="font-mono text-xs uppercase tracking-wider text-electric-blue hover:underline cursor-pointer"
                        >
                          Manage All Slots
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-sans text-sm border-collapse">
                          <thead>
                            <tr className="bg-white/5 font-mono text-[10px] text-on-surface-variant tracking-wider uppercase border-b border-white/5">
                              <th className="px-6 py-4">ORDER ID</th>
                              <th className="px-6 py-4">CLIENT</th>
                              <th className="px-6 py-4">SERVICE</th>
                              <th className="px-6 py-4 text-center">STATUS</th>
                              <th className="px-6 py-4 text-right">AMOUNT</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {bookings.slice(0, 4).map((b) => (
                              <tr key={b.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4 font-mono text-xs text-white">{b.id}</td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 shrink-0">
                                      <img 
                                        src={b.clientAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                                        alt={b.clientName}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <span className="font-medium text-white text-xs">{b.clientName}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-on-surface-variant">{b.serviceName}</td>
                                <td className="px-6 py-4 text-center">
                                  {b.status === 'pending' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-yellow-400/10 text-yellow-400 border border-yellow-400/20">
                                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
                                      Pending
                                    </span>
                                  )}
                                  {b.status === 'assigned' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-electric-blue/10 text-electric-blue border border-electric-blue/20">
                                      <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse"></span>
                                      Assigned
                                    </span>
                                  )}
                                  {b.status === 'completed' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20">
                                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan"></span>
                                      Completed
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4 text-right font-mono text-xs font-bold text-white">
                                  ${b.amount}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Service Mix Chart Box */}
                    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-lg font-bold text-white mb-1">Service Mix</h3>
                        <p className="text-on-surface-variant text-xs font-mono">Revenue distribution by category</p>
                      </div>

                      <div className="flex-1 flex flex-col justify-center items-center gap-6 py-6">
                        {/* Custom SVG ring chart representing proportions */}
                        <div className="relative w-40 h-40">
                          <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                            {/* Blue (Capture/Portraits - 65%) */}
                            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0057FF" strokeWidth="3" strokeDasharray="65 100" />
                            {/* Cyan (Correct/Reels - 25% starting offset at 65) */}
                            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#00D1FF" strokeWidth="3" strokeDasharray="25 100" strokeDashoffset="-65" />
                            {/* White (Create/Events - 10% starting offset at 90) */}
                            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e5e2e1" strokeWidth="3" strokeDasharray="10 100" strokeDashoffset="-90" />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="font-display text-2xl font-bold text-white">65%</span>
                            <span className="font-mono text-[9px] text-on-surface-variant tracking-wider">CAPTURE</span>
                          </div>
                        </div>

                        <div className="w-full space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 bg-electric-blue rounded-sm"></span>
                              <span className="font-mono text-on-surface-variant">PORTRAITS (Capture)</span>
                            </div>
                            <span className="font-mono text-white">$54.7k</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 bg-cyber-cyan rounded-sm"></span>
                              <span className="font-mono text-on-surface-variant">DYNAMIC REELS (Correct)</span>
                            </div>
                            <span className="font-mono text-white">$21.0k</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 bg-white rounded-sm"></span>
                              <span className="font-mono text-on-surface-variant">EVENT COVERAGE (Create)</span>
                            </div>
                            <span className="font-mono text-white">$8.5k</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full border border-white/10 hover:bg-white/5 py-2.5 rounded-lg font-mono text-[10px] text-white tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2">
                        <Download className="w-3.5 h-3.5" />
                        EXPORT FINANCIAL REPORT
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* ADMIN BOOKINGS VIEW (Slot Management) */}
              {adminTab === 'bookings' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Control bar */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pb-4 border-b border-white/5">
                    <div className="relative w-full sm:w-80">
                      <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        placeholder="Search slots or clients..."
                        value={adminSearchQuery}
                        onChange={(e) => setAdminSearchQuery(e.target.value)}
                        className="w-full bg-deep-void border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white"
                      />
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-on-surface-variant uppercase">
                        Active Bookings:
                      </span>
                      <span className="font-mono text-xs text-white bg-electric-blue/20 text-electric-blue border border-electric-blue/30 px-2 py-0.5 rounded font-bold">
                        {bookings.length}
                      </span>
                    </div>
                  </div>

                  {/* List of Slots */}
                  <div className="space-y-4">
                    {bookings
                      .filter(b => 
                        b.clientName.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
                        b.serviceName.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
                        b.id.toLowerCase().includes(adminSearchQuery.toLowerCase())
                      )
                      .map((b) => (
                        <div 
                          key={b.id} 
                          className="glass-card rounded-xl p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative group hover:border-electric-blue/30 transition-all duration-300"
                        >
                          {/* Corner markers */}
                          <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20 group-hover:border-electric-blue"></div>
                          <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20 group-hover:border-electric-blue"></div>
                          <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/20 group-hover:border-electric-blue"></div>
                          <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20 group-hover:border-electric-blue"></div>

                          {/* Left: Thumbnail & service details */}
                          <div className="flex items-start sm:items-center gap-4 flex-1">
                            <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10 relative">
                              <img src={b.img} alt={b.serviceName} className="w-full h-full object-cover" />
                              <div className="absolute bottom-0.5 right-0.5 text-[8px] bg-black/80 px-1 text-on-surface-variant font-mono">
                                {b.iso || 'ISO 400'}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                {b.status === 'pending' ? (
                                  <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-400 text-[10px] font-mono rounded border border-yellow-500/20">
                                    PENDING CREATOR
                                  </span>
                                ) : b.status === 'assigned' ? (
                                  <span className="px-2 py-0.5 bg-electric-blue/10 text-electric-blue text-[10px] font-mono rounded border border-electric-blue/20">
                                    ASSIGNED
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-mono rounded border border-green-500/20">
                                    COMPLETED
                                  </span>
                                )}
                                <span className="font-mono text-xs text-on-surface-variant">Slot {b.id}</span>
                              </div>
                              
                              <h4 className="font-display text-lg font-bold text-white leading-tight">
                                {b.serviceName} for {b.clientName}
                              </h4>

                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant font-light">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {b.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {b.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />
                                  {b.location}
                                </span>
                              </div>

                              {/* Cost Customization for Admin */}
                              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/5">
                                <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">
                                  CUSTOMIZED COST ($):
                                </span>
                                <input 
                                  type="number" 
                                  value={b.amount}
                                  onChange={(e) => {
                                    const val = parseFloat(e.target.value) || 0;
                                    setBookings(bookings.map(item => item.id === b.id ? { ...item, amount: val } : item));
                                  }}
                                  className="bg-deep-void border border-white/10 rounded px-2.5 py-1 text-xs text-cyber-cyan font-bold w-24 font-mono focus:border-cyber-cyan focus:outline-none"
                                  min="0"
                                />
                                <span className="text-[10px] text-white/40 font-mono italic">(Updates client invoices &amp; financial reports)</span>
                              </div>
                            </div>
                          </div>

                          {/* Creator Assignment Box */}
                          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 border-t lg:border-t-0 border-white/5 pt-4 lg:pt-0">
                            {assigningBookingId === b.id ? (
                              <div className="flex items-center gap-2 w-full sm:w-auto">
                                <select 
                                  value={selectedCreatorForAssign}
                                  onChange={(e) => setSelectedCreatorForAssign(e.target.value)}
                                  className="bg-deep-void border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white"
                                >
                                  <option value="">Choose creator...</option>
                                  {creators.map(c => (
                                    <option key={c.id} value={c.id}>
                                      {c.name} ({c.status || 'Available'})
                                    </option>
                                  ))}
                                </select>
                                <button 
                                  onClick={() => handleAssignCreator(b.id)}
                                  className="bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-[10px] px-3 py-1.5 rounded font-bold uppercase tracking-wider cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button 
                                  onClick={() => setAssigningBookingId(null)}
                                  className="text-xs text-on-surface-variant hover:text-white px-2 py-1"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-3 w-full sm:w-auto justify-between lg:justify-start">
                                {b.assignedCreatorId ? (
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full overflow-hidden border border-electric-blue/30 shrink-0">
                                      <img src={b.assignedCreatorAvatar} alt={b.assignedCreatorName} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-semibold text-white leading-tight">
                                        {b.assignedCreatorName}
                                      </p>
                                      <p className="text-[10px] text-green-400">
                                        Assigned Creator
                                      </p>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-xs text-yellow-400 font-mono flex items-center gap-1.5">
                                    <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                                    <span>Unassigned</span>
                                  </div>
                                )}

                                <button 
                                  onClick={() => {
                                    setAssigningBookingId(b.id);
                                    setSelectedCreatorForAssign(b.assignedCreatorId || '');
                                  }}
                                  className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded text-xs text-white font-mono uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  {b.assignedCreatorId ? 'Re-Assign' : 'Assign Team'}
                                </button>
                              </div>
                            )}

                            {/* View Brief Toggle */}
                            <button 
                              onClick={() => setSelectedBookingForBrief(b)}
                              className="text-on-surface-variant hover:text-white font-mono text-[10px] uppercase tracking-wider border-l border-white/10 pl-4 py-2 cursor-pointer"
                            >
                              View Brief
                            </button>

                            {/* Done check for assigned */}
                            {b.status !== 'pending' && (
                              <button 
                                onClick={() => toggleBookingCompleted(b.id)}
                                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${b.status === 'completed' ? 'bg-cyber-cyan/10 border-cyber-cyan text-cyber-cyan' : 'border-white/10 text-on-surface-variant hover:border-white'}`}
                                title={b.status === 'completed' ? "Mark Active" : "Mark Completed"}
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>

                </div>
              )}

              {/* ADMIN CREATORS HUB */}
              {adminTab === 'creators' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                  {creators.map((c) => (
                    <div key={c.id} className="glass-card rounded-2xl overflow-hidden p-6 flex flex-col justify-between group hover:border-electric-blue/30 transition-all duration-300">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/20 group-hover:border-cyber-cyan transition-colors">
                          <img src={c.avatar} alt={c.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-display text-lg font-bold text-white leading-tight">
                            {c.name}
                          </h4>
                          <p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">
                            {c.specialty}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 py-4 border-t border-b border-white/5 text-xs text-on-surface-variant mb-6">
                        <div className="flex justify-between">
                          <span>Status:</span>
                          <span className={`font-mono font-bold ${c.status === 'Available' ? 'text-green-400' : c.status === 'O.O.O' ? 'text-red-400' : 'text-yellow-400 animate-pulse'}`}>
                            {c.status || 'Active'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Rating:</span>
                          <span className="font-mono text-cyber-cyan font-bold flex items-center gap-1">
                            {c.rating} ★
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Shoots Done:</span>
                          <span className="font-mono text-white font-bold">{c.totalShoots}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleAutoLogin('creator', c.email)}
                        className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-mono font-bold uppercase tracking-widest text-white transition-colors cursor-pointer"
                      >
                        SIMULATE LOGIN FOR {c.name.split(' ')[0].toUpperCase()}
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        </WatermarkBackground>
      )}


        {/* 3. CREATOR PORTAL EXPERIENCE */}
        {currentRole === 'creator' && currentUser && (
          <WatermarkBackground>
            <div className="relative z-10 flex min-h-[90vh]">
            
            {/* Sidebar nav */}
            <aside className="w-64 bg-surface-container-lowest border-r border-white/5 flex flex-col justify-between py-6 shrink-0 hidden md:flex">
              <div className="px-6">
                <span className="font-mono text-[10px] text-electric-blue tracking-[0.25em] uppercase block mb-1 font-bold animate-pulse">
                  CREATOR HUB
                </span>
                <span className="font-display text-lg text-white font-bold block leading-none">
                  Hello, {currentUser.name.split(' ')[0]}.
                </span>
                
                <div className="mt-8 space-y-1">
                  <button 
                    onClick={() => setCreatorTab('schedule')}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${creatorTab === 'schedule' ? 'bg-electric-blue text-white font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                  >
                    <Calendar className="w-4 h-4" />
                    My Schedule
                  </button>
                  <button 
                    onClick={() => setCreatorTab('analytics')}
                    className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${creatorTab === 'analytics' ? 'bg-electric-blue text-white font-bold' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'}`}
                  >
                    <TrendingUp className="w-4 h-4" />
                    Stats &amp; Logs
                  </button>
                </div>
              </div>

              <div className="px-6 pt-6 border-t border-white/5 space-y-2">
                <div className="bg-surface-container p-3 rounded-lg border border-white/5 text-[11px] text-on-surface-variant">
                  <p className="font-mono text-[9px] text-cyber-cyan uppercase font-bold tracking-wider mb-1">
                    NEXT ALERT
                  </p>
                  <span>New cinematic asset brief is assigned for 2:30 PM today.</span>
                </div>
              </div>
            </aside>

            {/* Main view area */}
            <div className="flex-1 p-6 md:p-12 overflow-x-hidden">
              <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
                <div>
                  <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                    {creatorTab === 'schedule' && 'My Studio Operations'}
                    {creatorTab === 'analytics' && 'Operational Analytics'}
                  </h2>
                  <p className="text-on-surface-variant text-sm mt-1">
                    {creatorTab === 'schedule' && `Assigned production slots, technical parameters, and location maps for ${currentUser.name}.`}
                    {creatorTab === 'analytics' && 'Comprehensive overview of individual ratings, shoot times, and raw volumes.'}
                  </p>
                </div>

                {/* Creator Mini Stats */}
                <div className="flex gap-4">
                  <div className="glass-card px-4 py-2 rounded-xl text-center">
                    <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block">
                      TOTAL SHOOTS
                    </span>
                    <span className="font-display font-bold text-lg text-cyber-cyan">
                      {currentUser.totalShoots || 142}
                    </span>
                  </div>
                  <div className="glass-card px-4 py-2 rounded-xl text-center">
                    <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block">
                      RATING
                    </span>
                    <span className="font-display font-bold text-lg text-cyber-cyan">
                      {currentUser.rating || 4.9} ★
                    </span>
                  </div>
                </div>
              </header>

              {/* CREATOR SCHEDULES VIEW */}
              {creatorTab === 'schedule' && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Warning banner */}
                  <div className="glass-card p-4 rounded-xl border-l-4 border-electric-blue flex items-start gap-3">
                    <Info className="w-5 h-5 text-electric-blue shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                        New Brief Received
                      </h4>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                        A custom brief and metadata setup has been automatically synchronized to your 2:30 PM slot. Review client requirements below before the shoot starts.
                      </p>
                    </div>
                  </div>

                  {/* Creator's Assigned Bookings */}
                  <div className="space-y-4">
                    {bookings
                      .filter(b => b.assignedCreatorId === currentUser.id)
                      .map((b) => (
                        <div 
                          key={b.id} 
                          className="glass-card p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative group hover:border-electric-blue/30 transition-all duration-300"
                        >
                          {/* Corner markers */}
                          <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20"></div>
                          <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20"></div>
                          <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/20"></div>
                          <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20"></div>

                          <div className="flex items-center gap-6 flex-1">
                            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10 relative">
                              <img src={b.img} alt={b.serviceName} className="w-full h-full object-cover" />
                              <div className="absolute bottom-0.5 right-0.5 text-[8px] bg-black/80 px-1 text-on-surface-variant font-mono">
                                {b.iso || '4K RAW'}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 text-[9px] font-mono rounded ${b.status === 'completed' ? 'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20' : 'bg-electric-blue/10 text-electric-blue border border-electric-blue/20 animate-pulse'}`}>
                                  {b.status.toUpperCase()}
                                </span>
                                <span className="font-mono text-xs text-on-surface-variant">
                                  #{b.id}
                                </span>
                              </div>
                              
                              <h3 className="font-display text-lg font-bold text-white leading-tight">
                                {b.serviceName} • {b.clientName}
                              </h3>

                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {b.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />
                                  {b.location}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => setSelectedBookingForBrief(b)}
                              className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-widest text-white transition-colors cursor-pointer"
                            >
                              VIEW BRIEF
                            </button>
                            <button 
                              onClick={() => toggleBookingCompleted(b.id)}
                              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer ${b.status === 'completed' ? 'bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan' : 'bg-electric-blue text-white hover:bg-electric-blue/90'}`}
                            >
                              {b.status === 'completed' ? 'COMPLETED ✓' : 'MARK COMPLETE'}
                            </button>
                          </div>
                        </div>
                      ))}

                    {bookings.filter(b => b.assignedCreatorId === currentUser.id).length === 0 && (
                      <div className="glass-card p-12 rounded-2xl text-center space-y-3">
                        <Calendar className="w-12 h-12 text-on-surface-variant mx-auto opacity-30" />
                        <h4 className="text-white font-bold font-display text-lg">No Productions Today</h4>
                        <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                          Your schedule is currently clear. Contact Marcus or the Admin Console team to request assignment of active booking slots.
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* CREATOR STATS VIEW */}
              {creatorTab === 'analytics' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                  <div className="glass-card p-6 rounded-2xl">
                    <h3 className="font-display text-lg font-bold text-white mb-4">Operations Record</h3>
                    <div className="space-y-4 text-sm text-on-surface-variant font-light">
                      <p>
                        <strong>Creative Rating:</strong> Highly consistent performance at {currentUser.rating || 4.9} stars based on verified post-production reviews.
                      </p>
                      <p>
                        <strong>Operational Specialty:</strong> Recognized for excellence in custom visual rendering and high-contrast styling.
                      </p>
                      <p>
                        <strong>System Integration:</strong> Automated credentialing, secure client brief access, and active team directory support.
                      </p>
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-2xl">
                    <h3 className="font-display text-lg font-bold text-white mb-4">Live Camera Parameters</h3>
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>Digital Master Resolution:</span>
                        <span className="text-white font-bold">8K RAW (60FPS)</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>Optimal Color Profile:</span>
                        <span className="text-white font-bold">WTC-LOG-v3</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>Optics Calibration:</span>
                        <span className="text-white font-bold">Tethered (Active)</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>Lumina Shutter Target:</span>
                        <span className="text-white font-bold">1/250s at f/2.8</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </WatermarkBackground>
      )}

      </main>

      {/* FOOTER COMPONENT */}
      <footer className="bg-surface-container-lowest border-t border-white/5 py-12">
        <div className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <IclicksLogo />
            <p className="font-mono text-[10px] text-on-surface-variant mt-2">
              © 2026 wetheiCLICKS INC. Precision in every pixel. CAPTURE • CORRECT • CREATE.
            </p>
          </div>
          <div className="flex gap-8 font-mono text-xs">
            <a 
              onClick={() => setCurrentRole('client')}
              className="text-on-surface-variant hover:text-cyber-cyan transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <a 
              onClick={() => setCurrentRole('client')}
              className="text-on-surface-variant hover:text-cyber-cyan transition-colors cursor-pointer"
            >
              Terms of Service
            </a>
            <a 
              onClick={() => {
                setCurrentRole('client');
                setShowBookingModal(true);
              }}
              className="text-on-surface-variant hover:text-cyber-cyan transition-colors cursor-pointer"
            >
              Book Studio Session
            </a>
          </div>
        </div>
      </footer>


      {/* INTERACTIVE 3-STEP CLIENT BOOKING MODAL (Configure Your Vision) */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="relative bg-background border border-white/10 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl my-8">
            
            {/* Close button */}
            <button 
              onClick={resetBookingForm}
              className="absolute top-4 right-4 z-20 p-2 hover:bg-white/5 text-on-surface-variant hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Success View */}
            {bookingSuccess ? (
              <div className="p-10 md:p-16 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center mx-auto mb-4 text-cyber-cyan">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white">Configure Vision Succeeded</h3>
                <p className="text-on-surface-variant text-sm max-w-md mx-auto leading-relaxed">
                  Your customized studio capture slot has been logged! Your details have been transmitted safely. Switch to the <strong>Marcus Thorne (Admin)</strong> login to view and assign a creator to this slot.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <button 
                    onClick={() => {
                      resetBookingForm();
                      setClientTab('portal');
                      setClientPortalSection('bookings');
                    }}
                    className="bg-electric-blue hover:bg-electric-blue/90 text-white px-6 py-2.5 rounded-lg text-xs font-mono font-bold tracking-widest uppercase cursor-pointer"
                  >
                    View in Client Portal
                  </button>
                  <button 
                    onClick={() => {
                      resetBookingForm();
                      handleAutoLogin('admin');
                      setAdminTab('bookings');
                    }}
                    className="bg-cyber-cyan text-black px-6 py-2.5 rounded-lg text-xs font-mono font-bold tracking-widest uppercase cursor-pointer"
                  >
                    View in Admin Console
                  </button>
                  <button 
                    onClick={resetBookingForm}
                    className="border border-white/10 hover:bg-white/5 text-white px-6 py-2.5 rounded-lg text-xs font-mono font-bold tracking-widest uppercase cursor-pointer"
                  >
                    Back to Landing
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Left Section: Steps & Options Form */}
                <div className="lg:col-span-8 p-6 md:p-10 space-y-8 max-h-[85vh] overflow-y-auto custom-scrollbar">
                  
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/5">
                    <div>
                      <span className="font-mono text-xs uppercase text-electric-blue font-bold">
                        Step {bookingStep} of 3
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-1 leading-tight">
                        {bookingStep === 1 && 'Choose Service'}
                        {bookingStep === 2 && 'Select Schedule'}
                        {bookingStep === 3 && 'Enter Details'}
                      </h3>
                    </div>

                    {/* Step Visual Indicator */}
                    <div className="flex items-center gap-3 text-[10px] font-mono tracking-wider">
                      <div className={`flex items-center gap-1.5 ${bookingStep >= 1 ? 'text-electric-blue font-bold' : 'text-on-surface-variant/40'}`}>
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold ${bookingStep >= 1 ? 'border-electric-blue bg-electric-blue/10' : 'border-white/10'}`}>1</span>
                        <span>Service</span>
                      </div>
                      <div className="w-8 h-px bg-white/10"></div>
                      <div className={`flex items-center gap-1.5 ${bookingStep >= 2 ? 'text-electric-blue font-bold' : 'text-on-surface-variant/40'}`}>
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold ${bookingStep >= 2 ? 'border-electric-blue bg-electric-blue/10' : 'border-white/10'}`}>2</span>
                        <span>Schedule</span>
                      </div>
                      <div className="w-8 h-px bg-white/10"></div>
                      <div className={`flex items-center gap-1.5 ${bookingStep >= 3 ? 'text-electric-blue font-bold' : 'text-on-surface-variant/40'}`}>
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold ${bookingStep >= 3 ? 'border-electric-blue bg-electric-blue/10' : 'border-white/10'}`}>3</span>
                        <span>Confirm</span>
                      </div>
                    </div>
                  </div>

                  {/* STEP 1: CHOOSE SERVICE */}
                  {bookingStep === 1 && (
                    <div className="space-y-6 animate-fade-in">
                      <p className="text-on-surface-variant text-sm font-light leading-relaxed">
                        Select from our certified cinematic and photography options. Every service is fully optimized for custom styling.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {services.map((s) => {
                          const isSel = selectedService?.id === s.id;
                          return (
                            <button 
                              key={s.id}
                              onClick={() => setSelectedService(s)}
                              className={`group relative p-6 rounded-xl text-left border-2 transition-all duration-300 flex flex-col justify-between min-h-[220px] cursor-pointer ${isSel ? 'border-electric-blue bg-electric-blue/5' : 'border-white/10 hover:border-white/30 bg-white/2'}`}
                            >
                              <div className="space-y-3">
                                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan group-hover:scale-110 transition-transform">
                                  {s.icon === 'movie' && <Video className="w-5 h-5" />}
                                  {s.icon === 'camera' && <Camera className="w-5 h-5" />}
                                  {s.icon === 'event_available' && <Calendar className="w-5 h-5" />}
                                </div>
                                <h4 className="font-display text-base font-bold text-white group-hover:text-electric-blue transition-colors">
                                  {s.name}
                                </h4>
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                  {s.description}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-white/5 w-full flex items-center justify-between text-xs font-mono">
                                <span className="text-on-surface-variant uppercase">{s.duration}</span>
                                <span className="text-white font-bold">From ${s.price}</span>
                              </div>

                              {/* Corner markers */}
                              <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-white/10 group-hover:border-electric-blue"></div>
                              <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-white/10 group-hover:border-electric-blue"></div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-end pt-4">
                        <button 
                          onClick={() => {
                            if (!selectedService) {
                              alert('Please select a service option to proceed.');
                              return;
                            }
                            setBookingStep(2);
                          }}
                          className={`px-8 py-3 rounded-xl font-mono text-xs uppercase tracking-widest font-bold text-white transition-all cursor-pointer ${selectedService ? 'bg-electric-blue hover:bg-electric-blue/90' : 'bg-white/5 text-on-surface-variant/40 cursor-not-allowed'}`}
                        >
                          Select Schedule →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: SELECT SCHEDULE */}
                  {bookingStep === 2 && (
                    <div className="space-y-6 animate-fade-in">
                      <p className="text-on-surface-variant text-sm font-light leading-relaxed">
                        Pick from the available technical production dates. Setup times are integrated.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Interactive Calendar Grid */}
                        <div className="glass-card p-6 rounded-xl">
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-mono text-xs text-white uppercase font-bold">
                              October 2026
                            </span>
                            <div className="flex gap-1 text-on-surface-variant">
                              <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-white" />
                              <ChevronRight className="w-4 h-4 cursor-pointer hover:text-white" />
                            </div>
                          </div>

                          <div className="grid grid-cols-7 text-center text-[10px] text-on-surface-variant/60 font-mono font-bold mb-3">
                            <div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div className="text-electric-blue">S</div><div className="text-electric-blue">S</div>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
                            {/* Visual Grid block */}
                            <div className="p-2 opacity-10">28</div>
                            <div className="p-2 opacity-10">29</div>
                            <div className="p-2 opacity-10">30</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">1</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">2</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">3</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">4</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">5</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">6</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">7</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">8</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">9</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">10</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">11</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">12</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">13</div>
                            {/* Selected Oct 14 */}
                            <div 
                              onClick={() => setSelectedDate('Oct 14, 2026')}
                              className={`p-2 rounded cursor-pointer font-bold transition-all ${selectedDate === 'Oct 14, 2026' ? 'bg-electric-blue text-white shadow-lg shadow-electric-blue/40' : 'hover:bg-electric-blue/20 text-white border border-electric-blue/30'}`}
                            >
                              14
                            </div>
                            {/* Selected Oct 15 */}
                            <div 
                              onClick={() => setSelectedDate('Oct 15, 2026')}
                              className={`p-2 rounded cursor-pointer font-bold transition-all ${selectedDate === 'Oct 15, 2026' ? 'bg-electric-blue text-white shadow-lg shadow-electric-blue/40' : 'hover:bg-electric-blue/20 text-white border border-electric-blue/30'}`}
                            >
                              15
                            </div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">16</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">17</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">18</div>
                            <div className="p-2 hover:bg-electric-blue/20 rounded cursor-pointer">19</div>
                          </div>
                        </div>

                        {/* Slots Selector */}
                        <div className="space-y-4">
                          <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest block font-bold">
                            AVAILABLE TIME SLOTS ({selectedDate.toUpperCase()})
                          </span>

                          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                            {[
                              '09:00 AM',
                              '11:30 AM',
                              '02:00 PM',
                              '02:30 PM',
                              '04:30 PM'
                            ].map((slotTime) => {
                              const isSlotSel = selectedTime === slotTime;
                              return (
                                <button 
                                  key={slotTime}
                                  onClick={() => setSelectedTime(slotTime)}
                                  className={`py-3.5 border rounded-lg font-bold transition-all duration-200 cursor-pointer ${isSlotSel ? 'bg-electric-blue border-electric-blue text-white shadow-lg shadow-electric-blue/30' : 'bg-transparent border-white/10 text-on-surface-variant hover:border-white/30 hover:text-white'}`}
                                >
                                  {slotTime}
                                </button>
                              );
                            })}
                          </div>

                          <div className="p-4 bg-surface-container-low rounded-lg border border-white/5 flex items-start gap-3">
                            <Info className="w-4.5 h-4.5 text-cyber-cyan shrink-0 mt-0.5" />
                            <p className="text-[11px] text-on-surface-variant leading-relaxed">
                              Selected times include a 15-minute raw equipment and setup diagnostic check before active recording.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between pt-4 border-t border-white/5">
                        <button 
                          onClick={() => setBookingStep(1)}
                          className="px-6 py-3 border border-white/10 hover:bg-white/5 text-white rounded-xl font-mono text-xs uppercase tracking-widest cursor-pointer"
                        >
                          ← Services
                        </button>
                        <button 
                          onClick={() => setBookingStep(3)}
                          className="bg-electric-blue hover:bg-electric-blue/90 text-white px-8 py-3 rounded-xl font-mono text-xs uppercase tracking-widest font-bold cursor-pointer"
                        >
                          Confirm Details →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: CLIENT CONTACT & CONFIRMATION DETAILS */}
                  {bookingStep === 3 && (
                    <form onSubmit={handleConfirmBooking} className="space-y-6 animate-fade-in">
                      <p className="text-on-surface-variant text-sm font-light leading-relaxed">
                        Enter your production name, contact, and any specialized visual styling guidelines.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                            YOUR FULL NAME *
                          </label>
                          <input 
                            type="text" 
                            required
                            placeholder="Julian Vance"
                            value={clientNameInput}
                            onChange={(e) => setClientNameInput(e.target.value)}
                            className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                            EMAIL ADDRESS *
                          </label>
                          <input 
                            type="email" 
                            required
                            placeholder="julian@vanguard.com"
                            value={clientEmailInput}
                            onChange={(e) => setClientEmailInput(e.target.value)}
                            className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                            STUDIO / LOCATION PREFERENCE
                          </label>
                          <select 
                            value={clientLocationInput}
                            onChange={(e) => setClientLocationInput(e.target.value)}
                            className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-electric-blue text-white cursor-pointer"
                          >
                            <option value="Studio B">Studio B, Downtown HQ</option>
                            <option value="Penthouse HQ">Penthouse Suite (High-Key)</option>
                            <option value="On-Location Shoot">On-Location (Custom Request)</option>
                            <option value="The Vault Studio">The Vault Studio (Atmospheric)</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                            OPTICS FILTER PRESET (AUTOMATED DIAGNOSTIC)
                          </label>
                          <div className="bg-surface-container-low px-4 py-2.5 rounded-lg border border-white/5 text-xs text-cyber-cyan font-mono flex items-center justify-between select-none">
                            <span>LUMINA LOG v3 ACTIVE</span>
                            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse"></span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block font-bold">
                          CREATIVE BRIEF &amp; STYLING NOTES
                        </label>
                        <textarea 
                          rows={3}
                          placeholder="Introduce your visual direction. (e.g. moody atmosphere, high contrast black & white, metallic reflections...)"
                          value={clientBriefInput}
                          onChange={(e) => setClientBriefInput(e.target.value)}
                          className="w-full bg-deep-void border border-white/10 rounded-lg p-4 text-sm focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white resize-none"
                        />
                      </div>

                      <div className="flex justify-between pt-4 border-t border-white/5">
                        <button 
                          type="button"
                          onClick={() => setBookingStep(2)}
                          className="px-6 py-3 border border-white/10 hover:bg-white/5 text-white rounded-xl font-mono text-xs uppercase tracking-widest cursor-pointer"
                        >
                          ← Schedule
                        </button>
                        <button 
                          type="submit"
                          className="bg-gradient-to-r from-electric-blue to-cyber-cyan text-white px-10 py-3.5 rounded-xl font-mono text-xs uppercase font-bold tracking-widest glow-effect cursor-pointer"
                        >
                          Confirm &amp; Finalize Booking ✓
                        </button>
                      </div>
                    </form>
                  )}

                </div>

                {/* Right Section: Sticky Visual checkout overview */}
                <div className="lg:col-span-4 bg-surface-container-low border-l border-white/10 p-6 md:p-8 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="aspect-video relative rounded-xl overflow-hidden border border-white/10">
                      <img 
                        src={
                          selectedService?.id === 'reels' 
                            ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0OMd3kmv-cmZjdPnDkyqxo43H6HAhbQVLFkxcdsjCbi8fXanS58iJb2gEtGsk8KsIYQd4oa-QX_ee_yq6ZAPFcTDxpDav4D9aZdyFKZyylYqoqWPQFgZYkfZdrHG7aLyeZ-9hv2ejXKsa1byS3OP_rAeu7BYPEOGJGPdidETvuXVuedWPWGQmB1FguWLfBEjWw2_iCFYnEtZmv6sGG_tFQptlozZFLxx15Zu3sYJHMlmd2DvKPd9P'
                            : selectedService?.id === 'portraits'
                            ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbrO6y5ozCcz-pGDq1IG9XLK6OCIHrJpzZqSGsTNUQCWjU4jbBZAy7szQ_lAsgG6xYW7m3dp-IKLnZTkC9zOAvSw1AyHw6yXwmnlmej0PblR8Cvcr2gfJgGr2nWdEMcz9NGSoz1iqsV-fMyLAHQZeWmyaj5wEM-XfyrMtO6Euhf9KnBWSckhKRqZs5JF0RaIoY9_l3oyzJ57FwQljFI6WDyhVhGVRs5MxCK0tCuniUNlxIGQcfFKKg'
                            : 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGo92g1D5-G4MNDvhfEDgIbmk1G6j62-q7eosYrpje1-5ecDwg_bVTY9b1rcnw_Ni_-Kp07ocDRIMHSo6EYqDu3TQd6cSLD2AjU_9GX2STZyrJlwubtr8ZNUPwvaP0AJvtOluC4b-uRimFOb_MG3i4Csfr7a0uSlU655VDTH0slQWIoeD06jnTYMSyjOuXSfeSnZnC2JY5wt3TYN3dEdFB1UwRrRJoU1uB7DYszrlGOTTgPoociR45'
                        } 
                        alt="Checkout lens"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
                      <div className="absolute bottom-3 left-4">
                        <span className="font-mono text-[9px] text-cyber-cyan uppercase tracking-widest font-bold block mb-0.5">
                          LIVE STREAM
                        </span>
                        <h4 className="font-display text-sm font-bold text-white">Visual Checkout Summary</h4>
                      </div>
                    </div>

                    <div className="space-y-4 text-xs font-light">
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant font-mono">SERVICE OPTION</span>
                        <span className="text-white font-bold">
                          {selectedService ? selectedService.name : 'Not Selected'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant font-mono">TARGET DATE</span>
                        <span className="text-white font-bold">{selectedDate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant font-mono">PRODUCTION TIME</span>
                        <span className="text-white font-bold">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant font-mono">LOCATION</span>
                        <span className="text-white font-bold uppercase">{clientLocationInput}</span>
                      </div>
                      
                      <div className="pt-4 border-t border-white/5">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-sm text-on-surface">TOTAL ESTIMATE</span>
                          <span className="font-display text-2xl font-bold text-cyber-cyan">
                            ${selectedService ? selectedService.price.toFixed(2) : '0.00'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 text-[11px] text-on-surface-variant/70 leading-relaxed text-center font-mono">
                    🛡️ Secure client transaction protocol wetheiclicks-portal v3
                  </div>

                </div>

              </div>
            )}

          </div>
        </div>
      )}


      {/* CREATIVE BRIEF PREVIEW MODAL */}
      {selectedBookingForBrief && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-card bg-background border border-white/10 rounded-xl max-w-lg w-full p-6 space-y-6 relative">
            <button 
              onClick={() => setSelectedBookingForBrief(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white cursor-pointer"
            >
              ✕
            </button>
            
            <div className="space-y-2">
              <span className="font-mono text-xs text-cyber-cyan uppercase font-bold">
                CLIENT BRIEF • SLOT #{selectedBookingForBrief.id}
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                {selectedBookingForBrief.serviceName}
              </h3>
            </div>

            <div className="p-4 bg-surface-container rounded-lg border border-white/5 space-y-4">
              <div className="text-xs text-on-surface-variant leading-relaxed">
                <p className="font-mono text-[9px] uppercase tracking-wider mb-1 font-bold">
                  Client Styling Notes &amp; Specifications:
                </p>
                <span className="text-white italic">"{selectedBookingForBrief.brief}"</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-on-surface-variant block uppercase text-[9px]">Client Name</span>
                  <span className="text-white font-bold">{selectedBookingForBrief.clientName}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block uppercase text-[9px]">Location Preference</span>
                  <span className="text-white font-bold">{selectedBookingForBrief.location}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setSelectedBookingForBrief(null)}
                className="bg-electric-blue text-white font-mono text-xs uppercase px-4 py-2 rounded-lg cursor-pointer font-bold"
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}


      {/* SECURE AUTOMATED TEAM LOGIN / SIGN-IN OVERLAY */}
      {showLoginOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="glass-card bg-background border border-white/10 rounded-2xl max-w-md w-full p-8 relative">
            
            <button 
              onClick={() => setShowLoginOverlay(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center space-y-2 mb-8">
              <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mx-auto mb-2 text-electric-blue">
                <Sliders className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white leading-tight">wetheiclicks Hub</h3>
              <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                Secure access portal. Choose an automated team member credential or log in manually.
              </p>
            </div>

            {/* Error banner */}
            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-lg p-3 flex items-start gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            {/* AUTOMATED ONE-CLICK LOGIN ACCELERATORS */}
            <div className="space-y-4 mb-6">
              <span className="font-mono text-[9px] text-cyber-cyan uppercase tracking-widest block font-bold">
                AUTOMATED ONE-CLICK TEAM LOGIN
              </span>
              
              <div className="grid grid-cols-1 gap-2">
                <button 
                  type="button"
                  onClick={() => handleAutoLogin('admin')}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-lg text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden shrink-0">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDznVX1n7USvI6JbJJUdLAoPD416-lhnKS7NL3mc657fYPkB3nrmzO9pNOUqI2_yVWVk7c02X0N7NgGj0gLTrMAbRsBbNeEVXVaHHPOSGaTwB55KJVFREp_jLAxSG9UCIqCeYluXevpLT3c0mZH7bJZOPIGtAUPlTzh6giSlOfIy6qAlCgNH7GUCn7c1Y0XQjiGvOMgpRDzuTU-_w9no7aMFKy3Nne1RgcfPsJNcZX4h2c4D6JTuWxi" alt="Marcus" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white leading-none">Marcus Thorne</p>
                      <p className="text-[9px] text-on-surface-variant font-mono">ADMINISTRATOR</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-cyber-cyan font-mono">Instant Admin →</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleAutoLogin('creator', 'julian@wetheiclicks.com')}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-lg text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden shrink-0">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYJ1dckQaHOPBrwfsWm4Ni3XNHmd8BwpYTibs1jD2_GxFlQbimcESnEyFIoEQbZMK3k55xUP_3xQ2zgbf4m1vYZsvfLQjdaCFlxw86G2QKwBPU05LiVcsmqqKB5WAciAQQ3FyOp3SqODQWK_W3xMm4Et9XQ_jBExL0vaU08Nk_mqGUgZLR__D0KkGpwXtwpNXOwZa2YoULoZk9NLPZSm7AfIxmL_B_Nkou_IM7hWmveMLoPZCBoaFC" alt="Julian" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white leading-none">Julian V.</p>
                      <p className="text-[9px] text-on-surface-variant font-mono">CREATOR / CINEMATOGRAPHER</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-cyber-cyan font-mono">Instant Creator →</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleAutoLogin('client')}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-lg text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-surface-container-high overflow-hidden shrink-0 flex items-center justify-center text-[10px] text-white">
                      G
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white leading-none">Guest Client</p>
                      <p className="text-[9px] text-on-surface-variant font-mono">CLIENT PORTAL</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-cyber-cyan font-mono">Instant Client →</span>
                </button>
              </div>
            </div>

            {/* MANUAL LOG-IN FORM */}
            <form onSubmit={handleManualLogin} className="space-y-4 pt-4 border-t border-white/5">
              <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-widest block font-bold">
                OR LOG IN MANUALLY
              </span>

              <div className="space-y-1.5">
                <input 
                  type="email" 
                  placeholder="name@wetheiclicks.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-electric-blue focus:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-deep-void border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-electric-blue focus:ring-0"
                />
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between text-xs text-on-surface-variant font-mono">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-deep-void border-white/10 text-electric-blue focus:ring-0"
                  />
                  <span>Remember me</span>
                </label>
                <span className="hover:text-white cursor-pointer">Forgot password?</span>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-xs font-bold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
              >
                Sign In securely
              </button>
            </form>

          </div>
        </div>
      )}

      {/* HIGH-FIDELITY IVORY PRINTABLE INVOICE MODAL */}
      {invoiceToView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="relative bg-[#fcfbf9] text-[#1a1917] p-8 md:p-12 max-w-2xl w-full rounded-2xl shadow-2xl border border-white/10 my-8">
            
            {/* Close visual indicator */}
            <button 
              onClick={() => setInvoiceToView(null)}
              className="absolute top-4 right-4 p-2 bg-black/5 hover:bg-black/10 text-stone-500 hover:text-black rounded-lg transition-colors cursor-pointer text-xs font-bold font-mono"
            >
              ✕ CLOSE
            </button>

            {/* Vintage Invoice Border Header */}
            <div className="border-b-2 border-stone-800 pb-6 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-stone-500 font-bold block">
                    OFFICIAL TRANSACTION RECORD
                  </span>
                  <h3 className="font-display text-2xl font-black tracking-tighter uppercase leading-none">
                    wetheiclicks INC.
                  </h3>
                  <p className="font-mono text-[10px] text-stone-500">
                    754 Studio Lane, Suite 4B, SF, CA<br />
                    billing@wetheiclicks.com • wetheiclicks.com
                  </p>
                </div>
                
                <div className="text-left sm:text-right space-y-1 font-mono">
                  <span className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded text-[9px] font-bold">
                    PAID IN FULL
                  </span>
                  <h4 className="text-xl font-bold font-mono tracking-tight text-stone-800 mt-2">
                    #INV-WTC-{invoiceToView.id.split('-')[1]}
                  </h4>
                  <p className="text-[10px] text-stone-500">
                    Date: {invoiceToView.date}<br />
                    Method: Admin Approved Custom Terms
                  </p>
                </div>
              </div>
            </div>

            {/* Billing addresses / clients */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 font-mono text-xs">
              <div>
                <span className="text-stone-500 uppercase font-bold text-[9px] tracking-wider block mb-1">
                  BILLED TO:
                </span>
                <p className="font-bold text-stone-800 text-sm">
                  {clientProfiles[activeClientPersona]?.name || invoiceToView.clientName}
                </p>
                <p className="text-stone-500 mt-0.5 leading-relaxed">
                  {clientProfiles[activeClientPersona]?.company || 'Independent Client'}<br />
                  {clientProfiles[activeClientPersona]?.phone || '+1 (555) 012-3456'}<br />
                  {clientProfiles[activeClientPersona]?.email || 'client@wetheiclicks.com'}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-stone-500 uppercase font-bold text-[9px] tracking-wider block mb-1">
                  PRODUCTION METADATA:
                </span>
                <p className="text-stone-800 font-bold">
                  {invoiceToView.serviceName}
                </p>
                <p className="text-stone-500 mt-0.5 leading-relaxed">
                  Shoot Location: {invoiceToView.location}<br />
                  Calibrated Res: {invoiceToView.serviceId === 'reels' ? '8K RAW (60FPS)' : '61MP MASTER'}<br />
                  Assigned Team: {invoiceToView.assignedCreatorName || 'Studio Crew Lead'}
                </p>
              </div>
            </div>

            {/* Line items Table */}
            <div className="border-t border-b border-stone-300 py-4 mb-6 font-mono text-xs">
              <div className="grid grid-cols-12 gap-2 font-bold pb-2 border-b border-stone-200 text-stone-500 uppercase text-[9px] tracking-wider">
                <div className="col-span-8">PRODUCTION SERVICE / UNIT</div>
                <div className="col-span-2 text-right">QTY</div>
                <div className="col-span-2 text-right">TOTAL</div>
              </div>

              <div className="divide-y divide-stone-100 py-2">
                {/* Main Session Rate */}
                <div className="grid grid-cols-12 gap-2 py-2.5 text-stone-800">
                  <div className="col-span-8">
                    <p className="font-bold">{invoiceToView.serviceName} Session</p>
                    <p className="text-[10px] text-stone-500 mt-0.5">High-contrast optics setup, premium editing pipeline, digital delivery.</p>
                  </div>
                  <div className="col-span-2 text-right">1</div>
                  <div className="col-span-2 text-right font-bold">${invoiceToView.amount.toFixed(2)}</div>
                </div>

                {/* Processing fee */}
                <div className="grid grid-cols-12 gap-2 py-2.5 text-stone-800">
                  <div className="col-span-8">
                    <p className="font-bold">Digital Archival &amp; Metadata Processing</p>
                    <p className="text-[10px] text-stone-500 mt-0.5">Automated brief sync, cloud file storage, secure client dashboard access.</p>
                  </div>
                  <div className="col-span-2 text-right">1</div>
                  <div className="col-span-2 text-right font-bold text-emerald-700">COMPLEMENTARY</div>
                </div>

                {/* Subsidized licensing */}
                <div className="grid grid-cols-12 gap-2 py-2.5 text-stone-800">
                  <div className="col-span-8">
                    <p className="font-bold">Commercial Redistribution Master License</p>
                    <p className="text-[10px] text-stone-500 mt-0.5">Royalty-free perpetual digital master rights across all digital formats.</p>
                  </div>
                  <div className="col-span-2 text-right">1</div>
                  <div className="col-span-2 text-right font-bold text-emerald-700">COMPLEMENTARY</div>
                </div>
              </div>
            </div>

            {/* Calculations and Stamp */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-6 font-mono text-xs">
              
              {/* Security signature / Verification Hash */}
              <div className="space-y-1.5 text-stone-500 text-[9px] max-w-xs leading-relaxed">
                <span className="font-bold uppercase tracking-wider block text-stone-600">Verification Certificate</span>
                <p>
                  This document serves as an authentic transaction receipt. Digital Masters are secured by checksum key:
                  <code className="block bg-stone-100 p-1 rounded font-mono text-[8px] text-stone-700 mt-1 select-all">
                    sha256-a1c9e82b7c4d5f6a70e80a0c8d9e2f
                  </code>
                </p>
              </div>

              {/* Totals box */}
              <div className="w-full sm:w-56 space-y-2 border-stone-200 pl-0 sm:pl-4">
                <div className="flex justify-between text-stone-500">
                  <span>SUBTOTAL RATE:</span>
                  <span>${invoiceToView.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>ONLINE TRANSACTION TAX:</span>
                  <span className="text-emerald-700 font-bold">DEACTIVATED ($0.00)</span>
                </div>
                <div className="flex justify-between text-stone-800 font-bold border-t border-stone-300 pt-2 text-sm">
                  <span>CUSTOMIZED RATE:</span>
                  <span>${invoiceToView.amount.toFixed(2)}</span>
                </div>
              </div>

            </div>

            {/* Print trigger and Close footer */}
            <div className="mt-10 pt-6 border-t border-stone-200 flex flex-col sm:flex-row gap-3 justify-end font-mono">
              <button 
                onClick={() => window.print()}
                className="bg-stone-900 hover:bg-black text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
              <button 
                onClick={() => setInvoiceToView(null)}
                className="bg-transparent border border-stone-300 hover:bg-stone-100 text-stone-700 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Dismiss Receipt
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
