"use client"

import { useState } from "react"
import { useComplaints } from "@/context/ComplaintContext"
import { DashboardShell } from "@/components/layout/DashboardShell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Clock, CheckCircle, MapPin, Star, AlertTriangle } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

export default function ComplaintTimelinePage() {
    const params = useParams()
    const id = params?.id
    const { getComplaint, submitFeedback, loading } = useComplaints()
    const complaint = getComplaint(id)

    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState("")
    const [hoverRating, setHoverRating] = useState(0)
    const [isSubmitting, setIsSubmitting] = useState(false)

    if (loading) {
        return (
            <DashboardShell role="student">
                <div className="flex flex-col items-center justify-center min-h-[400px]">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </DashboardShell>
        )
    }

    if (!complaint) {
        return (
            <DashboardShell role="student">
                <div className="flex flex-col items-center justify-center min-h-[400px]">
                    <AlertTriangle className="w-16 h-16 text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Complaint Not Found</h2>
                    <Button asChild>
                        <Link href="/student/complaints">Back to Complaints</Link>
                    </Button>
                </div>
            </DashboardShell>
        )
    }

    const handleSubmitFeedback = async () => {
        if (rating === 0) {
            alert("Please select a star rating")
            return
        }

        setIsSubmitting(true)
        try {
            await new Promise(resolve => setTimeout(resolve, 800)) // Simulate network
            await submitFeedback(id, { rating, comment, date: new Date().toISOString().split('T')[0] })
        } catch (error) {
            alert("Failed to submit feedback. Please try again.")
            console.error(error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <DashboardShell role="student">
            <div className="mb-6">
                <Button variant="ghost" className="pl-0 hover:pl-0 hover:bg-transparent mb-2" asChild>
                    <Link href="/student/complaints" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Complaints
                    </Link>
                </Button>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Timeline & Activity</h1>
                        <p className="text-muted-foreground">Tracking status for <span className="font-mono text-foreground">{id}</span></p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${complaint.status === 'Resolved' ? 'bg-green-100 text-green-700 border-green-200' :
                            complaint.status === 'Rejected' ? 'bg-red-100 text-red-700 border-red-200' :
                                'bg-blue-100 text-blue-700 border-blue-200'
                            }`}>
                            {complaint.status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Timeline Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Feedback Section - Only if Resolved */}
                    {complaint.status === 'Resolved' && (
                        complaint.feedback ? (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center space-y-2">
                                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                                <h3 className="text-lg font-bold text-green-900">Feedback Submitted</h3>
                                <div className="flex justify-center gap-1 mb-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className={`w-5 h-5 ${star <= complaint.feedback.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                                    ))}
                                </div>
                                <p className="text-green-800 italic">"{complaint.feedback.comment}"</p>
                            </div>
                        ) : (
                            <Card className="border-primary/20 bg-primary/5">
                                <CardHeader>
                                    <CardTitle>Rate Resolution Experience</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex flex-col items-center gap-2 mb-4">
                                        <Label className="text-muted-foreground">How satisfied are you with the resolution?</Label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setRating(star)}
                                                    onMouseEnter={() => setHoverRating(star)}
                                                    onMouseLeave={() => setHoverRating(0)}
                                                    className="transition-transform hover:scale-110 focus:outline-none"
                                                >
                                                    <Star
                                                        className={`w-8 h-8 ${star <= (hoverRating || rating) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="feedback">Additional Comments (Optional)</Label>
                                        <Textarea
                                            id="feedback"
                                            placeholder="Thank you for fixing it quickly..."
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            className="bg-white"
                                        />
                                    </div>
                                    <Button
                                        className="w-full"
                                        onClick={handleSubmitFeedback}
                                        disabled={isSubmitting || rating === 0}
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit Feedback"}
                                    </Button>
                                </CardContent>
                            </Card>
                        )
                    )}

                    <div className="bg-card border rounded-lg p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" />
                            Progress History
                        </h3>

                        <div className="relative border-l-2 border-muted ml-3 space-y-8 pb-2">
                            {complaint.timeline && complaint.timeline.map((item, index) => (
                                <div key={index} className="relative pl-8">
                                    <span className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-background ${item.status === 'done' ? 'border-primary bg-primary' : 'border-muted'}`} />
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-base font-semibold text-foreground">
                                                {item.title}
                                            </h4>
                                            {item.stage && (
                                                <Badge variant="outline" className="text-[10px] px-2 py-0 h-5">
                                                    {item.stage}
                                                </Badge>
                                            )}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-mono">{item.date}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Details Column */}
                <div className="space-y-6">
                    <div className="bg-card border rounded-lg p-6 shadow-sm space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Complaint Details</h3>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Issue</span>
                            <p className="font-medium">{complaint.title}</p>
                        </div>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Location</span>
                            <div className="flex items-start gap-2 mt-1">
                                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                                <p className="text-sm">
                                    {typeof complaint.location === 'object'
                                        ? `${complaint.location?.building || ''} ${complaint.location?.floor ? `, ${complaint.location.floor}` : ''} ${complaint.location?.room ? `, ${complaint.location.room}` : ''}`
                                        : complaint.location}
                                </p>
                            </div>
                        </div>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Category</span>
                            <p className="text-sm capitalize mt-1">{complaint.category}</p>
                        </div>

                        <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Description</span>
                            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                {complaint.description}
                            </p>
                        </div>
                    </div>

                    <div className="bg-card border rounded-lg p-6 shadow-sm">
                        <h3 className="font-semibold text-lg border-b pb-2 mb-4">Attachments</h3>
                        {complaint.images && complaint.images.length > 0 ? (
                            <div className="grid grid-cols-1 gap-2">
                                {complaint.images.map((img, idx) => (
                                    <img key={idx} src={img} alt="Evidence" className="rounded-md border w-full object-cover aspect-video" />
                                ))}
                            </div>
                        ) : (
                            <div className="aspect-video bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                                <span className="text-xs">No image uploaded</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardShell>
    )
}
