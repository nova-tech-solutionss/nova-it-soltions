// app/layout.tsx
import './globals.css'
import MotionProvider from './components/MotionProvider'
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/satoshi/Fonts/WEB/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="h-full"><MotionProvider>{children}</MotionProvider></body>
    </html>
  )
}
