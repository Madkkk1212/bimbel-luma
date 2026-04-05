export interface SchoolClass {
  id: string;
  label: string;
  desc: string;
}

export const classes: SchoolClass[] = [
  {
    id: "SD",
    label: "Sekolah Dasar",
    desc: "Belajar dasar yang kuat sejak dini"
  },
  {
    id: "SMP",
    label: "Sekolah Menengah Pertama",
    desc: "Persiapan akademik menengah"
  },
  {
    id: "SMA",
    label: "Sekolah Menengah Atas",
    desc: "Persiapan ujian dan masuk kuliah"
  }
];
