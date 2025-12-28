'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Cog,
  LayoutDashboard,
  LogOut,
  PiggyBank,
  ReceiptText,
  Tags,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { AppLogo } from './app-logo';
import { userProfile } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from './ui/separator';
import { useTranslation } from '@/hooks/use-translation';

export function AppSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: t('sidebar.dashboard') },
    { href: '/expenses', icon: ReceiptText, label: t('sidebar.expenses') },
    { href: '/reports', icon: BarChart3, label: t('sidebar.reports') },
    { href: '/budgets', icon: PiggyBank, label: t('sidebar.budgets') },
    { href: '/categories', icon: Tags, label: t('sidebar.categories') },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <AppLogo className="w-8 h-8 text-primary" />
          <span className="text-xl font-semibold tracking-tighter">expenseIQ</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/profile">
              <SidebarMenuButton isActive={pathname === '/profile'} tooltip={t('sidebar.profile')}>
                <Cog />
                <span>{t('sidebar.profile')}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 p-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} data-ai-hint="user avatar" />
                <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm overflow-hidden">
                <span className="font-medium truncate">{userProfile.name}</span>
                <span className="text-muted-foreground truncate">{userProfile.email}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/login">
              <SidebarMenuButton tooltip={t('sidebar.logout')}>
                <LogOut />
                <span>{t('sidebar.logout')}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
