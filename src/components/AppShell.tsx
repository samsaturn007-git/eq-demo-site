'use client';

import { useApp } from '@/context/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { ToastContainer } from '@/components/Toast';
import { DemoModeBanner } from '@/components/DemoModeBanner';
import { KeyboardShortcuts } from '@/components/KeyboardShortcuts';
import { AIAssistant } from '@/components/AIAssistant';
import { CommandPalette } from '@/components/CommandPalette';
import { Login } from '@/components/pages/Login';
import { Dashboard } from '@/components/pages/Dashboard';
import { Products } from '@/components/pages/Products';
import { CreatorMatches } from '@/components/pages/CreatorMatches';
import { Campaigns } from '@/components/pages/Campaigns';
import { Conversations } from '@/components/pages/Conversations';
import { Analytics } from '@/components/pages/Analytics';
import { Settings } from '@/components/pages/Settings';
import { CreatorDashboard } from '@/components/pages/CreatorDashboard';
import { CreatorBriefs } from '@/components/pages/CreatorBriefs';
import { AIChat } from '@/components/ai-interface/AIChat';
import { SimpleLayout } from '@/components/mode-switcher/SimpleLayout';
import { ModeToggle } from '@/components/mode-switcher/ModeToggle';

export function AppShell() {
  const { currentPage, mode } = useApp();

  // Auth pages (no sidebar, no mode switching)
  if (currentPage === 'login') {
    return (
      <>
        <Login />
        <ToastContainer />
      </>
    );
  }


  // Simple Mode - AI-first full-screen chat
  if (mode === 'simple') {
    return (
      <>
        <SimpleLayout>
          <AIChat />
        </SimpleLayout>
        <ToastContainer />
        <KeyboardShortcuts />
      </>
    );
  }

  // Advanced Mode - Traditional dashboard
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <Products />;
      case 'creators':
        return <CreatorMatches />;
      case 'campaigns':
        return <Campaigns />;
      case 'conversations':
        return <Conversations />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      case 'creator-dashboard':
        return <CreatorDashboard />;
      case 'creator-opportunities':
        return <CreatorDashboard />;
      case 'creator-collaborations':
        return <CreatorDashboard />;
      case 'creator-briefs':
        return <CreatorBriefs />;
      case 'creator-earnings':
        return <CreatorDashboard />;
      case 'creator-profile':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {/* Skip to main content link for keyboard users */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      <div className="flex h-screen bg-bg-primary overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <DemoModeBanner />
          <TopBar />
          {/* Mode Toggle Bar */}
          <div className="flex items-center justify-end px-6 py-2 border-b border-border bg-bg-primary">
            <ModeToggle compact />
          </div>
          <main
            id="main-content"
            className="flex-1 overflow-y-auto bg-bg-primary"
            role="main"
            aria-label="Main content"
          >
            {renderPage()}
          </main>
        </div>
        <ToastContainer />
        <KeyboardShortcuts />
        <AIAssistant />
        <CommandPalette />
      </div>
    </>
  );
}
