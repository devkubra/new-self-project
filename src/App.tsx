import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { LoginPage } from "@/pages/login";
import { ForgotPasswordPage } from "@/pages/forgot-password";
import { HomePage } from "@/pages/home";
import { ResearchLibraryPage } from "@/pages/research-library";
import { ResearchDetailPage } from "@/pages/research-detail";
import { ResourceCenterPage } from "@/pages/resource-center";
import { ResourceCenterDetailPage } from "@/pages/resource-center-detail";
import { ClientListPage } from "@/pages/client-list";
import { ClientDetailPage } from "@/pages/client-detail";
import { PartnerDashboardPage } from "@/pages/partner-dashboard";
import { CommissionTrackerPage } from "@/pages/commission-tracker";
import { WebinarsPage } from "@/pages/webinars";
import { MeetingsPage } from "@/pages/meetings";
import { BookMeetingPage } from "@/pages/book-meeting";
import { AccountPage } from "@/pages/account";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route element={<AppShell />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/research" element={<ResearchLibraryPage />} />
          <Route path="/research/:id" element={<ResearchDetailPage />} />
          <Route path="/resource-center" element={<ResourceCenterPage />} />
          <Route path="/resource-center/:slug" element={<ResourceCenterDetailPage />} />
          <Route path="/clients" element={<ClientListPage />} />
          <Route path="/clients/:id" element={<ClientDetailPage />} />
          <Route path="/webinars" element={<WebinarsPage />} />
          <Route path="/meetings" element={<MeetingsPage />} />
          <Route path="/meetings/book" element={<BookMeetingPage />} />
          <Route path="/partner" element={<PartnerDashboardPage />} />
          <Route path="/partner/commission" element={<CommissionTrackerPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
