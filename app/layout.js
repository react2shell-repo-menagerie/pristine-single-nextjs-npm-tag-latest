import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (Tag-based deps)',
  description: 'Test application for npm tag resolution',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
