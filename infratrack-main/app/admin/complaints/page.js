import { DashboardShell } from "@/components/layout/DashboardShell"
import { ComplaintsList } from "@/components/dashboard/ComplaintsList"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function AllComplaintsPage() {
    return (
        <DashboardShell role="admin">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">All Complaints</h1>
                    <p className="text-muted-foreground mt-1">Manage and resolve reported campus issues.</p>
                </div>
            </div>

            <ComplaintsList isAdmin={true} />
        </DashboardShell>
    )
}
