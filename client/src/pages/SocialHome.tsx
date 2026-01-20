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
                <Link href="/social/login">
                  <Button variant="ghost" size="sm">登录</Button>
                </Link>
                <Link href="/social/login">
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

      {/* 主内容区 */}
      <main className="container py-6 sm:py-8">
        {isAuthenticated ? (
          <div className="space-y-6">
            {/* 整合好友记功能 */}
            <ContactsManagement />
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              好友记
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              你的人脉管家，让每一段关系都有温度
            </p>
            
            <div className="grid gap-4 sm:grid-cols-3 mt-8">
              <div className="p-6 rounded-lg bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-950/30 dark:to-purple-950/30 border border-pink-200 dark:border-pink-800">
                <div className="text-4xl mb-2">👥</div>
                <h3 className="font-bold mb-2">人脉管理</h3>
                <p className="text-sm text-muted-foreground">轻松管理你的所有联系人</p>
              </div>
              
              <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800">
                <div className="text-4xl mb-2">🏷️</div>
                <h3 className="font-bold mb-2">智能标签</h3>
                <p className="text-sm text-muted-foreground">用标签快速分类和查找</p>
              </div>
              
              <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800">
                <div className="text-4xl mb-2">⏰</div>
                <h3 className="font-bold mb-2">关注提醒</h3>
                <p className="text-sm text-muted-foreground">不错过每一次联系机会</p>
              </div>
            </div>
            
            <div className="mt-8">
              <Link href="/social/login">
                <Button size="lg" className="btn-gradient">
                  <UserPlus className="w-5 h-5 mr-2" />
                  立即开始
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
