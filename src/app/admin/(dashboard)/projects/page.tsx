import ProjectHeader from "@/components/admin/projects/ProjectHeader";

import ProjectTable from "@/components/admin/projects/ProjectTable";

import { getAdminProjects } from "@/lib/project";

export default async function ProjectsPage() {

  const projects = await getAdminProjects();

  return (
    <div className="space-y-8">

      <ProjectHeader />

      <ProjectTable projects={projects} />

    </div>
  );
}