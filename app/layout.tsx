import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Slack Channel Focus Mode — Hide Distracting Channels During Deep Work",
  description: "Chrome extension that hides Slack channels and DMs during focus sessions. Smart notifications for urgent messages only. Built for remote developers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="32f988a6-4c5a-43bc-879b-7f486164a4e1"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
