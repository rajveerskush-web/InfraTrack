"use client"

import { Button } from "@/components/ui/button"
import { Bell, User } from "lucide-react"
import { useAuth } from "@/context/AuthContext"

export function Navbar() {
    const { userData } = useAuth()
    const { name, role } = userData || {}

    return (
        <header className="h-16 border-b bg-card flex items-center px-6 justify-between sticky top-0 z-10">
            <div className="font-medium text-lg text-muted-foreground">
                Welcome back, <span className="text-foreground font-semibold">{name || "User"}</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium leading-none">{name || "Loading..."}</p>
                        <p className="text-xs text-muted-foreground capitalize">{role || "..."}</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center border">
                        <User className="w-5 h-5 text-muted-foreground" />
                    </div>
                </div>
            </div>
        </header>
    )
}
