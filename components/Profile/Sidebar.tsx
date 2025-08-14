import Link from "next/link";
import {
  CircleUser,
  FolderCheck,
  Home,
  LogOut,
  MapPin,
  ShoppingBagIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/router";
import { useLogout } from "@/services/auth/useLogout";

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className }: SidebarProps) => {
  const router = useRouter();
  const { mutate: logout } = useLogout();
  return (
    <div className={className}>
      <Button
        variant="ghost"
        className="flex items-center justify-start gap-3 mb-2 hover:bg-primary hover:text-white"
        title="Home"
        asChild
      >
        <Link href="/">
          <Home />
          <span className="hidden lg:inline">Home</span>
        </Link>
      </Button>
      <Button
        variant={router.pathname === "/profile" ? "default" : "ghost"}
        className="flex items-center justify-start gap-3 mb-2 hover:bg-primary hover:text-white"
        title="My Account"
        asChild
      >
        <Link href="/profile">
          <CircleUser />
          <span className="hidden lg:inline">My Account</span>
        </Link>
      </Button>
      <Button
        variant={router.pathname === "/profile/orders" ? "default" : "ghost"}
        className="flex items-center justify-start gap-3 mb-2 hover:bg-primary hover:text-white"
        title="Orders"
        asChild
      >
        <Link href="/profile/orders">
          <ShoppingBagIcon />
          <span className="hidden lg:inline">Orders</span>
        </Link>
      </Button>
      <Button
        variant={
          router.pathname === "/profile/track-orders" ? "default" : "ghost"
        }
        className="flex items-center justify-start gap-3 hover:bg-primary hover:text-white mb-2"
        title="Track Orders"
        asChild
      >
        <Link href="/profile/track-orders">
          <FolderCheck />
          <span className="hidden lg:inline">Track Orders</span>
        </Link>
      </Button>
      <Button
        variant={router.pathname === "/profile/address" ? "default" : "ghost"}
        className="flex items-center justify-start gap-3 hover:bg-primary hover:text-white mb-2"
        title="My Address"
        asChild
      >
        <Link href="/profile/address">
          <MapPin />
          <span className="hidden lg:inline">My Address</span>
        </Link>
      </Button>
      <Button
        variant={
          router.pathname === "/profile/change-password" ? "default" : "ghost"
        }
        className="flex items-center justify-start gap-3 hover:bg-primary hover:text-white mb-2"
        title="hange Password"
        asChild
      >
        <Link href="/profile/change-password">
          <MapPin />
          <span className="hidden lg:inline">Change Password</span>
        </Link>
      </Button>
      <Button
        variant="ghost"
        className="flex items-center justify-start gap-3 hover:bg-primary hover:text-white mb-0 w-full"
        title="Log Out"
        onClick={() => logout()}
      >
        <LogOut />
        <span className="hidden lg:inline">Log Out</span>
      </Button>
    </div>
  );
};
