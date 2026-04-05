"use client";

import { Subject } from "@/data/subjects";
import { Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./SubjectCard.module.css";

interface SubjectCardProps {
  subject: Subject;
  isSelected: boolean;
  onToggle: () => void;
}

export default function SubjectCard({ subject, isSelected, onToggle }: SubjectCardProps) {
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(subject.price);

  return (
    <motion.div 
      whileHover={{ scale: 1.02, translateY: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
      onClick={onToggle}
    >
      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className={styles.checkBadge}
          >
            <Check size={14} color="white" strokeWidth={3} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className={styles.placeholderImage}>
        <motion.span
          animate={isSelected ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5 }}
        >
          {subject.name.charAt(0)}
        </motion.span>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h4 className={styles.title}>{subject.name}</h4>
          {subject.popular && (
            <motion.span 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={styles.popularBadge}
            >
              Populer
            </motion.span>
          )}
        </div>
        
        <p className={styles.level}>{subject.level}</p>

        <div className={styles.tutorInfo}>
          <div className={styles.tutorDots}>
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={styles.dot} 
              />
            ))}
          </div>
          <span>Tutor tersedia</span>
        </div>
        
        <div className={styles.footer}>
          <span className={styles.price}>{formattedPrice}</span>
          <span className={styles.period}>/ bulan</span>
        </div>
      </div>
      
      {isSelected && (
        <motion.div 
          layoutId={`glow-${subject.id}`}
          className={styles.glow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  );
}
