
"use client";

import React from 'react';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import UserMenu from './UserMenu';
import Link from 'next/link';
import { Bot } from 'lucide-react';

export default function Header() {
  const { isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur md:px-6">
      <SidebarTrigger className="md:hidden" />
      
      {/* Mobile title, shown when sidebar is not persistent */}
      {isMobile && (
         <Link href="/dashboard/therapy" className="flex items-center gap-2 text-lg font-semibold md:hidden">
            <Bot className="h-6 w-6 text-primary" />
            <span className="sr-only">TheraTalk</span>
         </Link>
      )}

      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {/* Optional: Search bar or other header elements can go here */}
        <UserMenu />
      </div>
    </header>
  );
}
