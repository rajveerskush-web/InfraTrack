import { LoginForm } from "@/components/forms/LoginForm"
import Image from "next/image"

export default function LoginPage() {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Branding / Hero */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-primary/5 relative overflow-hidden p-12">
                <div className="relative z-10 text-center space-y-6 max-w-lg">
                    <div className="inline-block p-4 rounded-full bg-white/10 mb-4 backdrop-blur-sm">
                        <Image
                            src="/logo.png"
                            alt="InfraTrack Logo"
                            width={100}
                            height={100}
                            className="w-24 h-24 object-contain"
                        />
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
                        InfraTrack
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        A centralized platform for students and authorities to report, track, and resolve campus infrastructure issues efficiently.
                    </p>
                </div>

                {/* Abstract Background Element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -z-0 pointer-events-none" />
            </div>

            {/* Right: Login Form */}
            <div className="flex items-center justify-center p-6 sm:p-12 bg-background">
                <LoginForm />
            </div>
        </div>
    )
}
