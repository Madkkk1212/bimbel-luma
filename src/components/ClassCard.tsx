"use client";

import { SchoolClass } from "@/data/classes";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./ClassCard.module.css";

interface ClassCardProps {
  item: SchoolClass;
  isActive?: boolean;
  onClick: () => void;
  image?: string;
}

export default function ClassCard({ item, isActive, onClick, image }: ClassCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03, translateY: -8, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.1)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`${styles.card} ${isActive ? styles.active : ""}`}
      onClick={onClick}
    >
      {image && (
        <div className={styles.imageHeader}>
          <motion.img 
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            src={image} 
            alt={item.label} 
            className={styles.headerImg} 
          />
        </div>
      )}
      <div className={styles.cardBody}>
        <div className={styles.iconWrapper}>
          <div className={styles.circle}>
            {item.id === "SD" && "🎒"}
            {item.id === "SMP" && "📚"}
            {item.id === "SMA" && "🎓"}
          </div>
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{item.label}</h3>
          <p className={styles.desc}>{item.desc}</p>
        </div>
        <div className={styles.footer}>
          <span className={styles.cta}>Pilih Kelas</span>
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight size={18} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
