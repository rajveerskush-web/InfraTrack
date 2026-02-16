"use client"

import { Sidebar } from "./Sidebar"
import { Navbar } from "./Navbar"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export function DashboardShell({ children, role = "student" }) {
    const { currentUser, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !currentUser) {
            router.push("/auth/login")
        }
    }, [currentUser, loading, router])

    if (loading) {
        return <div className="flex h-screen items-center justify-center">Loading...</div>
    }

    if (!currentUser) {
        return null // Don't render anything while redirecting
    }

    return (
        <div className="flex h-screen overflow-hidden bg-secondary/10">
            {/* Sidebar - Hidden on mobile for now, can add mobile toggle later */}
            <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
                <Sidebar role={role} />
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 flex flex-col h-full overflow-hidden">
                <Navbar />
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                    <div className="max-w-7xl mx-auto space-y-6">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
