import './globals.css'

export const metadata = {
  title: 'Tuğçe & Tayfur Davetiye',
  description: 'Düğün davetiyesi'
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}