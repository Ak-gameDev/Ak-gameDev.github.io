import { HashRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "@/components/layout";

import HomePage from "@/pages/HomePage";
import ProjectsPage from "@/pages/ProjectsPage";
import ProjectDetailsPage from "@/pages/ProjectDetailsPage";
import NotFoundPage from "@/pages/NotFoundPage";

import { ScrollManager } from "./ScrollManager";
import { PageMetadataManager } from "./PageMetadataManager";

export default function AppRouter() {
  return (
    <HashRouter>
      <ScrollManager />

      <PageMetadataManager />

      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route path="projects" element={<ProjectsPage />} />

          <Route path="projects/:slug" element={<ProjectDetailsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
