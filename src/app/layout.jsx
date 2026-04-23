import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import './globals.css'
export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body suppressHydrationWarning={true} className='bg-black'>
        <Header />
        <main>{children}</main>
    <Footer />
        </body>
        </html>
    );
}