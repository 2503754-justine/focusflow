// jcortez3
"use client";

import { useAuth } from "@/components/AuthProvider";
import LoginScreen from "@/components/LoginScreen";
import AppShell from "@/components/AppShell";
import { isFirebaseConfigured } from "@/lib/firebase";

export default function Home() {
  const { user, loading } = useAuth();

  if (!isFirebaseConfigured) {
    return (
      <main className="auth-page">
        <div className="card auth-card">
          <h2>Firebase is not configured</h2>
          <p className="muted">
            Copy <code>.env.local.example</code> to <code>.env.local</code>, add your Firebase web app
            settings, then restart the dev server. On Vercel, add the same values under Project Settings →
            Environment Variables.
          </p>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <div className="center-screen">
        <div className="spinner" />
      </div>
    );
  }

  return user ? <AppShell user={user} /> : <LoginScreen />;
}
