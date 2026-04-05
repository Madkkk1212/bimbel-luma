"use client";

import styles from "./page.module.css";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { Shield, Zap, Award, Star, Users, ArrowRight } from "lucide-react";
import ClassCard from "@/components/ClassCard";
import TutorCard from "@/components/TutorCard";
import AnimatedSection from "@/components/AnimatedSection";
import { classes } from "@/data/classes";
import { tutors } from "@/data/tutors";
import { useBimbelStore } from "@/store/useBimbelStore";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();
  const { setClass } = useBimbelStore();

  const handleSelectClass = (id: string) => {
    setClass(id);
    router.push("/courses");
  };

  const classImages = {
    SD: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
    SMP: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    SMA: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600"
  };

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={`${styles.hero} mesh-gradient`}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.badge}
            >
              ✨ #1 Platform Belajar Terpercaya
            </motion.div>
            
            <h1 className={styles.headline}>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Wujudkan Impian Akademik
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className={styles.gradientText}
              >
                Bersama Bimbel Luma
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className={styles.subtitle}
            >
              Kurikulum modern, pengajar ahli, dan metode belajar yang menyenangkan untuk masa depan gemilang.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className={styles.heroActions}
            >
              <Button onClick={() => router.push("/class")} size="large">
                Mulai Belajar Sekarang <ArrowRight size={20} style={{ marginLeft: 8 }} />
              </Button>
              <div className={styles.heroStats}>
                <div className={styles.statItem}>
                  <strong>15k+</strong>
                  <span>Siswa Aktif</span>
                </div>
                <div className={styles.divider} />
                <div className={styles.statItem}>
                  <strong>98%</strong>
                  <span>Lolos PTN</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className={styles.heroVisual}
          >
            <div className={styles.imageCard}>
              <motion.img 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                alt="Student studying" 
                className={styles.heroImg}
              />
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={styles.floatingBadge}
              >
                <Users size={20} color="#4F8CFF" />
                <span>200+ Guru Aktif</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <AnimatedSection className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2>Mengapa Memilih Kami?</h2>
          <p>Kami memberikan lebih dari sekedar pengajaran.</p>
        </div>
        <div className={styles.featureGrid}>
          {[
            { icon: Zap, color: "#4F8CFF", title: "Belajar Adaptif", desc: "Materi yang disesuaikan dengan kemampuan dan kecepatan belajar setiap siswa." },
            { icon: Shield, color: "#22C55E", title: "Mentor Ahli", desc: "Dibimbing langsung oleh lulusan universitas terbaik di Indonesia." },
            { icon: Award, color: "#7B61FF", title: "Sertifikat Resmi", desc: "Dapatkan sertifikat kompetensi setelah menyelesaikan setiap level kurikulum." }
          ].map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.1} direction="up" distance={20}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}><f.icon color={f.color} /></div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* Tutor Section */}
      <section className={styles.tutorSection}>
        <AnimatedSection className={styles.sectionHeader}>
          <h2>Belajar Bersama Guru Terbaik</h2>
          <p>Guru-guru kami adalah lulusan terbaik yang siap membimbingmu sampai paham.</p>
        </AnimatedSection>
        <div className={styles.tutorScroll}>
          {tutors.map((tutor, i) => (
            <AnimatedSection key={tutor.id} delay={i * 0.1} direction="right" distance={40}>
              <TutorCard tutor={tutor} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Class Selection Section */}
      <section className={styles.classSection}>
        <AnimatedSection className={styles.sectionHeader}>
          <h2>Pilih Jenjang Sekolah</h2>
          <p>Tingkatkan prestasimu sesuai tingkat sekolah saat ini.</p>
        </AnimatedSection>
        <div className={styles.classGrid}>
          {classes.map((item, i) => (
            <AnimatedSection key={item.id} delay={i * 0.1} direction="up" distance={30}>
              <ClassCard 
                item={item} 
                image={classImages[item.id as keyof typeof classImages]}
                onClick={() => handleSelectClass(item.id)} 
              />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <AnimatedSection className={styles.sectionHeader}>
          <h2>Apa Kata Mereka?</h2>
        </AnimatedSection>
        <div className={styles.testimonialScroll}>
          {[1, 2, 3, 4].map((i) => (
            <AnimatedSection key={i} delay={i * 0.1} direction="right" distance={20}>
              <div className={styles.testimonialCard}>
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="#FACC15" color="#FACC15" />)}
                </div>
                <p>"Belajar di Bimbel Luma sangat membantu saya memahami konsep matematika yang tadinya sulit!"</p>
                <div className={styles.user}>
                  <div className={styles.avatar}>S</div>
                  <div>
                    <strong>Siswa SMA {i}</strong>
                    <span>Lulus ITB 2024</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
