import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  LogOut,
  CalendarCheck,
  Truck,
  Users,
  UserSquare,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Languages,
} from "lucide-react";

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      name: "Bookings",
      icon: <CalendarCheck size={20} />,
      to: "/bookings",
    },
    {
      name: "Suppliers",
      icon: <Truck size={20} />,
      to: "/suppliers",
    },
    {
      name: "Languages",
      icon: <Languages size={20} />,
      to: "/languages",
    },
    {
      name: "Users",
      icon: <Users size={20} />,
      to: "/users",
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = currentTime.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Get current page title
  const currentPage = navItems.find(item => item.to === location.pathname)?.name || "Dashboard";

  return (
    <div className="flex h-screen bg-[#F8F5F0] font-sans">

      {/* MOBILE HEADER */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-white/80 backdrop-blur-md border-b border-[#E8DFC9] shadow-sm">
        <div className="flex items-center gap-3">
          <img src="/logo.png" className="w-8 h-8 object-contain" alt="Logo" />
          <span className="font-semibold text-[#6B4A2B]">Dashboard</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-[#6B4A2B] hover:bg-[#F3ECE1] rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-64 z-50 bg-white shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="p-4 border-b border-[#E8DFC9]">
            <div className="flex items-center gap-3">
              <img src="/logo.png" className="w-10 h-10 object-contain" alt="Logo" />
              <span className="font-semibold text-[#6B4A2B]">Menu</span>
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;

              return (
                <NavLink
                  key={item.name}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#E6C79C] text-[#6B4A2B] shadow-sm"
                      : "text-[#2D2D2D] hover:bg-[#F3ECE1]"
                  }`}
                >
                  <span className={isActive ? "text-[#6B4A2B]" : "text-gray-500"}>{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Logout */}
          <div className="p-4 border-t border-[#E8DFC9]">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#2D2D2D] hover:bg-[#F3ECE1] w-full transition-colors"
            >
              <LogOut size={20} className="text-gray-500" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* SIDEBAR DESKTOP */}
      <aside
        className={`hidden md:flex flex-col bg-white text-[#2D2D2D] shadow-lg
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Logo Section */}
        <div className={`flex items-center h-19 px-4  border-b border-[#E8DFC9] ${collapsed ? 'justify-center' : 'justify-between'}`}>
          <div className={`flex items-center gap-2 ${collapsed ? 'justify-center' : ''}`}>
            <img
              src="/logo.png"
              className="w-10 h-10 object-contain"
              alt="Logo"
            />
            {!collapsed && (
              <span className="font-semibold text-[#6B4A2B]">Admin Panel</span>
            )}
          </div>
          
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 text-[#6B4A2B] hover:bg-[#F3ECE1] rounded-lg transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;

            return (
              <NavLink
                key={item.name}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-200 group
                ${
                  isActive
                    ? "bg-[#E6C79C] text-[#6B4A2B] shadow-sm"
                    : "text-[#2D2D2D] hover:bg-[#F3ECE1]"
                }
                ${collapsed ? "justify-center" : ""}
                `}
                title={collapsed ? item.name : ""}
              >
                <span className={isActive ? "text-[#6B4A2B]" : "text-gray-500 group-hover:text-[#6B4A2B] transition-colors"}>
                  {item.icon}
                </span>
                {!collapsed && <span className="font-medium">{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-3 border-t border-[#E8DFC9]">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full
            text-[#2D2D2D] hover:bg-[#F3ECE1] transition-all duration-200 group
            ${collapsed ? "justify-center" : ""}
            `}
            title={collapsed ? "Logout" : ""}
          >
            <LogOut size={20} className="text-gray-500 group-hover:text-[#6B4A2B] transition-colors" />
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#F8F5F0]">
        {/* TOP BAR */}
        <header className="bg-white/80 backdrop-blur-md border-b border-[#E8DFC9] px-6 py-3 shadow-sm">
          <div className="flex items-center justify-between">
            {/* Page Title (visible on desktop) */}
           
            {/* Search Bar - Optional */}
            

            {/* Right Section */}
            <div className="flex items-center gap-4 ml-auto">
             
              {/* Time & Date */}
              <div className="hidden sm:block text-right">
                <div className="text-sm font-semibold text-[#2D2D2D]">
                  {formattedTime}
                </div>
                <div className="text-xs text-gray-500">
                  {formattedDate}
                </div>
              </div>

              {/* User Profile */}
              <div className="flex items-center gap-3 bg-[#F8F5F0] border border-[#E8DFC9] px-4 py-1.5 rounded-xl hover:bg-[#F3ECE1] transition-colors cursor-pointer">
                <div className="w-8 h-8 bg-[#E6C79C] rounded-lg flex items-center justify-center">
                  <UserSquare className="text-[#6B4A2B]" size={18} />
                </div>
                <div className="hidden lg:block">
                  <div className="text-xs text-gray-500">
                    Welcome back
                  </div>
                  <div className="text-sm font-semibold text-[#2D2D2D]">
                    Admin User
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="bg-white rounded-xl shadow-sm border border-[#E8DFC9] p-4 md:p-6 min-h-full">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Page Title (visible on mobile) */}
      <div className="md:hidden fixed top-16 left-0 right-0 z-30 bg-[#F8F5F0] px-4 py-2 border-b border-[#E8DFC9]">
        <h1 className="text-lg font-semibold text-[#2D2D2D]">{currentPage}</h1>
      </div>

      {/* Mobile Content Spacer */}
      <div className="md:hidden h-28" />
    </div>
  );
};

export default DashboardLayout;