export interface Tutor {
  id: number;
  name: string;
  subject: string;
  experience: string;
  rating: number;
  image: string;
}

export const tutors: Tutor[] = [
  {
    id: 1,
    name: "Budi Santoso",
    subject: "Matematika",
    experience: "5 tahun",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "Siti Rahma",
    subject: "Bahasa Inggris",
    experience: "4 tahun",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Andi Pratama",
    subject: "Fisika",
    experience: "6 tahun",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 4,
    name: "Lestari Putri",
    subject: "Biologi",
    experience: "3 tahun",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  }
];
