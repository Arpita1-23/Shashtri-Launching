"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  LogOut, CheckCircle2, AlertCircle, Smartphone,
  Clock, HardDrive, Tag, Sparkles, RefreshCw,
  Link as LinkIcon, Github, ExternalLink, Save
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ApkInfo {
  available: boolean
  filename: string
  version: string
  size: string
  uploadedAt: string
  url?: string
}

export default function AdminDashboard() {
  const router = useRouter()

  const [apkInfo, setApkInfo] = useState<ApkInfo | null>(null)
  const [url, setUrl] = useState("")
  const [version, setVersion] = useState("")
  const [size, setSize] = useState("")
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const fetchApkInfo = useCallback(async () => {
    const res = await fetch("/api/admin/apk-info")
    const data = await res.json()
    setApkInfo(data)
    if (data.available) {
      setUrl(data.url || "")
      setVersion(data.version || "")
      setSize(data.size || "")
    }
  }, [])

  useEffect(() => {
    fetchApkInfo()
  }, [fetchApkInfo])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" })
    router.push("/admin")
  }

  const handleSave = async () => {
    if (!url.trim() || !version.trim()) {
      setStatus("error")
      setStatusMessage("GitHub URL and version number are required.")
      return
    }

    // Basic URL validation
    if (!url.startsWith("http")) {
      setStatus("error")
      setStatusMessage("Please enter a valid URL starting with https://")
      return
    }

    setSaving(true)
    setStatus("idle")

    try {
      const res = await fetch("/api/admin/save-release", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), version: version.trim(), size: size.trim() }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus("success")
        setStatusMessage(`Version ${version} is now live on the website!`)
        await fetchApkInfo()
      } else {
        setStatus("error")
        setStatusMessage(data.message || "Failed to save release.")
      }
    } catch {
      setStatus("error")
      setStatusMessage("Something went wrong. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    })

  return (
    <div className="relative min-h-screen overflow-hidden mandala-pattern">
      {/* Decorative mandalas */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] animate-spin-slow opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
            <circle cx="100" cy="100" r="95" /><circle cx="100" cy="100" r="75" />
            <circle cx="100" cy="100" r="55" /><circle cx="100" cy="100" r="35" />
            {[...Array(12)].map((_, i) => (
              <line key={i} x1="100" y1="5" x2="100" y2="195" transform={`rotate(${i * 30} 100 100)`} />
            ))}
          </g>
        </svg>
      </div>
      <div className="absolute -bottom-20 -left-20 h-[350px] w-[350px] animate-spin-slow opacity-[0.04] pointer-events-none" style={{ animationDirection: "reverse" }}>
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
            <circle cx="100" cy="100" r="90" /><circle cx="100" cy="100" r="60" />
            {[...Array(8)].map((_, i) => (
              <path key={i} d="M100 10 Q130 50 100 100 Q70 150 100 190" transform={`rotate(${i * 45} 100 100)`} />
            ))}
          </g>
        </svg>
      </div>
      <div className="absolute left-[5%] top-[10%] h-3 w-3 animate-float rounded-full bg-primary/40 blur-sm pointer-events-none" />
      <div className="absolute right-[10%] top-[20%] h-2 w-2 animate-float-delayed rounded-full bg-primary/30 blur-sm pointer-events-none" />
      <div className="absolute left-[15%] bottom-[15%] h-4 w-4 animate-float rounded-full bg-primary/20 blur-sm pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 border-b border-border/50 bg-card/50 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-serif text-base font-bold text-foreground">Shashtri Admin</p>
                <p className="text-xs text-muted-foreground">APK Management</p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Page header */}
        <div className="mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
            <Smartphone className="h-3 w-3 text-primary" />
            <span className="text-xs font-medium text-primary">APK Manager</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Manage <span className="gradient-text">App Release</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Publish a new APK version by linking it from GitHub Releases.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">

          {/* Left — form */}
          <div className="lg:col-span-3 space-y-5">

            {/* GitHub instructions card */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <div className="mb-3 flex items-center gap-2">
                <Github className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Step 1 — Upload APK to GitHub</h3>
              </div>
              <ol className="space-y-2">
                {[
                  "Go to your GitHub repo → Releases → Draft a new release",
                  "Create a tag (e.g. v1.0.0) and attach your .apk file",
                  "Publish the release",
                  "Right-click the .apk file → Copy link address",
                  "Paste the link below",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    <span className="text-xs text-muted-foreground leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* URL input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-primary" />
                GitHub Release Download URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setStatus("idle") }}
                placeholder="https://github.com/yourname/shashtri/releases/download/v1.0.0/shashtri.apk"
                className={cn(
                  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                )}
              />
            </div>

            {/* Version + Size row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Tag className="h-4 w-4 text-primary" />
                  Version
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="e.g. 1.0.0"
                  className={cn(
                    "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  )}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-primary" />
                  File Size
                </label>
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="e.g. 59.5 MB"
                  className={cn(
                    "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  )}
                />
              </div>
            </div>

            {/* Status message */}
            {status !== "idle" && (
              <div className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm",
                status === "success"
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-destructive/30 bg-destructive/10 text-destructive"
              )}>
                {status === "success"
                  ? <CheckCircle2 className="h-4 w-4 shrink-0" />
                  : <AlertCircle className="h-4 w-4 shrink-0" />
                }
                {statusMessage}
              </div>
            )}

            {/* Save button */}
            <Button
              onClick={handleSave}
              disabled={saving || !url.trim() || !version.trim()}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 py-3 rounded-xl font-medium"
            >
              {saving ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Publishing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Publish Release
                </span>
              )}
            </Button>
          </div>

          {/* Right — current release */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold text-foreground">Live Release</h2>
                <button
                  onClick={fetchApkInfo}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  title="Refresh"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>

              {apkInfo?.available ? (
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
                        <Smartphone className="h-10 w-10 text-primary" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-3 py-2.5">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tag className="h-3.5 w-3.5" />
                        <span className="text-xs">Version</span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">{apkInfo.version}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-3 py-2.5">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <HardDrive className="h-3.5 w-3.5" />
                        <span className="text-xs">Size</span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">{apkInfo.size}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-3 py-2.5">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        <span className="text-xs">Published</span>
                      </div>
                      <span className="text-xs font-medium text-foreground">{formatDate(apkInfo.uploadedAt)}</span>
                    </div>
                  </div>

                  {/* Test download */}
                  <a
                    href={apkInfo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5",
                      "text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                    )}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Test Download Link
                  </a>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                    <Smartphone className="h-7 w-7" />
                  </div>
                  <p className="text-sm font-medium text-foreground">No release published yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">Paste a GitHub release URL to go live</p>
                </div>
              )}
            </div>

            {/* Note about Vercel */}
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-5">
              <div className="flex items-start gap-3">
                <Github className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-foreground mb-1">Why GitHub Releases?</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Hosting platforms limit file uploads to a few MB. GitHub Releases supports files up to 2GB for free — perfect for APKs of any size.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
