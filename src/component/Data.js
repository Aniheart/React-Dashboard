import {
  Home,
  Users,
  User,
  UserCheck,
  UserPlus,
  ShoppingBag,
  Package,
  Activity,
  Settings,
} from "lucide-react";

export const Data = {
  menu: [
    {
      title: "Overview",
      icon: Home,
    },
    {
      title: "Customers",
      icon: Users,
    },
    {
      title: "Sales",
      icon: ShoppingBag,
    },
    {
      title: "Products",
      icon: Package,
    },
    {
      title: "Performance",
      icon: Activity,
    },
    {
      title: "Settings",
      icon: Settings,
    },
  ],

  users: [
    {
      title: "Users",
      icon: User,
      population: 15604,
    },
    {
      title: "Active Users",
      icon: UserCheck,
      population: 9002,
    },
    {
      title: "Recent Users",
      icon: UserPlus,
      population: 1008,
    },
  ],

  userDetails: [
    {
      username: "Aniket",
      status: "Active",
    },
    {
      username: "Rahul",
      status: "Offline",
    },
    {
      username: "Priya",
      status: "Active",
    },
    {
      username: "Aman",
      status: "Busy",
    },
    {
      username: "Neha",
      status: "Offline",
    },
    {
      username: "Rohit",
      status: "Active",
    },
    {
      username: "Sneha",
      status: "Away",
    },
    {
      username: "Karan",
      status: "Active",
    },
  ],
};