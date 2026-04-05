"use client";

import { useBimbelStore } from "@/store/useBimbelStore";
import CheckoutForm from "@/components/CheckoutForm";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import Button from "@/components/Button";

export default function CheckoutPage() {
  const { selectedSubjects, totalPrice } = useBimbelStore();
  const router = useRouter();

  if (selectedSubjects.length === 0) {
    return (
      <div className={styles.empty}>
        <ShoppingCart size={48} color="var(--text-secondary)" />
        <h2>Keranjang masih kosong</h2>
        <p>Silahkan pilih pelajaran terlebih dahulu sebelum melanjutkan ke checkout.</p>
        <Button onClick={() => router.push("/courses")}>Pilih Pelajaran</Button>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push("/pricing")} className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Kembali ke Paket</span>
        </button>
        <h1>Konfirmasi Pendaftaran</h1>
      </header>

      <div className={styles.content}>
        <div className={styles.formWrapper}>
          <CheckoutForm />
        </div>
        
        <div className={styles.orderSummary}>
          <div className={styles.summaryCard}>
            <h3>Detail Pesanan</h3>
            <div className={styles.orderItems}>
              {selectedSubjects.map(s => (
                <div key={s.id} className={styles.orderItem}>
                  <span>{s.name}</span>
                  <span>{formatCurrency(s.price)}</span>
                </div>
              ))}
            </div>
            <div className={styles.divider} />
            <div className={styles.orderTotal}>
              <span>Total Pembayaran</span>
              <strong>{formatCurrency(totalPrice)}</strong>
            </div>
          </div>
          
          <div className={styles.secureNotice}>
            <p>🔒 Pembayaran diproses secara aman. Data pribadi Anda terlindungi dengan enkripsi tingkat tinggi.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
