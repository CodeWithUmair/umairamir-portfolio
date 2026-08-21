// app/projects/page.tsx
import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — Umair Amir",
  description:
    "All projects built by Umair Amir — MERN, Web3, AI integrations, Shopify, and more.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}