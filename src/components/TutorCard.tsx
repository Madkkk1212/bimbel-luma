"use client";

import { Tutor } from "@/data/tutors";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./TutorCard.module.css";

interface TutorCardProps {
  tutor: Tutor;
}

export default function TutorCard({ tutor }: TutorCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, translateY: -8, boxShadow: "0 25px 50px rgba(0,0,0,0.1)" }}
      whileTap={{ scale: 0.98 }}
      className={styles.card}
    >
      <div className={styles.imageWrapper}>
        <motion.img 
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.4 }}
          src={tutor.image} 
          alt={tutor.name} 
          className={styles.avatar} 
          loading="lazy"
        />
      </div>
      <div className={styles.content}>
        <h4 className={styles.name}>{tutor.name}</h4>
        <p className={styles.subject}>{tutor.subject}</p>
        <div className={styles.details}>
          <span className={styles.experience}>{tutor.experience} penglaman</span>
          <div className={styles.rating}>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Star size={14} fill="#FACC15" color="#FACC15" />
            </motion.div>
            <span>{tutor.rating}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
