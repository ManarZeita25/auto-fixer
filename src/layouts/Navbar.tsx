import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, User, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/auth/store/authStore";
import { useNotificationStore } from "../notifications/store/notificationStore";
import { useLanguageStore } from "../i18n/store/Languagestore";
import { translations } from "../i18n/Translations";
import { useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const unreadCount = useNotificationStore((state) => state.unreadCount);
  const notifications = useNotificationStore((state) => state.notifications);

  const { language, setLanguage } = useLanguageStore();
  const t = translations[language];

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full h-16 px-4 flex items-center justify-between border-b bg-white/70 backdrop-blur-md shadow-sm">
      {/* LEFT: Sidebar toggle */}
      <SidebarTrigger className="hover:bg-orange-50" />

      {/* RIGHT CONTENT */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-orange-50"
            >
              <Bell className="w-5 h-5" />
              {unreadCount() > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount()}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            {notifications.length === 0 ? (
              <DropdownMenuItem disabled>{t.noNotifications}</DropdownMenuItem>
            ) : (
              notifications.map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className={n.read ? "opacity-50" : ""}
                >
                  {n.message}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Language */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-1 hover:bg-orange-50">
              {language === "en" ? t.english : t.arabic}
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLanguage("en")}>
              {t.english}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("ar")}>
              {t.arabic}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-1 hover:bg-orange-50"
            >
              <User className="w-5 h-5" />
              <span className="hidden md:block">{t.admin}</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => navigate("/profile")}
              className="hover:bg-orange-50"
            >
              {t.profile}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-red-500 hover:bg-orange-50"
            >
              {t.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
