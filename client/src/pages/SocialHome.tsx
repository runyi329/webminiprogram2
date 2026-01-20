import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { UserPlus, LogOut, User } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import ContactsManagement from "./ContactsManagement";

export default function SocialHome() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <header className="z-50 glass border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          {/* 左侧：好友记标题 */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg sm:text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              好友记
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground">
              你的人脉管家
            </span>
          </div>

          {/* 右侧：登录/注册/登出按钮 */}
          <div className="flex items-center gap-2">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link href="/social/profile">
                  <Button variant="ghost" size="sm" className="gap-1">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">个人中心</span>
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => logout()}
                  className="text-muted-foreground"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/social/login?redirect=/social">
                  <Button variant="ghost" size="sm">登录</Button>
                </Link>
                <Link href="/social/login?redirect=/social">
                  <Button className="btn-gradient" size="sm">
                    <UserPlus className="w-4 h-4 mr-1" />
                    注册
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 主内容区 - 直接显示ContactsManagement */}
      <main className="container py-6 sm:py-8">
        <ContactsManagement />
      </main>
    </div>
  );
}
