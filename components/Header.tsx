"use client";

import { SmartLink } from "@/components/ui/SmartLink";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const handleClose = () => setIsOpen(false);

  const hideNav =
    ["/login", "/signup", "/inquiry", "/forgot-password"].includes(pathname) ||
    pathname.startsWith("/admin") ||
    (pathname.startsWith("/blog/") && pathname !== "/blog");

  useEffect(() => {
    if (hideNav) return;

    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateScroll);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideNav]);

  if (hideNav) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isScrolled
          ? "bg-white shadow-sm border-b border-slate-200"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">

          {/* 🔵 Logo */}
          <SmartLink
            href="/"
            className="flex items-center gap-2"
          >
            <Image
              src="https://res.cloudinary.com/ddiooxxks/image/upload/f_auto,q_auto/logo_unnut8.png"
              alt="Vision IT Logo"
              width={40}
              height={40}
              className="object-contain rounded-lg"
              priority
            />
            <div className="flex flex-col">
              <span className="text-lg md:text-2xl font-normal text-slate-950 tracking-tight leading-none">
                Vision<span className="text-blue-600">IT</span>
              </span>
              <span className="text-[8px] md:text-[9px] font-normal text-slate-700 tracking-wider mt-1 uppercase">
                Computer Institute
              </span>
            </div>
          </SmartLink>

          {/* 💻 Desktop Menu */}
          <div className="hidden lg:flex items-center gap-5 lg:gap-8">
            <div className="flex items-center gap-5 lg:gap-8 pr-2">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/courses">Courses</NavLink>
              <NavLink href="/about">About</NavLink>
              <NavLink href="/gallery">Gallery</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/contact">Contact</NavLink>
              <NavLink href="/verify">Verify</NavLink>
              <NavLink href="/learn">Vision Learn</NavLink>
            </div>

            {/* 👤 Apply Now Button */}
            <div className="pl-4 border-l border-slate-300">
              <SmartLink
                href="/inquiry"
                className="inline-flex items-center justify-center h-10 px-6 rounded-lg text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 whitespace-nowrap"
              >
                Apply Now
              </SmartLink>
            </div>
          </div>

          {/* 📱 Mobile Right */}
          <div className="lg:hidden flex items-center gap-3">
            <SmartLink
              href="/inquiry"
              className="inline-flex items-center justify-center h-9 px-3 sm:px-4 rounded-lg text-[11px] sm:text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Apply Now
            </SmartLink>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 -mr-2 rounded-xl text-slate-950 hover:bg-slate-100 hover:text-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white border-b border-slate-200 shadow-md animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col px-4 py-4 space-y-1 bg-white">
            <MobileLink href="/" onClick={handleClose}>Home</MobileLink>
            <MobileLink href="/courses" onClick={handleClose}>Courses</MobileLink>
            <MobileLink href="/about" onClick={handleClose}>About</MobileLink>
            <MobileLink href="/gallery" onClick={handleClose}>Gallery</MobileLink>
            <MobileLink href="/blog" onClick={handleClose}>Blog</MobileLink>
            <MobileLink href="/contact" onClick={handleClose}>Contact</MobileLink>
            <MobileLink href="/verify" onClick={handleClose}>Verify</MobileLink>
            <div className="my-2 border-t border-slate-200"></div>
            <MobileLink href="/learn" onClick={handleClose}>Vision Learn</MobileLink>
          </div>
        </div>
      )}
    </nav>
  );
}

/* 🔹 Reusable Desktop Link (with Types & Hover Animation) */
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
}

function NavLink({ href, children, target, rel }: NavLinkProps) {
  return (
    <SmartLink
      href={href}
      target={target}
      rel={rel}
      className="group relative text-sm font-normal text-slate-950 hover:text-blue-700 transition-colors duration-200"
    >
      {children}
      {/* Animated Underline */}
      <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 rounded-full bg-blue-600 transition-all duration-300 ease-out group-hover:w-full" />
    </SmartLink>
  );
}

/* 🔹 Reusable Mobile Link (with Types) */
interface MobileLinkProps extends NavLinkProps {
  onClick: () => void;
}

function MobileLink({ href, children, onClick, target, rel }: MobileLinkProps) {
  return (
    <SmartLink
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className="block w-full px-4 py-3 rounded-lg text-base font-normal text-slate-950 hover:bg-slate-50 hover:text-blue-700 transition-colors"
    >
      {children}
    </SmartLink>
  );
}
