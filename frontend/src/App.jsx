import React from "react";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { DashboardLayout } from "./pages/DashboardLayout.jsx";
import { AuthModal } from "./components/AuthModal.jsx";
import { ShareModal } from "./components/ShareModal.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";

function RootRouter() {
  const { route } = useApp();

  return (
    <>
      {route === "dashboard" ? <DashboardLayout /> : <LandingPage />}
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
