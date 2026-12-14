import { Suspense } from "react";

import { ExpertKnowledgeEntryPage } from "@/components/expert-knowledge/ExpertKnowledgeEntryPage";

export default function EditExpertKnowledgePage() {
  return (
    <Suspense fallback={null}>
      <ExpertKnowledgeEntryPage />
    </Suspense>
  );
}
