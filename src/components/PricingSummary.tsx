"use client";

import { useBimbelStore } from "@/store/useBimbelStore";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./PricingSummary.module.css";
import Button from "./Button";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

export default function PricingSummary() {
  const { selectedSubjects, basePrice, discount, totalPrice } = useBimbelStore();
  const router = useRouter();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (selectedSubjects.length === 0) return null;

  const isBestValue = selectedSubjects.length >= 3;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${styles.container} ${isBestValue ? styles.bestValue : ""}`}
    >
      <AnimatePresence>
        {isBestValue && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={styles.bestValueBadge}
          >
            <Sparkles size={14} />
            <span>Paling Hemat</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.card}>
        <h3 className={styles.title}>Ringkasan Pesanan</h3>
        
        <div className={styles.itemList}>
          {selectedSubjects.map((s, i) => (
            <motion.div 
              key={s.id} 
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className={styles.item}
            >
              <span>{s.name} ({s.level})</span>
              <span>{formatCurrency(s.price)}</span>
            </motion.div>
          ))}
        </div>

        <div className={styles.divider} />

        <div className={styles.row}>
          <span>Subtotal</span>
          <span>{formatCurrency(basePrice)}</span>
        </div>

        {discount > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className={`${styles.row} ${styles.discountRow}`}
          >
            <span>Diskon Bundle</span>
            <span>-{formatCurrency(discount)}</span>
          </motion.div>
        )}

        <div className={styles.divider} />

        <div className={styles.totalRow}>
          <span>Total Pembayaran</span>
          <motion.span 
            key={totalPrice}
            initial={{ scale: 1.1, color: "#4F8CFF" }}
            animate={{ scale: 1, color: "#4F8CFF" }}
            className={styles.totalAmount}
          >
            {formatCurrency(totalPrice)}
          </motion.span>
        </div>

        <div className={styles.bundles}>
          {selectedSubjects.length < 2 && <p className={styles.tip}>💡 Tambah 1 pelajaran lagi untuk <strong>diskon 10%</strong></p>}
          {selectedSubjects.length === 2 && <p className={styles.tip}>🔥 Tambah 1 pelajaran lagi untuk <strong>diskon 20%</strong></p>}
          {selectedSubjects.length === 3 && <p className={styles.tip}>🚀 Tambah 1 pelajaran lagi untuk <strong>diskon 30%</strong></p>}
          {selectedSubjects.length >= 4 && <p className={styles.successTip}>✨ Anda mendapatkan diskon maksimal <strong>30%</strong>!</p>}
        </div>

        <Button 
          fullWidth 
          onClick={() => router.push("/checkout")}
          className={styles.cta}
          variant="primary"
        >
          Lanjut Checkout
        </Button>
      </div>
      
      {isBestValue && <div className={styles.animatedBorder} />}
    </motion.div>
  );
}
