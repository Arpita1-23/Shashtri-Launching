"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Lock, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()

      if (data.success) {
        router.push("/admin/dashboard")
      } else {
        setError("Invalid credentials. Please try again.")
      }
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden mandala-pattern flex items-center justify-center px-4">
      {/* Spinning mandala top-right */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] animate-spin-slow opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
            <circle cx="100" cy="100" r="95" />
            <circle cx="100" cy="100" r="75" />
            <circle cx="100" cy="100" r="55" />
            <circle cx="100" cy="100" r="35" />
            <circle cx="100" cy="100" r="15" />
            {[...Array(12)].map((_, i) => (
              <line key={i} x1="100" y1="5" x2="100" y2="195" transform={`rotate(${i * 30} 100 100)`} />
            ))}
          </g>
        </svg>
      </div>

      {/* Spinning mandala bottom-left */}
      <div className="absolute -bottom-20 -left-20 h-[350px] w-[350px] animate-spin-slow opacity-[0.05] pointer-events-none" style={{ animationDirection: "reverse" }}>
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="65" />
            <circle cx="100" cy="100" r="40" />
            {[...Array(8)].map((_, i) => (
              <path key={i} d="M100 10 Q130 50 100 100 Q70 150 100 190" transform={`rotate(${i * 45} 100 100)`} />
            ))}
          </g>
        </svg>
      </div>

      {/* Floating diya lights */}
      <div className="absolute left-[8%] top-[15%] h-3 w-3 animate-float rounded-full bg-primary/40 blur-sm pointer-events-none" />
      <div className="absolute right-[12%] top-[25%] h-2 w-2 animate-float-delayed rounded-full bg-primary/30 blur-sm pointer-events-none" />
      <div className="absolute left-[20%] bottom-[20%] h-4 w-4 animate-float rounded-full bg-primary/20 blur-sm pointer-events-none" />
      <div className="absolute right-[18%] bottom-[30%] h-3 w-3 animate-float-delayed rounded-full bg-primary/35 blur-sm pointer-events-none" />

      {/* Glow behind card */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />

      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl p-8 shadow-2xl shadow-primary/10">

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
              <Sparkles className="h-3 w-3 text-primary" />
              <span className="text-xs font-medium text-primary">Admin Portal</span>
            </div>
            <h1 className="mt-3 font-serif text-2xl font-bold text-foreground">
              Welcome Back
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to manage the Shashtri app
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                  className={cn(
                    "w-full rounded-xl border border-border bg-background/50 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  )}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className={cn(
                    "w-full rounded-xl border border-border bg-background/50 py-3 pl-10 pr-12 text-sm text-foreground placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 py-3 rounded-xl font-medium"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : "Sign In"}
            </Button>
          </form>

          {/* Decorative bottom border */}
          <div className="mt-8 border-t border-border/50 pt-4 text-center">
            <p className="text-xs text-muted-foreground">
              Shashtri Admin · Restricted Access
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
