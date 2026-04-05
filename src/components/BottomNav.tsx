"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, GraduationCap, CreditCard, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./BottomNav.module.css";

const navItems = [
  { id: "home", label: "Home", icon: Home, path: "/" },
  { id: "class", label: "Kelas", icon: GraduationCap, path: "/class" },
  { id: "courses", label: "Pelajaran", icon: BookOpen, path: "/courses" },
  { id: "pricing", label: "Paket", icon: CreditCard, path: "/pricing" },
  { id: "checkout", label: "Checkout", icon: ShoppingBag, path: "/checkout" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={`${styles.bottomNav} glass`}>
      <div className={styles.navInner}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.id} 
              href={item.path} 
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <div className={styles.iconWrapper}>
                <motion.div
                  animate={isActive ? { scale: 1.2, y: -4 } : { scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                </motion.div>
                {isActive && (
                  <motion.div 
                    layoutId="bottom-nav-indicator"
                    className={styles.indicator}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
              <span className={styles.label}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
