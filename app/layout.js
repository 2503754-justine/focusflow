// jcortez3
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import ToastProvider from "@/components/ToastProvider";

export const metadata = {
  title: "FocusFlow - AI Task & Schedule Planner",
  description: "AI-powered productivity app built with ReactJS, Next.js, Firebase and Vercel."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
