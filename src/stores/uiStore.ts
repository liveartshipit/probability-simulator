import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  isHelpDrawerOpen: boolean;
  isMobileMenuOpen: boolean;
  
  toggleSidebar: () => void;
  toggleHelpDrawer: () => void;
  toggleMobileMenu: () => void;
  setHelpDrawerOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  isHelpDrawerOpen: false,
  isMobileMenuOpen: false,
  
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleHelpDrawer: () => set((state) => ({ isHelpDrawerOpen: !state.isHelpDrawerOpen })),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setHelpDrawerOpen: (open) => set({ isHelpDrawerOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));
