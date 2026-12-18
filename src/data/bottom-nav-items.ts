import {
  NavContactIcon,
  NavEventIcon,
  NavHomeIcon,
  NavOrderIcon,
  NavRecruitmentIcon,
} from "@/components/navigation-glyphs";

/**
 * Isi navigasi bawah di layar kecil. Satu sumber supaya halaman dan tesnya
 * memakai daftar yang sama.
 */
export const bottomNavItems = [
  { href: "/", icon: NavHomeIcon, label: "Beranda" },
  { href: "/recruitment", icon: NavRecruitmentIcon, label: "Recruitment" },
  { href: "/event", icon: NavEventIcon, label: "Event" },
  { href: "/pesanan", icon: NavOrderIcon, label: "Pesanan" },
  { href: "/contact", icon: NavContactIcon, label: "Contact" },
];
