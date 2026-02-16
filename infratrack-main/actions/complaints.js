'use server'

import { db } from "@/lib/firebase"
import cloudinary from "@/lib/cloudinary"
import { collection, addDoc } from "firebase/firestore"
import { redirect } from "next/navigation"

export async function submitComplaint(prevState, formData) {
    const title = formData.get("title")
    const description = formData.get("description")
    const category = formData.get("category")
    const location = formData.get("location")
    const isAnonymous = formData.get("isAnonymous") === "on"
    const imageFile = formData.get("image")

    let imageUrl = null

    try {
        if (!db) {
            return { message: "Database not initialized", success: false }
        }

        // Upload image to Cloudinary if provided
        if (imageFile && imageFile.size > 0) {
            const arrayBuffer = await imageFile.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)

            // Upload to Cloudinary using a promise wrapper since verify doesn't support awaiting streams directly easily
            const uploadResult = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "infratrack-complaints" },
                    (error, result) => {
                        if (error) reject(error)
                        else resolve(result)
                    }
                ).end(buffer)
            })

            imageUrl = uploadResult.secure_url
        }

        // Create complaint document
        await addDoc(collection(db, "complaints"), {
            title,
            description,
            category,
            location,
            isAnonymous,
            imageUrl,
            status: "Pending",
            upvotes: 0,
            createdAt: new Date().toISOString(),
            // In a real app, you would get the user ID from the session here
            userId: "temp-user-id",
            userName: isAnonymous ? "Anonymous" : "John Doe" // Placeholder
        })

    } catch (error) {
        console.error("Submission error:", error)
        return { message: "Failed to submit complaint. Please try again.", success: false }
    }

    redirect("/student/dashboard?success=true")
}
