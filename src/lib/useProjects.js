import { useEffect, useState } from "react";
import initialProjects from "../data/projects";
import { getPublishedProjects } from "./supabase";

const baseBySlug = new Map(initialProjects.map((project) => [project.slug, project]));

function mergeRemoteProjects(remoteRows) {
  if (!Array.isArray(remoteRows) || remoteRows.length === 0) return initialProjects;
  return remoteRows.map((row, index) => {
    const fallback = baseBySlug.get(row.slug);
    return {
      code: fallback?.code || `PRJ-${String(index + 1).padStart(2, "0")}`,
      category: fallback?.category || "Architecture",
      typology: fallback?.typology || "Architectural study",
      scale: fallback?.scale || "Project study",
      status: fallback?.status || "Published",
      elevation: fallback?.elevation || "Concept",
      narrative: fallback?.narrative || row.description || "",
      materials: fallback?.materials || ["Architectural finish", "Natural light study"],
      imageCaptions: fallback?.imageCaptions || [],
      ...row,
      images: Array.isArray(row.images) && row.images.length > 0 ? row.images : fallback?.images || [],
    };
  });
}

export default function useProjects() {
  const [projects, setProjects] = useState(initialProjects);

  useEffect(() => {
    let active = true;
    getPublishedProjects()
      .then((rows) => {
        if (active && rows && rows.length > 0) {
          setProjects(mergeRemoteProjects(rows));
        }
      })
      .catch(() => {
        // Keep curated bundled portfolio visible when Supabase is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  return projects;
}
