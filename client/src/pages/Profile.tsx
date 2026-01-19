import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowLeft,
  User,
  Star,
  Medal,
  Gamepad2,
  Images,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const { data: gameRecords } = trpc.games.getRecords.useQuery({}, { enabled: isAuthenticated });
  const { data: userBadges } = trpc.rewards.getUserBadges.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: albums } = trpc.albums.list.useQuery(undefined, { enabled: isAuthenticated });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <header className="z-50 glass border-b border-border/50">
          <div className="container flex items-center h-14">
            <Link href="/">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="font-bold text-lg">个人中心</h1>
          </div>
        </header>

        <main className="container py-12 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
            <User className="w-12 h-12 text-purple-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">登录后查看</h2>
          <p className="text-muted-foreground mb-6">登录后可以查看你的个人信息</p>
          <a href={getLoginUrl()}>
            <Button className="btn-gradient">立即登录</Button>
          </a>
        </main>
      </div>
    );
  }

  const stats = [
    {
      label: "积分",
      value: user?.points || 0,
      icon: Star,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
    },
    {
      label: "勋章",
      value: userBadges?.length || 0,
      icon: Medal,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      label: "游戏",
      value: gameRecords?.length || 0,
      icon: Gamepad2,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      label: "相册",
      value: albums?.length || 0,
      icon: Images,
      color: "text-pink-500",
      bgColor: "bg-pink-50",
    },
  ];

  const menuItems = [
    { label: "游戏记录", href: "/games", icon: Gamepad2 },
    { label: "我的相册", href: "/albums", icon: Images },
    { label: "奖励中心", href: "/rewards", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 顶部导航 */}
      <header className="z-50 glass border-b border-border/50">
        <div className="container flex items-center justify-between h-14">
          <div className="flex items-center">
            <Link href="/">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="font-bold text-lg">个人中心</h1>
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="container py-6">
        {/* 用户信息卡片 */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 border-0 text-white">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-bold">
              {user?.name?.[0] || user?.email?.[0] || "U"}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.name || "小朋友"}</h2>
              <p className="text-white/80 text-sm">{user?.email || ""}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs">
                  {user?.role === "super_admin" ? "管理员" : "普通用户"}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* 统计数据 */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {stats.map((stat) => (
            <Card key={stat.label} className={`p-3 text-center border-0 ${stat.bgColor}`}>
              <stat.icon className={`w-5 h-5 mx-auto mb-1 ${stat.color}`} />
              <div className="font-bold text-lg">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* 菜单列表 */}
        <Card className="border-0 shadow-soft overflow-hidden mb-6">
          {menuItems.map((item, index) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors ${
                  index !== menuItems.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="flex-1 font-medium">{item.label}</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </Card>

        {/* 最近游戏记录 */}
        {gameRecords && gameRecords.length > 0 && (
          <section className="mb-6">
            <h3 className="font-bold text-lg mb-4">最近游戏</h3>
            <div className="space-y-3">
              {gameRecords.slice(0, 3).map((record) => (
                <Card key={record.id} className="p-3 border-0 shadow-soft">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                        <Gamepad2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {record.gameType === "memory"
                            ? "记忆翻牌"
                            : record.gameType === "puzzle"
                            ? "趣味拼图"
                            : "数学问答"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(record.completedAt).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-bold">{record.score}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* 退出登录 */}
        <Button
          variant="outline"
          className="w-full text-destructive hover:text-destructive"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          退出登录
        </Button>
      </main>
    </div>
  );
}
