import { lazy, Suspense, useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Loader2 } from "lucide-react";

// HMR 热更新提示音模块
let hmrAudioContext: AudioContext | null = null;
let hmrAudioUnlocked = false;

const initHmrAudio = () => {
  if (!hmrAudioContext) {
    hmrAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (hmrAudioContext.state === 'suspended') {
    hmrAudioContext.resume();
  }
  hmrAudioUnlocked = true;
};

const playHmrSound = () => {
  if (!hmrAudioUnlocked || !hmrAudioContext) return;
  try {
    if (hmrAudioContext.state === 'suspended') {
      hmrAudioContext.resume();
    }
    const now = hmrAudioContext.currentTime;
    // 清脆的叮咚声
    [880, 1100].forEach((freq, i) => {
      const osc = hmrAudioContext!.createOscillator();
      const gain = hmrAudioContext!.createGain();
      osc.connect(gain);
      gain.connect(hmrAudioContext!.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.2, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.12);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.12);
    });
    console.log('[HMR] 提示音已播放');
  } catch (e) {
    console.error('[HMR] 音频播放失败', e);
  }
};

// 监听 Vite HMR 事件
if (import.meta.hot) {
  import.meta.hot.on('vite:afterUpdate', () => {
    console.log('[HMR] 代码更新完成');
    playHmrSound();
  });
}

// 首页直接加载
import Home from "./pages/Home";

