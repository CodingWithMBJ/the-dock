import {
  BookOpen,
  BriefcaseBusiness,
  House,
  Mail,
  UserRound,
  type LucideIcon,
} from "lucide-react";

interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    path: "/home",
    icon: House,
  },
  {
    id: "about",
    label: "About",
    path: "/about",
    icon: UserRound,
  },
  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    icon: BriefcaseBusiness,
  },
  {
    id: "blog",
    label: "Blog",
    path: "/blog",
    icon: BookOpen,
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    icon: Mail,
  },
];
