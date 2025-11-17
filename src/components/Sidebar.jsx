import React, { useState, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sparkles, User, LogOut, Home, PieChart, MessageSquare, TrendingUp } from "lucide-react";

const SidebarContext = createContext(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider");
  return context;
};

export const SidebarProvider = ({ children, open: openProp, setOpen: setOpenProp, animate = true }) => {
  const [openState, setOpenState] = useState(false);
  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;
  return <SidebarContext.Provider value={{ open, setOpen, animate }}>{children}</SidebarContext.Provider>;
};

export const Sidebar = ({ children, open, setOpen, animate, onNavigate }) => (
  <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
    {React.cloneElement(children, { onNavigate })}
  </SidebarProvider>
);

export const SidebarBody = (props) => (
  <>
    <DesktopSidebar {...props} />
    <MobileSidebar {...props} />
  </>
);

export const DesktopSidebar = ({ className, children, ...props }) => {
  const { open, setOpen, animate } = useSidebar();
  return (
    <motion.div
      className={`h-screen px-4 py-4 hidden md:flex md:flex-col bg-white border-r border-gray-200 shrink-0 sticky top-0 ${className || ''}`}
      animate={{ width: animate ? (open ? "300px" : "80px") : "300px" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

export const MobileSidebar = ({ className, children, ...props }) => {
  const { open, setOpen } = useSidebar();
  return (
    <>
      <div className={`h-16 px-4 flex flex-row md:hidden items-center justify-between bg-white border-b border-gray-200 w-full sticky top-0 z-40 ${className || ''}`} {...props}>
        <div className="flex items-center gap-2 text-black">
          <div className="w-8 h-8 bg-gradient-to-br from-[#074C3C] to-[#16A085] rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          
          <span className="font-bold text-lg">Sunio</span>
        </div>
        <div onClick={() => setOpen(!open)} className="p-2 rounded-xl bg-gray-100 cursor-pointer">
          <Menu className="text-black h-5 w-5" />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed h-full w-full inset-0 bg-white p-6 z-[100] flex flex-col justify-between md:hidden ${className || ''}`}
          >
            <div onClick={() => setOpen(false)} className="absolute right-6 top-6 p-2 rounded-xl bg-gray-100 cursor-pointer">
              <X className="h-5 w-5 text-black" />
            </div>
            <div className="relative z-10 h-full">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const SidebarLink = ({ label, icon, onClick, isActive }) => {
  const { open, animate, setOpen } = useSidebar();
  const handleClick = () => {
    if (onClick) onClick();
    if (window.innerWidth < 768) setOpen(false);
  };
  return (
    <div 
      onClick={handleClick} 
      className={`flex items-center gap-4 py-3.5 px-3 rounded-xl cursor-pointer transition-colors ${
        isActive 
          ? 'bg-[#074C3C] text-white' 
          : 'hover:bg-gray-100 text-gray-700 hover:text-black'
      }`}
    >
      <div>{icon}</div>
      <motion.span
        animate={{ display: animate ? (open ? "inline-block" : "none") : "inline-block", opacity: animate ? (open ? 1 : 0) : 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="text-sm font-medium"
      >
        {label}
      </motion.span>
    </div>
  );
};

const MainSidebar = ({ onNavigate, currentPage }) => {
  const navigationLinks = [
    { label: "Home", icon: <Home className="w-5 h-5" />, page: "home" },
    { label: "Portfolio", icon: <PieChart className="w-5 h-5" />, page: "portfolio" },
    { label: "Profile", icon: <User className="w-5 h-5" />, page: "profile" },
    { label: "AI Chat", icon: <MessageSquare className="w-5 h-5" />, page: "chat" },
    { label: "Trading", icon: <TrendingUp className="w-5 h-5" />, page: "trading" },
  ];

  return (
    <Sidebar>
      <SidebarBody>
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-4 mb-10 pt-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#074C3C] to-[#16A085] rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <motion.div animate={{ opacity: 1 }}>
              <h1 className="text-2xl font-bold text-black">Sunio</h1>
            </motion.div>
          </div>
          <nav className="flex-1 space-y-2 overflow-y-auto">
            {navigationLinks.map((link, i) => (
              <SidebarLink 
                key={i} 
                label={link.label}
                icon={link.icon}
                isActive={currentPage === link.page}
                onClick={() => onNavigate(link.page)}
              />
            ))}
          </nav>
          <div className="mt-auto pt-4 border-t border-gray-200">
            <SidebarLink 
              label="Logout" 
              icon={<LogOut className="w-5 h-5" />} 
              onClick={() => console.log('Logout clicked')}
            />
          </div>
        </div>
      </SidebarBody>
    </Sidebar>
  );
};

export default MainSidebar;
