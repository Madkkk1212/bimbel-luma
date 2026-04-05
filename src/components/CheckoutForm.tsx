"use client";

import { useState } from "react";
import { useBimbelStore } from "@/store/useBimbelStore";
import styles from "./CheckoutForm.module.css";
import Button from "./Button";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutForm() {
  const { selectedClass, selectedSubjects, totalPrice } = useBimbelStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    schedule: "Sore (16:00 - 18:00)"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate real API / Payment Gateway
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const handleWhatsApp = () => {
    const subjectsStr = selectedSubjects.map(s => s.name).join(", ");
    const message = `Halo, saya ingin daftar bimbel:
Kelas: ${selectedClass}
Pelajaran: ${subjectsStr}
Total: Rp${totalPrice.toLocaleString("id-ID")}`;
    
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (success) {
    return (
      <div className={styles.success}>
        <CheckCircle2 size={64} color="var(--accent)" strokeWidth={3} />
        <h2>Pendaftaran Berhasil!</h2>
        <p>Tim kami akan menghubungi Anda dalam 1x24 jam untuk aktivasi akun dan jadwal belajar.</p>
        <Button onClick={() => window.location.href = "/"} variant="primary">Kembali ke Beranda</Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label>Nama Lengkap</label>
          <input 
            type="text" 
            placeholder="Masukkan nama lengkap" 
            required 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className={styles.field}>
          <label>Nomor WhatsApp</label>
          <input 
            type="tel" 
            placeholder="0812xxxxxx" 
            required 
            value={formData.whatsapp}
            onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
          />
        </div>

        <div className={styles.field}>
          <label>Pilihan Jadwal</label>
          <select 
            value={formData.schedule}
            onChange={(e) => setFormData({...formData, schedule: e.target.value})}
          >
            <option>Pagi (09:00 - 11:00)</option>
            <option>Siang (13:00 - 15:00)</option>
            <option>Sore (16:00 - 18:00)</option>
            <option>Malam (19:00 - 21:00)</option>
          </select>
        </div>

        <div className={styles.actions}>
          <Button fullWidth type="submit" isLoading={loading}>
            Bayar Sekarang (Simulasi)
          </Button>
          <div className={styles.divider}><span>atau</span></div>
          <Button fullWidth variant="outline" type="button" onClick={handleWhatsApp}>
            Daftar via WhatsApp
          </Button>
        </div>
      </form>
    </div>
  );
}
