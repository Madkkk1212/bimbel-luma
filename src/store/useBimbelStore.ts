import { create } from 'zustand';
import { Subject } from '@/data/subjects';

interface BimbelState {
  selectedClass: string | null;
  selectedSubjects: Subject[];
  totalPrice: number;
  basePrice: number;
  discount: number;
  step: number;
  
  // Actions
  setClass: (classId: string) => void;
  toggleSubject: (subject: Subject) => void;
  setStep: (step: number) => void;
  calculatePrice: () => void;
  resetAll: () => void;
}

export const useBimbelStore = create<BimbelState>((set, get) => ({
  selectedClass: null,
  selectedSubjects: [],
  totalPrice: 0,
  basePrice: 0,
  discount: 0,
  step: 1,

  setClass: (classId: string) => {
    set({ selectedClass: classId, selectedSubjects: [] }); // Reset subjects when class changes
    get().calculatePrice();
  },

  toggleSubject: (subject: Subject) => {
    const { selectedSubjects } = get();
    const exists = selectedSubjects.find(s => s.id === subject.id);
    
    let newSubjects;
    if (exists) {
      newSubjects = selectedSubjects.filter(s => s.id !== subject.id);
    } else {
      newSubjects = [...selectedSubjects, subject];
    }
    
    set({ selectedSubjects: newSubjects });
    get().calculatePrice();
  },

  setStep: (step: number) => set({ step }),

  calculatePrice: () => {
    const { selectedSubjects } = get();
    const basePrice = selectedSubjects.reduce((total, s) => total + s.price, 0);
    
    let discountPercent = 0;
    if (selectedSubjects.length === 2) discountPercent = 0.10;
    else if (selectedSubjects.length === 3) discountPercent = 0.20;
    else if (selectedSubjects.length >= 4) discountPercent = 0.30;

    const discountAmount = basePrice * discountPercent;
    const totalPrice = basePrice - discountAmount;

    set({ basePrice, discount: discountAmount, totalPrice });
  },

  resetAll: () => set({
    selectedClass: null,
    selectedSubjects: [],
    totalPrice: 0,
    basePrice: 0,
    discount: 0,
    step: 1
  })
}));
