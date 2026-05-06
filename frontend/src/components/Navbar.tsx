"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Coffee, Heart } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Discover", href: "/discover" },
    { label: "Messages", href: "/chat" },
    { label: "Pricing", href: "#pricing" },
    { label: "Stories", href: "#stories" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(25px)",
        background: "rgba(10,10,12,0.85)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        transition: "all 0.3s ease"
      }}
    >
      <div
        style={{
          maxWidth: "1350px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "85px",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <motion.div
            style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}
            whileHover={{ scale: 1.02 }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "14px",
                background: "var(--grad-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 20px rgba(255,45,149,0.4)",
              }}
            >
              <Coffee size={24} color="white" />
            </div>
            <span
              className="font-playfair"
              style={{
                fontSize: "1.9rem",
                fontWeight: 900,
                background: "var(--grad-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.03em"
              }}
            >
              CupMate
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div
          style={{ display: "flex", gap: "3rem", alignItems: "center" }}
          className="hidden lg:flex"
        >
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{
                textDecoration: "none",
                color: "var(--text-muted)",
                fontWeight: 600,
                fontSize: "0.95rem",
                transition: "all 0.3s",
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              {l.label}
              <motion.div 
                className="hover-line"
                style={{ position: 'absolute', bottom: -5, left: 0, width: 0, height: 2, background: 'var(--pink-primary)', borderRadius: 2 }}
                whileHover={{ width: '100%' }}
              />
            </Link>
          ))}
        </div>

        {/* Action Area */}
        <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
          <Link href="/login" style={{ textDecoration: "none" }} className="hidden sm:block">
            <motion.button
              style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer' }}
              whileHover={{ color: "var(--pink-primary)" }}
            >
              Log in
            </motion.button>
          </Link>
          
          <Link href="/register" style={{ textDecoration: "none" }}>
            <motion.button
              className="btn-primary"
              style={{ padding: "0.75rem 1.8rem", fontSize: "0.95rem", fontWeight: 700 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,45,149,0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              Join CupMate
            </motion.button>
          </Link>

          {/* Hamburger */}
          <motion.button
            onClick={() => setOpen(!open)}
            style={{ 
              background: "rgba(255,255,255,0.05)", 
              border: "1px solid rgba(255,255,255,0.1)", 
              borderRadius: "12px",
              width: "48px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer", 
              color: "white" 
            }}
            className="lg:hidden"
            whileTap={{ scale: 0.9 }}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', zIndex: 999 }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "300px",
                background: "var(--bg-deep)",
                borderLeft: "1px solid rgba(255,255,255,0.1)",
                padding: "3rem 2rem",
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                zIndex: 1001,
                boxShadow: "-20px 0 50px rgba(0,0,0,0.5)"
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                 <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'white' }}><X size={32} /></button>
              </div>

              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    textDecoration: "none",
                    color: "white",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--pink-primary)' }} />
                  {l.label}
                </Link>
              ))}

              <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                 <Link href="/login" onClick={() => setOpen(false)}>
                    <button style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '12px', fontWeight: 700, marginBottom: '1rem' }}>Log In</button>
                 </Link>
                 <Link href="/register" onClick={() => setOpen(false)}>
                    <button className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Join Free</button>
                 </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
