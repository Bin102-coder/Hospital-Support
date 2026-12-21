import './globals.css'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export const metadata = {
  title: 'Bệnh viện Đa khoa HospitalSupport – Hỗ trợ khám chữa bệnh bằng AI',
  description: 'Hệ thống hỗ trợ bác sĩ phân loại và tổng hợp triệu chứng bệnh nhân bằng trí tuệ nhân tạo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex flex-col antialiased">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
