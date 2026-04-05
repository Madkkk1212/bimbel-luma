"use client";

import { useRouter } from "next/navigation";
import { classes } from "@/data/classes";
import ClassCard from "@/components/ClassCard";
import styles from "./page.module.css";
import { useBimbelStore } from "@/store/useBimbelStore";

export default function ClassPage() {
  const router = useRouter();
  const { setClass, selectedClass } = useBimbelStore();

  const classImages = {
    SD: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
    SMP: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    SMA: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600"
  };

  const handleSelect = (id: string) => {
    setClass(id);
    router.push("/courses");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Pilih Jenjang Sekolah</h1>
        <p>Silahkan pilih tingkat pendidikan kamu saat ini untuk melihat daftar pelajaran yang tersedia.</p>
      </header>

      <div className={styles.grid}>
        {classes.map((item) => (
          <ClassCard
            key={item.id}
            item={item}
            image={classImages[item.id as keyof typeof classImages]}
            isActive={selectedClass === item.id}
            onClick={() => handleSelect(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
