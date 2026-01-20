import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { UserPlus, LogOut, User } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import ContactsManagement from "./ContactsManagement";

export default function SocialHome() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* 直接显示ContactsManagement，将认证状态传递给它 */}
      <ContactsManagement 
        authState={{ user, loading, isAuthenticated, logout }}
      />
    </div>
  );
}
