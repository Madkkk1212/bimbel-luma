"use client";

import { useEffect, useState } from "react";
import { useBimbelStore } from "@/store/useBimbelStore";
import { subjects } from "@/data/subjects";
import SubjectCard from "@/components/SubjectCard";
import styles from "./page.module.css";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function CoursesPage() {
  const { selectedClass, selectedSubjects, toggleSubject, setClass } = useBimbelStore();
  const router = useRouter();
  const [filteredSubjects, setFilteredSubjects] = useState(subjects);

  useEffect(() => {
    if (selectedClass) {
      setFilteredSubjects(subjects.filter(s => s.class === selectedClass));
    } else {
      // Default to SD if none selected
      setFilteredSubjects(subjects.filter(s => s.class === "SD"));
    }
  }, [selectedClass]);

  const handleBack = () => {
    router.push("/class");
  };

  const handleContinue = () => {
    router.push("/pricing");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={handleBack} className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Ganti Kelas</span>
        </button>
        <h1>Pilih Paket Pelajaran</h1>
        <p>Kelas: <strong>{selectedClass || "Belum dipilih"}</strong></p>
      </div>

      <div className={styles.grid}>
        {filteredSubjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            isSelected={!!selectedSubjects.find(s => s.id === subject.id)}
            onToggle={() => toggleSubject(subject)}
          />
        ))}
      </div>

      {/* Sticky Selection Bar (Mobile Only) */}
      <div className={`${styles.stickyBar} ${selectedSubjects.length > 0 ? styles.stickyVisible : ""}`}>
        <div className={styles.stickyInner}>
          <div className={styles.countInfo}>
            <strong>{selectedSubjects.length}</strong> Pelajaran terpilih
          </div>
          <Button onClick={handleContinue}>Lanjut ke Harga</Button>
        </div>
      </div>

      {/* Desktop Continue Button */}
      <div className={styles.desktopActions}>
        <Button 
          disabled={selectedSubjects.length === 0} 
          onClick={handleContinue}
          size="large"
        >
          Lihat Estimasi Harga ({selectedSubjects.length})
        </Button>
      </div>
    </div>
  );
}
