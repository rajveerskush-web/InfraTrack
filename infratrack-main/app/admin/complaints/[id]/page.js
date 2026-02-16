"use client"

import { useState, useEffect } from "react"
import { useComplaints } from "@/context/ComplaintContext"
import { DashboardShell } from "@/components/layout/DashboardShell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
    ArrowLeft,
    Clock,
    MapPin,
    User,
    Mail,
    Phone,
    Tag,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    MessageSquare,
    UserCheck,
    Flag,
    Star
} from "lucide-react"

function getStatusColor(status) {
    switch (status?.toLowerCase()) {
        case "resolved": return "bg-green-100 text-green-700 border-green-200"
        case "rejected": return "bg-red-100 text-red-700 border-red-200"
        case "in progress": return "bg-blue-100 text-blue-700 border-blue-200"
        default: return "bg-yellow-100 text-yellow-700 border-yellow-200"
    }
}

function getPriorityColor(priority) {
    switch (priority?.toLowerCase()) {
        case "critical": return "bg-red-500 text-white border-red-600"
        case "high": return "bg-orange-500 text-white border-orange-600"
        case "medium": return "bg-yellow-500 text-white border-yellow-600"
        case "low": return "bg-green-500 text-white border-green-600"
        default: return "bg-gray-500 text-white border-gray-600"
    }
}

