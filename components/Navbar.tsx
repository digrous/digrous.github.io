"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react"

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className="
        sticky top-0 z-50
        w-full border-b border-border
        bg-background/80 backdrop-blur-xl
      "
    >
      <nav
        aria-label="Main navigation"
        className="
          mx-auto flex h-20 max-w-7xl
          items-center justify-between
          px-6 lg:px-8
        "
      >
        {/* Logo */}
        <a
          href="/#home"
          onClick={() => setIsMenuOpen(false)}
          className="group flex items-center font-mono text-xl font-bold"
        >
          <span className="text-accent mr-1">&gt;</span>

          <span className="text-foreground">
            digrous
          </span>

          <span className="text-accent motion-safe:animate-blink">_</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="
                text-sm font-medium text-muted
                transition-colors duration-200
                hover:text-accent
              "
            >
              {link.label}
            </a>
          ))}

          <a
            href="/#contact"
            className="
              rounded-md border border-accent
              px-5 py-2 text-sm font-medium
              text-accent transition-colors duration-200
              hover:bg-accent hover:text-background
            "
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="
            rounded-md p-2 text-foreground
            transition-colors hover:text-accent
            md:hidden
          "
        >
          {isMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`
          border-t border-border
          bg-background px-6 py-6 md:hidden
          ${isMenuOpen ? "block" : "hidden"}
        `}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="
                text-sm font-medium text-muted
                transition-colors hover:text-accent
              "
            >
              {link.label}
            </a>
          ))}

          <a
            href="/#contact"
            onClick={() => setIsMenuOpen(false)}
            className="
              rounded-md border border-accent
              px-5 py-3 text-center text-sm
              font-medium text-accent
              transition-colors
              hover:bg-accent hover:text-background
            "
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}