
'use client'

import { useIsMobile } from "@/hooks/use-mobile"
import { BookOpen, Dumbbell, LayoutDashboard, ShieldCheck, Trophy, User } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { useEffect, useState } from "react"
import Loading from "@/app/loading"
import { getAppSettings } from "@/lib/data-service"
import type { AppSettings } from "@/lib/types"
import Image from "next/image"

const navItems = [
    { href: "/dashboard", label: "Painel", icon: LayoutDashboard },
    { href: "/library", label: "Biblioteca", icon: BookOpen },
    { href: "/challenges", label: "Desafios", icon: Trophy },
    { href: "/profile", label: "Perfil", icon: User },
]

const adminNavItem = { href: "/admin", label: "Admin", icon: ShieldCheck };

function Logo({ settings }: { settings: AppSettings | null }) {
    const showText = settings?.showLogoText ?? true;
    const logoUrl = settings?.logoUrl;

    return (
        <div className="flex items-center gap-2">
            {logoUrl ? (
                <Image src={logoUrl} alt="RunRead Logo" width={32} height={32} className="h-8 w-8" />
            ) : (
                <Dumbbell className="h-8 w-8 text-primary" />
            )}
            {showText && <h1 className="text-2xl font-bold font-headline">RunRead</h1>}
        </div>
    )
}

export function AppLayout({ children }: { children: React.ReactNode }) {
    const isMobile = useIsMobile()
    const pathname = usePathname()
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const [settings, setSettings] = useState<AppSettings | null>(null);
    const [settingsLoading, setSettingsLoading] = useState(true);

    useEffect(() => {
        if (!authLoading && !user) {
            router.replace('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        getAppSettings().then(s => {
            setSettings(s);
        }).finally(() => {
            setSettingsLoading(false);
        });
    }, []);

    const loading = authLoading || settingsLoading;

    if (loading || !user) {
        return <Loading />;
    }

    if (isMobile === undefined) {
        return <Loading />;
    }
    
    const currentNavItems = user?.adm ? [...navItems, adminNavItem] : navItems;


    if (isMobile) {
        return (
            <div className="flex flex-col min-h-screen">
                <main className="flex-1 pb-20">{children}</main>
                <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-10">
                    <div className="flex justify-around h-16 items-center">
                        {currentNavItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                            return (
                            <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-1", isActive ? "text-primary" : "text-muted-foreground")}>
                                <item.icon className="h-6 w-6" />
                                <span className="text-xs">{item.label}</span>
                            </Link>
                        )})}
                    </div>
                </nav>
            </div>
        )
    }

    return (
        <div className="flex min-h-screen">
            <aside className="fixed top-0 left-0 h-full w-64 bg-card border-r z-10 flex flex-col">
                <div className="p-6 flex items-center gap-2 border-b">
                    <Logo settings={settings} />
                </div>
                <nav className="flex-1 p-4">
                    <ul>
                        {currentNavItems.map((item) => {
                             const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                            return (
                                <li key={item.href}>
                                    <Link href={item.href} className={cn("flex items-center gap-3 p-3 rounded-lg transition-colors", isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted/50 text-foreground")}>
                                        <item.icon className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </aside>
            <main className="flex-1 ml-64">
                {children}
            </main>
        </div>
    )
}
