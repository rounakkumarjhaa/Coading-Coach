import React from "react";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { SignInPage } from "./pages/SignInPage.jsx";
import { DashboardLayout } from "./pages/DashboardLayout.jsx";
import { PublicProfilePage } from "./pages/PublicProfilePage.jsx";
import { AuthModal } from "./components/AuthModal.jsx";
import { ShareModal } from "./components/ShareModal.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";

function RootRouter() {
  const { route } = useApp();

  return (
    <>
      {route === "public" ? (
        <PublicProfilePage />
      ) : route === "dashboard" ? (
        <DashboardLayout />
      ) : route === "signin" ? (
        <SignInPage />
      ) : (
        <LandingPage />
      )}
      <AuthModal />
      <ShareModal />
      <CommandPalette />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RootRouter />
    </AppProvider>
  );
}