export default function AdminComplaintDetailsPage() {
    const params = useParams()
    const id = params?.id
    const { getComplaint, updateStatus, updatePriority, addComment, addTimelineEvent, loading } = useComplaints()
    const complaint = getComplaint(id)

    const [selectedStatus, setSelectedStatus] = useState("")
    const [notes, setNotes] = useState("")
    const [selectedPriority, setSelectedPriority] = useState("")
    const [newComment, setNewComment] = useState("")
    const [timelineTitle, setTimelineTitle] = useState("")
    const [timelineDesc, setTimelineDesc] = useState("")
    const [timelineStage, setTimelineStage] = useState("Update") // Default
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (complaint) {
            setSelectedStatus(complaint.status)
            setSelectedPriority(complaint.priority || "Medium")
        }
    }, [complaint])

    if (loading) {
        return (
            <DashboardShell role="admin">
                <div className="flex flex-col items-center justify-center min-h-[400px]">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-muted-foreground">Loading complaint details...</p>
                </div>
            </DashboardShell>
        )
    }

    if (!complaint) {
        return (
            <DashboardShell role="admin">
                <div className="flex flex-col items-center justify-center min-h-[400px]">
                    <AlertTriangle className="w-16 h-16 text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Complaint Not Found</h2>
                    <p className="text-muted-foreground mb-4">The complaint with ID {id} could not be found.</p>
                    <Button asChild>
                        <Link href="/admin/complaints">Back to All Complaints</Link>
                    </Button>
                </div>
            </DashboardShell>
        )
    }

    const handleStatusUpdate = async () => {
        if (!selectedStatus) return

        // Validation
        if (selectedStatus === "Rejected" && !notes.trim()) {
            alert("Please provide a reason for rejection")
            return
        }

        setIsSubmitting(true)
        await new Promise(resolve => setTimeout(resolve, 500))

        updateStatus(id, selectedStatus, notes)
        setNotes("")
        setIsSubmitting(false)
        alert(`Complaint status updated to: ${selectedStatus}`)
    }

    const handlePriorityChange = async (newPriority) => {
        setSelectedPriority(newPriority)
        await new Promise(resolve => setTimeout(resolve, 300))
        updatePriority(id, newPriority)
    }

    const handleAddTimelineEvent = async () => {
        if (!timelineTitle.trim() || !timelineDesc.trim()) return
        setIsSubmitting(true)
        await new Promise(resolve => setTimeout(resolve, 300))
        addTimelineEvent(id, { title: timelineTitle, description: timelineDesc, stage: timelineStage })
        setTimelineTitle("")
        setTimelineDesc("")
        setTimelineStage("Update")
        setIsSubmitting(false)
    }

    const handleAddComment = async () => {
        if (!newComment.trim()) return
        setIsSubmitting(true)
        await new Promise(resolve => setTimeout(resolve, 300))
        addComment(id, "Admin", newComment)
        setNewComment("")
        setIsSubmitting(false)
    }

    return (
        <DashboardShell role="admin">
            {/* Header */}
            <div className="mb-6">
                <Button variant="ghost" className="pl-0 hover:pl-0 hover:bg-transparent mb-3" asChild>
                    <Link href="/admin/complaints" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to All Complaints
                    </Link>
                </Button>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-1">{complaint.title}</h1>
                        <p className="text-muted-foreground">Complaint ID: <span className="font-mono font-semibold">{complaint.id}</span></p>
                    </div>
                    <Badge className={`${getStatusColor(complaint.status)} text-sm px-4 py-1.5 border`}>
                        {complaint.status}
                    </Badge>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Details & Management */}
                <div className="lg:col-span-2 space-y-6">
                    {/* User Feedback (if any) */}
                    {complaint.feedback && (
                        <Card className="border-green-200 bg-green-50/30">
                            <CardHeader className="pb-3 border-b border-green-100">
                                <CardTitle className="text-base font-semibold flex items-center gap-2 text-green-800">
                                    <Star className="w-5 h-5 fill-green-600 text-green-600" />
                                    User Feedback
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-3">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-5 h-5 ${star <= complaint.feedback.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                                        />
                                    ))}
                                    <span className="ml-2 text-sm font-semibold text-green-800">
                                        {complaint.feedback.rating}/5
                                    </span>
                                </div>
                                {complaint.feedback.comment && (
                                    <div className="bg-white/50 p-3 rounded-md border border-green-100">
                                        <p className="text-sm text-green-900 italic">"{complaint.feedback.comment}"</p>
                                    </div>
                                )}
                                <div className="text-xs text-green-600 font-medium">
                                    Submitted on {complaint.feedback.date}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Reporter Information */}
                    <Card>
                        <CardHeader className="pb-3 border-b bg-muted/20">
                            <CardTitle className="text-base font-semibold flex items-center gap-2">
                                <User className="w-4 h-4 text-primary" />
                                Reporter Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Name</span>
                                <p className="font-medium mt-0.5">{complaint.reportedBy}</p>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Student ID</span>
                                <p className="font-medium mt-0.5">{complaint.studentId}</p>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1">
                                    <Mail className="w-3 h-3" /> Email
                                </span>
                                <p className="font-medium mt-0.5 text-sm">{complaint.email}</p>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1">
                                    <Phone className="w-3 h-3" /> Phone
                                </span>
                                <p className="font-medium mt-0.5">{complaint.phone}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Complaint Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Issue Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-muted-foreground mb-1">Category</h4>
                                    <div className="flex items-center gap-2">
                                        <Tag className="w-4 h-4 text-primary" />
                                        <span className="inline-block px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-bold uppercase">
                                            {complaint.category}
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-muted-foreground mb-1">Location</h4>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-primary" />
                                        <span className="text-sm">
                                            {typeof complaint.location === 'object'
                                                ? `${complaint.location?.building || ''} ${complaint.location?.floor ? `, ${complaint.location.floor}` : ''} ${complaint.location?.room ? `, ${complaint.location.room}` : ''}`
                                                : complaint.location}
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-muted-foreground mb-1">Date Reported</h4>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-primary" />
                                        <span className="text-sm">{complaint.date}</span>
                                    </div>
                                </div>

                            </div>

                            <div className="pt-4 border-t">
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Description</h4>
                                <p className="text-sm leading-relaxed">{complaint.description}</p>
                            </div>

                            {complaint.images && complaint.images.length > 0 && (
                                <div className="pt-4 border-t">
                                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">Attachments</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {complaint.images.map((img, idx) => (
                                            <img
                                                key={idx}
                                                src={img}
                                                alt={`Attachment ${idx + 1}`}
                                                className="rounded-md border w-full object-cover aspect-video"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Priority Management */}
                    <Card className="border-orange-200 bg-orange-50/30">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Flag className="w-5 h-5 text-orange-600" />
                                Priority Level
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap items-center gap-3">
                                <Label className="text-sm font-medium">Set Priority:</Label>
                                <Select value={selectedPriority} onValueChange={handlePriorityChange} disabled={complaint.status === 'Resolved'}>
                                    <SelectTrigger className="w-[140px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Low">Low</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="High">High</SelectItem>
                                        <SelectItem value="Critical">Critical</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Badge className={`${getPriorityColor(selectedPriority)} border`}>
                                    {selectedPriority}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Status Management */}
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                                Status Management
                            </CardTitle>
                            <CardDescription>Update the complaint status and add notes</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="status">Change Status</Label>
                                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                    <SelectTrigger id="status">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                        <SelectItem value="In Progress">In Progress</SelectItem>
                                        <SelectItem value="Resolved">Resolved</SelectItem>
                                        <SelectItem value="Rejected">Rejected</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>



                            {selectedStatus === "Resolved" && (
                                <div className="space-y-2 p-4 bg-green-50 rounded-md border border-green-200 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <Label htmlFor="notes" className="text-green-900">Resolution Notes</Label>
                                    <Textarea
                                        id="notes"
                                        placeholder="Explain how the issue was resolved..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="bg-white min-h-[80px]"
                                    />
                                </div>
                            )}

                            {selectedStatus === "Rejected" && (
                                <div className="space-y-2 p-4 bg-red-50 rounded-md border border-red-200 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <Label htmlFor="reason" className="text-red-900">Rejection Reason (Required)</Label>
                                    <Textarea
                                        id="reason"
                                        placeholder="e.g., Duplicate complaint, insufficient information..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="bg-white min-h-[80px]"
                                    />
                                </div>
                            )}
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full sm:w-auto"
                                disabled={isSubmitting || !selectedStatus}
                                onClick={handleStatusUpdate}
                            >
                                {isSubmitting ? "Updating..." : "Update Status"}
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Comments Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-primary" />
                                Comments & Notes
                            </CardTitle>
                            <CardDescription>Internal communication and updates</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Existing Comments */}
                            {complaint.comments && complaint.comments.length > 0 && (
                                <div className="space-y-3 pb-4 border-b">
                                    {complaint.comments.map((comment, idx) => (
                                        <div key={idx} className="bg-muted/50 rounded-lg p-3 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-sm">{comment.author}</span>
                                                <span className="text-xs text-muted-foreground">{comment.date}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{comment.text}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Add New Comment */}
                            <div className="space-y-2">
                                <Label htmlFor="newComment">Add Comment</Label>
                                <Textarea
                                    id="newComment"
                                    placeholder="Add internal notes or updates..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    className="min-h-[80px]"
                                    disabled={complaint.status === 'Resolved'}
                                />
                                <Button
                                    onClick={handleAddComment}
                                    disabled={isSubmitting || !newComment.trim() || complaint.status === 'Resolved'}
                                    size="sm"
                                >
                                    {isSubmitting ? "Adding..." : "Add Comment"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Timeline */}
                <div className="space-y-4">
                    {/* Manual Timeline Update */}
                    <Card className="border-blue-200 bg-blue-50/30">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Clock className="w-5 h-5 text-blue-600" />
                                Update Timeline
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {complaint.status === 'Resolved' && (
                                <div className="bg-yellow-50 text-yellow-800 text-xs p-2 rounded border border-yellow-200 mb-2">
                                    Timeline is locked because the complaint is Resolved.
                                </div>
                            )}
                            <div className="space-y-1">
                                <Label htmlFor="timelineStage" className="text-xs font-semibold uppercase text-muted-foreground">Stage</Label>
                                <Select value={timelineStage} onValueChange={setTimelineStage} disabled={complaint.status === 'Resolved'}>
                                    <SelectTrigger id="timelineStage" className="bg-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Update">General Update</SelectItem>
                                        <SelectItem value="Investigation">Investigation</SelectItem>
                                        <SelectItem value="Work in Progress">Work in Progress</SelectItem>
                                        <SelectItem value="Parts Ordered">Parts Ordered</SelectItem>
                                        <SelectItem value="Testing">Testing & Verification</SelectItem>
                                        <SelectItem value="Final Review">Final Review</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="timelineTitle" className="text-xs font-semibold uppercase text-muted-foreground">Event Title</Label>
                                <Input
                                    id="timelineTitle"
                                    placeholder="e.g. Technician Arrived"
                                    value={timelineTitle}
                                    onChange={(e) => setTimelineTitle(e.target.value)}
                                    className="bg-white"
                                    disabled={complaint.status === 'Resolved'}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="timelineDesc" className="text-xs font-semibold uppercase text-muted-foreground">Description</Label>
                                <Textarea
                                    id="timelineDesc"
                                    placeholder="Describe the activity..."
                                    value={timelineDesc}
                                    onChange={(e) => setTimelineDesc(e.target.value)}
                                    className="bg-white min-h-[80px]"
                                    disabled={complaint.status === 'Resolved'}
                                />
                            </div>
                            <Button
                                size="sm"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                onClick={handleAddTimelineEvent}
                                disabled={isSubmitting || !timelineTitle.trim() || !timelineDesc.trim() || complaint.status === 'Resolved'}
                            >
                                {isSubmitting ? "Adding..." : "Add Timeline Entry"}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Clock className="w-5 h-5 text-primary" />
                                Activity Timeline
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative border-l-2 border-muted ml-3 space-y-6 pb-2">
                                {complaint.timeline && complaint.timeline.map((item, index) => (
                                    <div key={index} className="relative pl-6">
                                        <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-background border-primary bg-primary" />
                                        <div className="flex flex-col mb-1">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-sm font-semibold">{item.title}</h4>
                                                {item.stage && (
                                                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-5">
                                                        {item.stage}
                                                    </Badge>
                                                )}
                                            </div>
                                            <span className="text-xs text-muted-foreground font-mono">{item.date}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardShell>
    )
}
