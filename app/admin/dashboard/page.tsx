"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Upload, LogOut, CheckCircle2, AlertCircle,
  Smartphone, Clock, HardDrive, Tag,
  CloudUpload, FileCheck, Sparkles, RefreshCw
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
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [apkInfo, setApkInfo] = useState<ApkInfo | null>(null)
  const [dragging, setDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [version, setVersion] = useState("")
  const [uploading, setUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")
  const [progress, setProgress] = useState(0)
  const [progressLabel, setProgressLabel] = useState("")

  const fetchApkInfo = useCallback(async () => {
    const res = await fetch("/api/admin/apk-info")
    const data = await res.json()
    setApkInfo(data)
  }, [])

  useEffect(() => {
    fetchApkInfo()
  }, [fetchApkInfo])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" })
    router.push("/admin")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.name.endsWith(".apk")) {
      setSelectedFile(file)
      setUploadStatus("idle")
    } else {
      setUploadStatus("error")
      setStatusMessage("Only .apk files are allowed.")
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setUploadStatus("idle")
    }
  }

  const formatSize = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    })

  const handleUpload = async () => {
    if (!selectedFile || !version.trim()) {
      setUploadStatus("error")
      setStatusMessage("Please select a file and enter a version number.")
      return
    }

    setUploading(true)
    setUploadStatus("idle")
    setProgress(0)
    setProgressLabel("Getting upload signature...")

    try {
      // Step 1 — get signed params from our API (tiny request, no file)
      const sigRes = await fetch("/api/admin/upload-signature", {
        method: "POST",
        credentials: "include",
      })
      if (!sigRes.ok) {
        throw new Error("Failed to get upload signature. Are you logged in?")
      }
      const { signature, timestamp, public_id, api_key, cloud_name } = await sigRes.json()

      setProgress(10)
      setProgressLabel("Uploading to Cloudinary...")

      // Step 2 — upload directly from browser to Cloudinary (bypasses Vercel)
      const uploadForm = new FormData()
      uploadForm.append("file", selectedFile)
      uploadForm.append("api_key", api_key)
      uploadForm.append("timestamp", String(timestamp))
      uploadForm.append("signature", signature)
      uploadForm.append("public_id", public_id)
      uploadForm.append("overwrite", "true")
      uploadForm.append("invalidate", "true")

      const xhr = new XMLHttpRequest()
      xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloud_name}/raw/upload`)

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const pct = Math.round((e.loaded / e.total) * 80) + 10
          setProgress(pct)
          setProgressLabel(`Uploading... ${pct}%`)
        }
      }

      const cloudinaryResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
        xhr.onload = () => {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText))
          } else {
            reject(new Error(`Cloudinary upload failed: ${xhr.responseText}`))
          }
        }
        xhr.onerror = () => reject(new Error("Network error during upload"))
        xhr.send(uploadForm)
      })

      setProgress(92)
      setProgressLabel("Saving release info...")

      // Step 3 — save metadata via our API (tiny request)
      const saveRes = await fetch("/api/admin/save-info", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          version,
          size: formatSize(selectedFile.size),
          url: cloudinaryResult.secure_url,
        }),
      })

      if (!saveRes.ok) throw new Error("Failed to save release info")

      setProgress(100)
      setProgressLabel("Done!")
      setUploadStatus("success")
      setStatusMessage(`Version ${version} uploaded successfully!`)
      setSelectedFile(null)
      setVersion("")
      if (fileInputRef.current) fileInputRef.current.value = ""
      await fetchApkInfo()

    } catch (err) {
      setUploadStatus("error")
      setStatusMessage(err instanceof Error ? err.message : "Upload failed. Please try again.")
    } finally {
      setUploading(false)
      setTimeout(() => { setProgress(0); setProgressLabel("") }, 1500)
    }
  }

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

      {/* Floating lights */}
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
            Upload a new APK version to make it available for download on the website.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">

          {/* Upload Panel */}
          <div className="lg:col-span-3 space-y-5">

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "relative cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300",
                dragging
                  ? "border-primary bg-primary/10 scale-[1.01]"
                  : selectedFile
                  ? "border-primary/60 bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".apk"
                className="hidden"
                onChange={handleFileSelect}
              />
              {selectedFile ? (
                <div className="space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <FileCheck className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">{formatSize(selectedFile.size)}</p>
                  </div>
                  <p className="text-xs text-primary">Click to change file</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <CloudUpload className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Drop your APK here</p>
                    <p className="text-sm text-muted-foreground">or click to browse files</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Only .apk files · No size limit</p>
                </div>
              )}
            </div>

            {/* Version input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                Version Number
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

            {/* Progress bar */}
            {uploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{progressLabel}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Status message */}
            {uploadStatus !== "idle" && (
              <div className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm",
                uploadStatus === "success"
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-destructive/30 bg-destructive/10 text-destructive"
              )}>
                {uploadStatus === "success"
                  ? <CheckCircle2 className="h-4 w-4 shrink-0" />
                  : <AlertCircle className="h-4 w-4 shrink-0" />
                }
                {statusMessage}
              </div>
            )}

            {/* Upload button */}
            <Button
              onClick={handleUpload}
              disabled={uploading || !selectedFile || !version.trim()}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 py-3 rounded-xl font-medium"
            >
              {uploading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {progressLabel || "Uploading..."}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload APK
                </span>
              )}
            </Button>
          </div>

          {/* Current APK Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold text-foreground">Current Release</h2>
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
                        <span className="text-xs">Uploaded</span>
                      </div>
                      <span className="text-xs font-medium text-foreground">{formatDate(apkInfo.uploadedAt)}</span>
                    </div>
                  </div>

                  <a
                    href={apkInfo.url || "#"}
                    download="shashtri.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5",
                      "text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                    )}
                  >
                    <Upload className="h-4 w-4 rotate-180" />
                    Test Download
                  </a>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                    <Smartphone className="h-7 w-7" />
                  </div>
                  <p className="text-sm font-medium text-foreground">No APK uploaded yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">Upload your first release using the form</p>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-5">
              <h3 className="mb-3 font-serif text-sm font-bold text-foreground">How it works</h3>
              <ol className="space-y-2.5">
                {[
                  "Select your .apk file",
                  "Enter the version number",
                  "Click Upload APK",
                  "File uploads directly to Cloudinary CDN",
                  "Download button goes live instantly",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    <span className="text-xs text-muted-foreground leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
