"use client";

import { useBimbelStore } from "@/store/useBimbelStore";
import PricingSummary from "@/components/PricingSummary";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import { ArrowLeft, Tag } from "lucide-react";
import Button from "@/components/Button";

export default function PricingPage() {
  const { selectedSubjects, selectedClass } = useBimbelStore();
  const router = useRouter();

  if (selectedSubjects.length === 0) {
    return (
      <div className={styles.empty}>
        <Tag size={48} color="var(--text-secondary)" />
        <h2>Belum ada pelajaran terpilih</h2>
        <p>Silahkan pilih pelajaran terlebih dahulu untuk melihat penawaran harga.</p>
        <Button onClick={() => router.push("/courses")}>Pilih Pelajaran</Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push("/courses")} className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Kembali</span>
        </button>
        <h1>Estimasi Biaya Belajar</h1>
        <p>Paket Pintar untuk <strong>{selectedClass}</strong></p>
      </header>

      <div className={styles.content}>
        <div className={styles.benefits}>
          <h3>Apa yang kamu dapatkan?</h3>
          <ul className={styles.benefitList}>
            <li>✅ Akses LMS 24/7</li>
            <li>✅ Modul Belajar Digital</li>
            <li>✅ Sesi Zoom Eksklusif</li>
            <li>✅ Grup Diskusi WhatsApp</li>
            <li>✅ Latihan Soal Terupdate</li>
          </ul>
        </div>
        
        <div className={styles.summaryWrapper}>
          <PricingSummary />
        </div>
      </div>
    </div>
  );
}
