"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Coffee, Heart, Search, Zap, Filter } from "lucide-react";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export default function RadarView() {
  const [nearbyUsers, setNearbyUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNearby = async () => {
      try {
        const res = await api.get('/discover');
        // Map backend users to radar points
        const mapped = res.data.map((u: any, i: number) => ({
           id: u.id,
           name: u.name,
           img: u.photos && u.photos.length > 0 ? u.photos[0].photo_url : "/profile-1.png",
           x: (Math.random() - 0.5) * 400, // Randomish but within radar
           y: (Math.random() - 0.5) * 400,
           delay: i * 0.3
        }));
        setNearbyUsers(mapped);
      } catch (err) {
        console.error("Radar fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNearby();
  }, []);

  return (
    <section style={{ padding: "100px 1.5rem", background: "var(--bg-deep)", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: "1250px", margin: "0 auto", textAlign: "center" }}>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: "5rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--pink-primary)", fontWeight: 800, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>
            <Zap size={16} /> Real-Time Discovery
          </div>
          <h2 className="font-playfair" style={{ fontSize: "3.5rem", fontWeight: 900, marginBottom: "1.5rem" }}>Find Coffee Lovers <span style={{ color: "var(--pink-primary)" }}>Nearby</span></h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>Our live radar scans your area for people ready to grab a cup right now.</p>
        </motion.div>

        {/* Radar Container */}
        <div style={{ position: "relative", width: "100%", height: "600px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          
          {/* Radar Background Rings */}
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 1 }}
              style={{
                position: "absolute",
                width: `${i * 150}px`,
                height: `${i * 150}px`,
                border: "1px solid var(--pink-primary)",
                borderRadius: "50%",
              }}
            />
          ))}

          {/* Scanning Line */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              background: "conic-gradient(from 0deg, var(--pink-primary) 0%, transparent 40%)",
              borderRadius: "50%",
              opacity: 0.2,
              transformOrigin: "center",
              zIndex: 1
            }}
          />

          {/* User Points */}
          <div style={{ position: "relative", zIndex: 10 }}>
            {/* Self */}
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--grad-primary)", border: "4px solid var(--bg-deep)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-neon)", position: "relative" }}>
               <MapPin size={32} color="white" />
               <motion.div 
                 animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 style={{ position: "absolute", inset: -4, border: "2px solid var(--pink-primary)", borderRadius: "50%" }}
               />
            </div>

            {/* Nearby Users */}
            {nearbyUsers.map(user => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + user.delay, type: "spring" }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${user.x}px), calc(-50% + ${user.y}px))`,
                }}
              >
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  style={{ position: "relative", cursor: "pointer" }}
                >
                   <div style={{ width: 60, height: 60, borderRadius: "50%", border: "2px solid var(--pink-primary)", overflow: "hidden", background: "#333", boxShadow: "0 10px 20px rgba(0,0,0,0.4)" }}>
                      <img src={user.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt={user.name} />
                   </div>
                   
                   {/* Tooltip on hover */}
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     whileHover={{ opacity: 1, y: 0 }}
                     style={{ position: "absolute", bottom: "70px", left: "50%", transform: "translateX(-50%)", background: "white", padding: "0.5rem 1rem", borderRadius: "12px", whiteSpace: "nowrap", color: "black", fontWeight: 800, fontSize: "0.8rem", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
                   >
                      {user.name}, 24 <br/>
                      <span style={{ color: "var(--pink-primary)", fontSize: "0.7rem" }}>0.5 miles away</span>
                   </motion.div>

                   <div style={{ position: "absolute", top: "-5px", right: "-5px", width: "16px", height: "16px", background: "#2ecc71", borderRadius: "50%", border: "2px solid var(--bg-deep)" }} />
                </motion.div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Action Buttons */}
        <div style={{ marginTop: "4rem", display: "flex", justifyContent: "center", gap: "1.5rem" }}>
           <button className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Filter size={18} /> Adjust Radius
           </button>
           <button className="btn-primary">
              View All Nearby
           </button>
        </div>

      </div>
    </section>
  );
}
