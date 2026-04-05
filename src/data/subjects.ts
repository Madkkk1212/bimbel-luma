export interface Subject {
  id: string;
  name: string;
  class: "SD" | "SMP" | "SMA";
  price: number;
  level: string;
  popular?: boolean;
}

export const subjects: Subject[] = [
  // SD (Elementary)
  { id: "sd-math", name: "Matematika", class: "SD", price: 150000, level: "Kelas 1-6" },
  { id: "sd-indo", name: "Bahasa Indonesia", class: "SD", price: 125000, level: "Kelas 1-6", popular: true },
  { id: "sd-ipa", name: "IPA Dasar", class: "SD", price: 140000, level: "Kelas 4-6" },
  { id: "sd-eng", name: "English for Kids", class: "SD", price: 180000, level: "Kelas 1-6", popular: true },
  { id: "sd-ips", name: "IPS Dasar", class: "SD", price: 130000, level: "Kelas 4-6" },

  // SMP (Middle School)
  { id: "smp-math", name: "Matematika", class: "SMP", price: 200000, level: "Kelas 7-9", popular: true },
  { id: "smp-ipa", name: "Fisika & Biologi", class: "SMP", price: 220000, level: "Kelas 7-9", popular: true },
  { id: "smp-indo", name: "Bahasa Indonesia", class: "SMP", price: 175000, level: "Kelas 7-9" },
  { id: "smp-eng", name: "English Pre-Intermediate", class: "SMP", price: 250000, level: "Kelas 7-9" },
  { id: "smp-ips", name: "Sejarah & Geografi", class: "SMP", price: 180000, level: "Kelas 7-9" },

  // SMA (High School)
  { id: "sma-math", name: "Matematika Peminatan", class: "SMA", price: 300000, level: "Kelas 10-12", popular: true },
  { id: "sma-phys", name: "Fisika", class: "SMA", price: 320000, level: "Kelas 10-12" },
  { id: "sma-chem", name: "Kimia", class: "SMA", price: 320000, level: "Kelas 10-12", popular: true },
  { id: "sma-bio", name: "Biologi", class: "SMA", price: 310000, level: "Kelas 10-12" },
  { id: "sma-eng", name: "English Proficiency (TOEFL/IELTS)", class: "SMA", price: 400000, level: "Kelas 10-12", popular: true },
  { id: "sma-econ", name: "Ekonomi & Akuntansi", class: "SMA", price: 280000, level: "Kelas 10-12" },
  { id: "sma-indo", name: "Bahasa Indonesia", class: "SMA", price: 220000, level: "Kelas 10-12" }
];
