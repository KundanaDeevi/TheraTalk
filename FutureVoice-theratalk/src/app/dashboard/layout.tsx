
"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import Header from '@/components/layout/Header';
import { Briefcase, MessageSquare, Bot, Loader2, Voicemail } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/dashboard/therapy" className="flex items-center gap-2 text-xl font-semibold">
            <Bot className="h-7 w-7 text-primary" />
            <span className="text-foreground">TheraTalk</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              {/* <Link href="/dashboard/career" legacyBehavior passHref>
                <SidebarMenuButton className="group-data-[collapsible=icon]:justify-center">
                  <Briefcase />
                  <span className="group-data-[collapsible=icon]:hidden">Career Pathing</span>
                </SidebarMenuButton>
              </Link> */}
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/therapy" legacyBehavior passHref>
                <SidebarMenuButton className="group-data-[collapsible=icon]:justify-center">
                  <MessageSquare />
                  <span className="group-data-[collapsible=icon]:hidden">AI Therapy</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/dashboard/voice-assistant" legacyBehavior passHref>
                <SidebarMenuButton className="group-data-[collapsible=icon]:justify-center">
                  <Voicemail />
                  <span className="group-data-[collapsible=icon]:hidden">Voice Assistant</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
