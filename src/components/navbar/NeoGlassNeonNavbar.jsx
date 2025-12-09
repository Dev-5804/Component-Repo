/**
 * NeoGlassNeon Design Philosophy
 * ================================
 * A futuristic, minimal design system combining:
 * - Translucent glassmorphism with backdrop blur effects
 * - Neon gradient accent lines (cyan→teal or magenta→purple)
 * - Soft diffused shadows for depth
 * - Subtle animated transitions for fluid interactions
 * 
 * This navbar embodies the NeoGlassNeon aesthetic with a floating glass panel,
 * glowing neon underlines for active states, and smooth mobile menu transitions.
 */

import React, { useState, useEffect } from 'react';
// Uncomment if using React Router:
// import { useLocation } from 'react-router-dom';

/**
 * NeoGlassNeonNavbar Component
 * 
 * @param {Object} props
 * @param {Array<{name: string, href: string}>} props.links - Navigation links
 * @param {string} [props.logoText] - Text for the logo (default: "NeoGlass")
 * @param {string} [props.logoImage] - URL for logo image (overrides logoText)
 * @param {'cyan' | 'magenta'} [props.accentColor='cyan'] - Accent color theme
 * @param {boolean} [props.darkMode=true] - Enable dark mode styling
 * @param {string} [props.activeHref] - Currently active link href (for external control)
 */
