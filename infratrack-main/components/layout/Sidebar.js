"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    PlusCircle,
    ListTodo,
    History,
    Settings,
    ShieldAlert,
    BarChart,
    LogOut,
    Users
} from "lucide-react"

const studentLinks = [
    { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { name: "Report Issue", href: "/student/report", icon: PlusCircle },
    { name: "My Complaints", href: "/student/complaints", icon: ListTodo },
]

const adminLinks = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "All Complaints", href: "/admin/complaints", icon: ShieldAlert },
    { name: "Stats", href: "/admin/stats", icon: BarChart },
]

import Image from "next/image"

export function Sidebar({ role = "student" }) {
    const pathname = usePathname()
    const links = role === "admin" ? adminLinks : studentLinks

    return (
        <div className="flex flex-col h-full bg-card border-r w-64">
            <div className="p-6 border-b flex items-center gap-3">
                <div className="relative w-8 h-8">
                    <Image src="/logo.png" alt="InfraTrack" fill className="object-contain" />
                </div>
                <span className="font-bold text-lg tracking-tight">InfraTrack</span>
            </div>

            <div className="flex-1 py-6 px-3 space-y-1">
                {links.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ease-in-out",
                                isActive
                                    ? "bg-primary/10 text-primary translate-x-1 font-semibold"
                                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:translate-x-1"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {link.name}
                        </Link>
                    )
                })}
            </div>

            <div className="p-4 border-t">
                <Link
                    href="/auth/login"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </Link>
            </div>
        </div>
    )
}
