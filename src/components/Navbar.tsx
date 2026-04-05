"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={styles.container}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
        >
          <Link href="/" className={styles.logo}>
            Bimbel<span>Luma</span>
          </Link>
        </motion.div>
        
        <div className={styles.links}>
          {[
            { name: "Beranda", path: "/" },
            { name: "Pilih Kelas", path: "/class" },
            { name: "Materi", path: "/courses" },
            { name: "Paket", path: "/pricing" },
            { name: "Checkout", path: "/checkout" }
          ].map((link, i) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.path} 
                href={link.path} 
                className={`${styles.navLink} ${isActive ? styles.active : ""}`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="navbar-active"
                    className={styles.activeDot}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={styles.cta}
          >
            Mulai Belajar
          </motion.button>
        </motion.div>
      </div>
    </nav>
  );
}
