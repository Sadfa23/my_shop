"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  return (
    <section className="bg-purple-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <Mail className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
        <h2 className="text-4xl font-bold mb-4">Stay in the Loop</h2>
        <p className="text-xl mb-8 text-purple-100">
          Get the latest updates on new products, exclusive deals, and fashion trends.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white text-gray-900"
            required
          />
          <Button type="submit" className="bg-yellow-400 text-purple-600 hover:bg-yellow-300">
            Subscribe
          </Button>
        </form>

        <p className="text-sm text-purple-200 mt-4">No spam, unsubscribe at any time.</p>
      </div>
    </section>
  )
}
