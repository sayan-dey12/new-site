import AIHeader from "@/components/admin/ai-lab/AIHeader";

import AITable from "@/components/admin/ai-lab/AITable";

import { getAdminAIElements } from "@/lib/ai-lab";

export default async function AILabPage() {

  const elements = await getAdminAIElements();

  return (
    <div className="space-y-8">

      <AIHeader />

      <AITable elements={elements} />

    </div>
  );
}