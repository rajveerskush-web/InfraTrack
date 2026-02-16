'use server'

import { db } from "@/lib/firebase"
import { collection, addDoc, query, where, getDocs } from "firebase/firestore"
import { redirect } from "next/navigation"

export async function registerUser(prevState, formData) {
    const name = formData.get("name")
    const email = formData.get("email")
    const password = formData.get("password") // Note: In production, hash this password!
    const confirmPassword = formData.get("confirmPassword")
    const role = formData.get("role") || "student"

    if (password !== confirmPassword) {
        return { message: "Passwords do not match", success: false }
    }

    try {
        // Check if user already exists
        const q = query(collection(db, "users"), where("email", "==", email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            return { message: "User already exists with this email", success: false }
        }

        // Create new user
        await addDoc(collection(db, "users"), {
            name,
            email,
            password, // WARNING: Store hashed passwords in real apps
            role,
            createdAt: new Date().toISOString()
        })

        // Redirect on success (this will throw a NEXT_REDIRECT error which is expected)
    } catch (error) {
        // Next.js redirection throws an error, we need to rethrow it to let it work
        if (error.message === "NEXT_REDIRECT") {
            throw error;
        }
        console.error("Registration error:", error)
        return { message: "Failed to register user. Please try again.", success: false }
    }

    // Redirect outside the try-catch to avoid catching the redirect error
    redirect("/auth/login?registered=true")
}
