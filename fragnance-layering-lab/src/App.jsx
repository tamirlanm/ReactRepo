import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import WardrobePage from "./pages/WardrobePage";
import OfflinePage from "./pages/OfflinePage";


const AboutPage = lazy(() => import("./pages/AboutPage"));
const FragrancesPage = lazy(() => import("./pages/FragrancesPage"));
const FragranceDetailsPage = lazy(() => import("./pages/FragranceDetailsPage"));
const LayeringLabPage = lazy(() => import("./pages/LayeringLabPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const RecipesPage = lazy(() => import("./pages/RecipesPage"));

export default function App() {
  return (
    <Routes>
      <Route
        element={
            <Suspense fallback={<output>Loading page...</output>}>
            <MainLayout />
          </Suspense>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="offline" element={<OfflinePage />} />
        <Route path="fragrances" element={<FragrancesPage />} />
        <Route
          path="fragrances/:fragranceId"
          element={<FragranceDetailsPage />}
        />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="wardrobe" element={<WardrobePage />} />
          <Route path="lab" element={<LayeringLabPage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}