// 其他页面懒加载
const Games = lazy(() => import("./pages/Games"));
const Health = lazy(() => import("./pages/Health"));
const MemoryGame = lazy(() => import("./pages/games/MemoryGame"));
const PuzzleGame = lazy(() => import("./pages/games/PuzzleGame"));
const MathGame = lazy(() => import("./pages/games/MathGame"));
const ChessGame = lazy(() => import("./pages/games/ChessGame"));
const LudoGame = lazy(() => import("./pages/games/LudoGame"));
const GoGame = lazy(() => import("./pages/games/GoGame"));
const GomokuGame = lazy(() => import("./pages/games/GomokuGame"));
const AntonymGame = lazy(() => import("./pages/games/AntonymGame"));
const CharacterGame = lazy(() => import("./pages/games/CharacterGame"));
// CharacterGamesHub 已移除，4个识字游戏改为独立游戏
const CharacterMemoryGame = lazy(() => import("./pages/games/CharacterMemoryGame"));
const ListeningGame = lazy(() => import("./pages/games/ListeningGame"));
const BrushingGame = lazy(() => import("./pages/games/BrushingGame"));
const Addition20Game = lazy(() => import("./pages/games/Addition20Game"));
const ReadingStoryList = lazy(() => import("./pages/games/ReadingStoryList"));
const ReadingGame = lazy(() => import("./pages/games/ReadingGame"));
const Knowledge = lazy(() => import("./pages/Knowledge"));
const KnowledgeDetail = lazy(() => import("./pages/KnowledgeDetail"));
const Albums = lazy(() => import("./pages/Albums"));
const AlbumDetail = lazy(() => import("./pages/AlbumDetail"));
const Rewards = lazy(() => import("./pages/Rewards"));
const Profile = lazy(() => import("./pages/Profile"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Admin = lazy(() => import("./pages/Admin"));

const StarShop = lazy(() => import("./pages/StarShop"));
const WrongQuestions = lazy(() => import("./pages/WrongQuestions"));
const ParentCenter = lazy(() => import("./pages/ParentCenter"));

const ParentKidsManagement = lazy(() => import("./pages/parent/KidsManagement"));
const ParentRewardsManagement = lazy(() => import("./pages/parent/RewardsManagement"));
const Addition20Config = lazy(() => import("./pages/parent/Addition20Config"));
const ReadingConfig = lazy(() => import("./pages/parent/ReadingConfig"));
const VocabularyManagement = lazy(() => import("./pages/VocabularyManagement"));
const ContactsManagement = lazy(() => import("./pages/ContactsManagement"));
const ContactsList = lazy(() => import("./pages/ContactsList"));
const RegionMap = lazy(() => import("./pages/RegionMap"));
const TagSearch = lazy(() => import("./pages/TagSearch"));
const DataComparison = lazy(() => import("./pages/DataComparison"));
const ContactDetail = lazy(() => import("./pages/ContactDetail"));
const AddContact = lazy(() => import("./pages/AddContact"));
const ExportContacts = lazy(() => import("./pages/ExportContacts"));
const ReferralChainVisualization = lazy(() => import("./pages/ReferralChainVisualization"));
const TagsManagement = lazy(() => import("./pages/TagsManagement"));
const SharingSettings = lazy(() => import("./pages/parent/contacts/SharingSettings"));

// 锻炼计数系统
const ExerciseHome = lazy(() => import("./pages/ExerciseHome"));
const ExerciseTypeManagement = lazy(() => import("./pages/ExerciseTypeManagement"));
const ParentPasswordSetup = lazy(() => import("./pages/ParentPasswordSetup"));
const ExerciseCounter = lazy(() => import("./pages/ExerciseCounter"));
const Social = lazy(() => import("./pages/Social"));
const SocialHome = lazy(() => import("./pages/SocialHome"));
const VocabularyStats = lazy(() => import("./pages/VocabularyStats"));
const BannerConfig = lazy(() => import("./pages/admin/BannerConfig"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// 加载中组件
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-muted-foreground text-sm">加载中...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        {/* 游戏板块 */}
        <Route path="/games" component={Games} />
        <Route path="/health" component={Health} />
        <Route path="/games/memory" component={MemoryGame} />
        <Route path="/games/puzzle" component={PuzzleGame} />
        <Route path="/games/math" component={MathGame} />
        <Route path="/games/chess" component={ChessGame} />
        <Route path="/games/ludo" component={LudoGame} />
        <Route path="/games/go" component={GoGame} />
        <Route path="/games/gomoku" component={GomokuGame} />
        <Route path="/games/antonym" component={AntonymGame} />
        {/* 识字游戏 - 4个独立游戏 */}
        <Route path="/games/character" component={CharacterGame} />
        <Route path="/games/flashcard" component={CharacterGame} />
        <Route path="/games/listening" component={ListeningGame} />
        <Route path="/games/character-memory" component={CharacterMemoryGame} />
        <Route path="/games/brushing" component={BrushingGame} />
        <Route path="/games/addition20" component={Addition20Game} />
        <Route path="/games/reading" component={ReadingStoryList} />
        <Route path="/games/reading/:id" component={ReadingGame} />
        {/* 知识板块 */}
        <Route path="/knowledge" component={Knowledge} />
        <Route path="/knowledge/:id" component={KnowledgeDetail} />
        {/* 相册板块 */}
        <Route path="/albums" component={Albums} />
        <Route path="/albums/:id" component={AlbumDetail} />
        {/* 奖励板块 */}
        <Route path="/rewards" component={Rewards} />
        {/* 个人中心 */}
        <Route path="/profile" component={Profile} />
        {/* 登录注册 */}
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        {/* 后台管理 */}
        <Route path="/admin" component={Admin} />
        <Route path="/admin/banner" component={BannerConfig} />

        {/* 星星商城 */}
        <Route path="/star-shop" component={StarShop} />
        <Route path="/parent" component={ParentCenter} />
        <Route path="/parent/kids" component={ParentKidsManagement} />
        <Route path="/parent/rewards" component={ParentRewardsManagement} />
        <Route path="/parent/addition20-config" component={Addition20Config} />
        <Route path="/parent/reading-config" component={ReadingConfig} />
        <Route path="/parent/vocabulary" component={VocabularyManagement} />
        <Route path="/parent/vocabulary/stats" component={VocabularyStats} />
        <Route path="/parent/contacts" component={ContactsManagement} />
        <Route path="/parent/contacts/list" component={ContactsList} />
        <Route path="/parent/contacts/map" component={RegionMap} />
              <Route path="/parent/contacts/tag-search" component={TagSearch} />
              <Route path="/parent/contacts/data-comparison" component={DataComparison} />
        <Route path="/parent/contacts/add" component={AddContact} />
        <Route path="/parent/contacts/export" component={ExportContacts} />
        <Route path="/parent/contacts/tags" component={TagsManagement} />
        <Route path="/parent/contacts/sharing" component={SharingSettings} />
        <Route path="/parent/contacts/:id" component={ContactDetail} />
        <Route path="/parent/contacts/:contactId/referral-chain" component={ReferralChainVisualization} />
        <Route path="/social" component={SocialHome} />
        <Route path="/social/login" component={Login} />
        <Route path="/social/profile" component={Profile} />
        {/* 错题本 */}
        <Route path="/wrong-questions" component={WrongQuestions} />
        {/* 锻炼计数系统 */}
        <Route path="/exercise" component={ExerciseHome} />
        <Route path="/exercise/types" component={ExerciseTypeManagement} />
        <Route path="/exercise/password-setup" component={ParentPasswordSetup} />
        <Route path="/exercise/counter/:id" component={ExerciseCounter} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  // 解锁音频上下文（移动端需要用户交互后才能播放音频）
  useEffect(() => {
    const unlockAudio = () => {
      initHmrAudio();
      console.log('[HMR] 音频已解锁，热更新时将播放提示音');
      // 解锁后移除监听器
      ['click', 'touchstart', 'touchend'].forEach(event => {
        document.removeEventListener(event, unlockAudio, true);
      });
    };
    ['click', 'touchstart', 'touchend'].forEach(event => {
      document.addEventListener(event, unlockAudio, true);
    });
    return () => {
      ['click', 'touchstart', 'touchend'].forEach(event => {
        document.removeEventListener(event, unlockAudio, true);
      });
    };
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
