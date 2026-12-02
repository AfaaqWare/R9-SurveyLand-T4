export interface NavItem {
  id: number;
  title: string;
  link: string;
}

const NavData: NavItem[] = [
  { id: 1, title: "الرئيسية", link: "/" },
  { id: 2, title: "عقارات", link: "/properties" },
  { id: 3, title: "مشاريع", link: "/projects" },
  { id: 4, title: "تواصل معنا", link: "/contact" },
  { id: 5, title: "تعرف علينا", link: "/about" },
  { id: 6, title: "حجز موعد", link: "/booking" },
];

export default NavData;