const NeoGlassNeonNavbar = ({
  links = [],
  logoText = 'NeoGlass',
  logoImage = null,
  accentColor = 'cyan',
  darkMode = true,
  activeHref = null,
}) => {
  // Mobile menu state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Track active link (use activeHref prop or default to first link)
  // Replace with useLocation() if using React Router
  const [currentPath, setCurrentPath] = useState(activeHref || (links[0]?.href ?? '/'));

  // Update current path when activeHref prop changes
  useEffect(() => {
    if (activeHref) {
      setCurrentPath(activeHref);
    }
  }, [activeHref]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // ─────────────────────────────────────────────────────────────
  // Accent Color Configuration
  // Easily extendable for additional color themes
  // ─────────────────────────────────────────────────────────────
  const accentStyles = {
    cyan: {
      gradient: 'from-cyan-400 to-teal-400',
      glow: 'shadow-cyan-500/50',
      text: 'text-cyan-400',
      border: 'border-cyan-400/30',
      hoverBg: 'hover:bg-cyan-400/10',
      activeBg: 'bg-cyan-400/10',
    },
    magenta: {
      gradient: 'from-fuchsia-400 to-purple-500',
      glow: 'shadow-fuchsia-500/50',
      text: 'text-fuchsia-400',
      border: 'border-fuchsia-400/30',
      hoverBg: 'hover:bg-fuchsia-400/10',
      activeBg: 'bg-fuchsia-400/10',
    },
  };

  const accent = accentStyles[accentColor] || accentStyles.cyan;

  // ─────────────────────────────────────────────────────────────
  // Theme Classes (Dark/Light Mode Support)
  // ─────────────────────────────────────────────────────────────
  const themeClasses = darkMode
    ? {
        navBg: 'bg-gray-900/70',
        textPrimary: 'text-white',
        textSecondary: 'text-gray-300',
        mobileBg: 'bg-gray-900/90',
        overlay: 'bg-black/50',
      }
    : {
        navBg: 'bg-white/70',
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-600',
        mobileBg: 'bg-white/90',
        overlay: 'bg-gray-900/30',
      };

  // Check if a link is active
  const isActive = (href) => currentPath === href;

  // Handle link click (for demo purposes without React Router)
  const handleLinkClick = (href, e) => {
    // Remove e.preventDefault() if using actual navigation
    e.preventDefault();
    setCurrentPath(href);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════
          Main Navigation Bar
          Glassmorphic floating panel with neon accent border
      ═══════════════════════════════════════════════════════════ */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`
          fixed top-0 left-0 right-0 z-50
          ${themeClasses.navBg}
          backdrop-blur-xl
          border-b border-white/10
          shadow-lg shadow-black/10
          transition-all duration-300 ease-out
        `}
      >
        {/* Neon gradient accent line at top */}
        <div
          className={`
            absolute top-0 left-0 right-0 h-[2px]
            bg-gradient-to-r ${accent.gradient}
            opacity-80
          `}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* ─────────────────────────────────────────────────────
                Logo Section
            ───────────────────────────────────────────────────── */}
            <div className="flex-shrink-0">
              <a
                href="/"
                className={`
                  flex items-center gap-2
                  ${themeClasses.textPrimary}
                  font-bold text-xl
                  transition-all duration-200
                  hover:opacity-80
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-transparent
                  focus-visible:${accent.text}
                  rounded-md
                `}
                onClick={(e) => handleLinkClick('/', e)}
              >
                {logoImage ? (
                  <img
                    src={logoImage}
                    alt={logoText}
                    className="h-8 w-auto"
                  />
                ) : (
                  <>
                    {/* Neon glow logo icon */}
                    <span
                      className={`
                        w-8 h-8 rounded-lg
                        bg-gradient-to-br ${accent.gradient}
                        flex items-center justify-center
                        shadow-lg ${accent.glow}
                        transition-shadow duration-300
                      `}
                      aria-hidden="true"
                    >
                      <span className="text-white text-sm font-black">N</span>
                    </span>
                    <span className="hidden sm:inline">{logoText}</span>
                  </>
                )}
              </a>
            </div>

            {/* ─────────────────────────────────────────────────────
                Desktop Navigation Links
            ───────────────────────────────────────────────────── */}
            <div className="hidden md:flex md:items-center md:gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(link.href, e)}
                  className={`
                    relative px-4 py-2 rounded-lg
                    ${themeClasses.textSecondary}
                    text-sm font-medium
                    transition-all duration-200 ease-out
                    ${accent.hoverBg}
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-transparent
                    focus-visible:ring-cyan-400
                    group
                    ${isActive(link.href) ? `${themeClasses.textPrimary} ${accent.activeBg}` : ''}
                  `}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {link.name}
                  
                  {/* Neon underline indicator */}
                  <span
                    className={`
                      absolute bottom-0 left-1/2 -translate-x-1/2
                      h-[2px] rounded-full
                      bg-gradient-to-r ${accent.gradient}
                      transition-all duration-300 ease-out
                      ${isActive(link.href) 
                        ? 'w-4/5 opacity-100 shadow-md ' + accent.glow 
                        : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-60'}
                    `}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            {/* ─────────────────────────────────────────────────────
                Mobile Menu Toggle Button (Hamburger)
            ───────────────────────────────────────────────────── */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`
                md:hidden
                relative p-2 rounded-lg
                ${themeClasses.textSecondary}
                ${accent.hoverBg}
                transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-offset-2
                focus-visible:ring-offset-transparent
                focus-visible:ring-cyan-400
              `}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close main menu' : 'Open main menu'}
            >
              {/* Animated hamburger icon */}
              <div className="w-6 h-5 flex flex-col justify-center items-center">
                <span
                  className={`
                    block h-0.5 w-6 rounded-full
                    bg-gradient-to-r ${accent.gradient}
                    transition-all duration-300 ease-out
                    ${isMenuOpen ? 'rotate-45 translate-y-[2px]' : '-translate-y-1.5'}
                  `}
                />
                <span
                  className={`
                    block h-0.5 w-6 rounded-full
                    bg-gradient-to-r ${accent.gradient}
                    transition-all duration-300 ease-out
                    ${isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100'}
                  `}
                />
                <span
                  className={`
                    block h-0.5 w-6 rounded-full
                    bg-gradient-to-r ${accent.gradient}
                    transition-all duration-300 ease-out
                    ${isMenuOpen ? '-rotate-45 -translate-y-[2px]' : 'translate-y-1.5'}
                  `}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════
          Mobile Menu Overlay & Slide-in Panel
          Glassmorphic overlay with smooth slide transition
      ═══════════════════════════════════════════════════════════ */}
      
      {/* Backdrop overlay */}
      <div
        className={`
          fixed inset-0 z-40
          ${themeClasses.overlay}
          backdrop-blur-sm
          transition-opacity duration-300 ease-out
          md:hidden
          ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-in menu panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`
          fixed top-0 right-0 z-50
          h-full w-72 max-w-[80vw]
          ${themeClasses.mobileBg}
          backdrop-blur-xl
          border-l ${accent.border}
          shadow-2xl shadow-black/20
          transition-transform duration-300 ease-out
          md:hidden
          ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Neon accent line on left edge */}
        <div
          className={`
            absolute top-0 left-0 bottom-0 w-[2px]
            bg-gradient-to-b ${accent.gradient}
            opacity-60
          `}
          aria-hidden="true"
        />

        {/* Mobile menu header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <span className={`${themeClasses.textPrimary} font-semibold`}>
            Menu
          </span>
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className={`
              p-2 rounded-lg
              ${themeClasses.textSecondary}
              ${accent.hoverBg}
              transition-all duration-200
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-400
            `}
            aria-label="Close menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Mobile navigation links */}
        <nav className="p-4 space-y-2" aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(link.href, e)}
              className={`
                relative block px-4 py-3 rounded-lg
                ${themeClasses.textSecondary}
                text-base font-medium
                transition-all duration-200 ease-out
                ${accent.hoverBg}
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-inset
                focus-visible:ring-cyan-400
                ${isActive(link.href) ? `${themeClasses.textPrimary} ${accent.activeBg}` : ''}
              `}
              aria-current={isActive(link.href) ? 'page' : undefined}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <div className="flex items-center gap-3">
                {/* Active indicator dot */}
                {isActive(link.href) && (
                  <span
                    className={`
                      w-2 h-2 rounded-full
                      bg-gradient-to-r ${accent.gradient}
                      shadow-md ${accent.glow}
                    `}
                    aria-hidden="true"
                  />
                )}
                <span className={isActive(link.href) ? '' : 'ml-5'}>
                  {link.name}
                </span>
              </div>

              {/* Neon glow effect on active item */}
              {isActive(link.href) && (
                <div
                  className={`
                    absolute inset-0 rounded-lg
                    bg-gradient-to-r ${accent.gradient}
                    opacity-5
                    pointer-events-none
                  `}
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Decorative bottom gradient */}
        <div
          className={`
            absolute bottom-0 left-0 right-0 h-32
            bg-gradient-to-t from-black/20 to-transparent
            pointer-events-none
          `}
          aria-hidden="true"
        />
      </div>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
};

export default NeoGlassNeonNavbar;
