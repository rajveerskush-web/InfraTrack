import { DashboardShell } from "@/components/layout/DashboardShell"
import { ComplaintsList } from "@/components/dashboard/ComplaintsList"

export default function MyComplaintsPage() {
    return (
        <DashboardShell role="student">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">My Complaints</h1>
                <p className="text-muted-foreground mt-1">Track the status and history of your reported issues.</p>
            </div>

            <ComplaintsList isAdmin={false} />
        </DashboardShell>
    )
}
