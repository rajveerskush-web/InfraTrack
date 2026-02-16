"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { User, Shield } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { doc, getDoc } from "firebase/firestore"
import { db, auth } from "@/lib/firebase" // Ensure you have auth exported from lib/firebase if not present, checking imports
import { signOut } from "firebase/auth"

export function LoginForm() {
    const router = useRouter()
    const { login } = useAuth()
    const [role, setRole] = useState("student") // student | faculty
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()
        setError("")

        const username = e.target.email.value.trim()
        if (!username) return

        let email = username
        if (!email.includes("@")) {
            email = `${username}@iilm.edu`
        }

        console.log("Logging in with:", email)

        setLoading(true)
        try {
            const userCredential = await login(email, e.target.password.value)
            const uid = userCredential.user.uid

            // Verify Role
            const userDoc = await getDoc(doc(db, "users", uid))

            if (userDoc.exists()) {
                const userData = userDoc.data()
                const userRole = userData.role

                if (userRole === "student" && role !== "student") {
                    await signOut(auth)
                    setError("Unauthorized: You are a student, please login as Student.")
                    setLoading(false)
                    return
                }

                if (userRole === "faculty" && role !== "faculty") {
                    await signOut(auth)
                    setError("Unauthorized: You are an admin, please login as Faculty.")
                    setLoading(false)
                    return
                }

                if (role === "student") {
                    router.push("/student/dashboard")
                } else {
                    router.push("/admin/dashboard")
                }
            } else {
                // Handle edge case where user is in Auth but not Firestore (unexpected)
                if (role === "student") {
                    router.push("/student/dashboard")
                } else {
                    router.push("/admin/dashboard")
                }
            }
        } catch (err) {
            console.error("Login failed", err)
            setError("Failed to sign in. Please check your credentials.")
        }
        setLoading(false)
    }

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg border-t-4 border-t-primary">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Welcome Back</CardTitle>
                <CardDescription className="text-center">
                    Enter your credentials to access the portal
                </CardDescription>
            </CardHeader>
            <CardContent>
                {/* Role Toggles */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <button
                        type="button"
                        onClick={() => setRole("student")}
                        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${role === "student"
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-muted hover:border-muted-foreground/50 text-muted-foreground"
                            }`}
                    >
                        <User className="w-6 h-6 mb-2" />
                        <span className="text-sm font-semibold">Student / Staff</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole("faculty")}
                        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${role === "faculty"
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-muted hover:border-muted-foreground/50 text-muted-foreground"
                            }`}
                    >
                        <Shield className="w-6 h-6 mb-2" />
                        <span className="text-sm font-semibold">Faculty</span>
                    </button>
                </div>

                {error && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md mb-4 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email / User ID</Label>
                        <div className="flex rounded-md shadow-sm">
                            <Input
                                id="email"
                                type="text"
                                placeholder="username"
                                className="rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0 border-r-0"
                                required
                                onChange={(e) => {
                                    if (e.target.value.includes("@")) {
                                        alert("Please enter only the username part (e.g., 'john.doe'). The '@iilm.edu' part is added automatically.")
                                        e.target.value = e.target.value.replace(/@.*/, "")
                                    }
                                }}
                            />
                            <div className="bg-muted px-3 flex items-center border border-l-0 rounded-r-md text-sm text-muted-foreground font-medium select-none">
                                @iilm.edu
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            <Link
                                href="/auth/forgot-password"
                                className="text-sm text-primary hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <Input id="password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex justify-center">
                <p className="text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link href="/auth/register" className="text-primary hover:underline font-medium">
                        Sign up
                    </Link>
                </p>
            </CardFooter>
        </Card>
    )
}
