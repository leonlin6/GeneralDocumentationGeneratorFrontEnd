import { Suspense } from "react";

import { ExpertKnowledgeEntryPage } from "@/components/expert-knowledge/ExpertKnowledgeEntryPage";

export default function ExpertKnowledgeDetailPage() {
  return (
    <Suspense fallback={null}>
      <ExpertKnowledgeEntryPage readOnly />
    </Suspense>
  );
}
