"use client"

import { DashboardShell } from "@/components/layout/DashboardShell"
import { DashboardStats } from "@/components/dashboard/DashboardStats"
import { RecentComplaints } from "@/components/dashboard/RecentComplaints"
import { NotificationPanel } from "@/components/dashboard/NotificationPanel"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"
import { useComplaints } from "@/context/ComplaintContext"
import { useAuth } from "@/context/AuthContext"

export default function StudentDashboard() {
    const { complaints, loading } = useComplaints()
    const { currentUser } = useAuth()

    // Filter complaints for the current student
    const studentComplaints = complaints.filter(c => c.userId === currentUser?.uid || c.userEmail === currentUser?.email)

    if (loading) {
        return (
            <DashboardShell role="student">
                <div className="flex items-center justify-center h-full">Loading...</div>
            </DashboardShell>
        )
    }

    return (
        <DashboardShell role="student">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <Button asChild>
                    <Link href="/student/report">
                        <Plus className="mr-2 h-4 w-4" /> Report New Issue
                    </Link>
                </Button>
            </div>

            <DashboardStats complaints={studentComplaints} />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <RecentComplaints complaints={studentComplaints} />

                {/* Notification Panel */}
                <NotificationPanel complaints={studentComplaints} />
            </div>
        </DashboardShell>
    )
}
