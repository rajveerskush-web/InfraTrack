"use client"

import { DashboardShell } from "@/components/layout/DashboardShell"
import { AdminRecentActivity } from "@/components/dashboard/AdminRecentActivity"
import { AdminDashboardStats } from "@/components/dashboard/AdminDashboardStats"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useComplaints } from "@/context/ComplaintContext"

export default function AdminDashboard() {
    const { complaints, loading } = useComplaints()

    if (loading) {
        return (
            <DashboardShell role="admin">
                <div className="flex items-center justify-center h-full">Loading...</div>
            </DashboardShell>
        )
    }

    // Sort complaints if not already sorted (context does it but good to be safe or if we need different sort)
    // Context already sorts by createdAt desc.

    return (
        <DashboardShell role="admin">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Authority Dashboard</h2>
                
            </div>

            {/* Dashboard Stats */}
            <div className="mb-6">
                <AdminDashboardStats complaints={complaints} />
            </div>

            {/* Recent Activity Feed */}
            <div className="mb-6">
                <AdminRecentActivity complaints={complaints} />
            </div>


            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-7">
                    <CardHeader>
                        <CardTitle>Priority Action Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-muted-foreground text-sm">
                            {/* We could filter high priority pending items here */}
                            {complaints.filter(c => c.priority === 'Critical' || c.priority === 'High' && c.status === 'Pending').length > 0 ? (
                                <ul className="list-disc pl-5 space-y-1">
                                    {complaints.filter(c => (c.priority === 'Critical' || c.priority === 'High') && c.status === "Pending").map(c => (
                                        <li key={c.id}>
                                            <span className="font-bold">[{c.priority}]</span> {c.title} - {c.location?.building}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No critical pending items.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    )
}
