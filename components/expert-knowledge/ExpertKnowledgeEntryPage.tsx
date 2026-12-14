"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ExpertKnowledgeForm } from "@/components/expert-knowledge/ExpertKnowledgeForm";
import { MembershipRouteGuard } from "@/components/membership/authorization";
import { MODULE_PERMISSIONS } from "@/data/modulePermissions";

export function ExpertKnowledgeEntryPage({ readOnly = false }: { readOnly?: boolean }) {
  const entryId = useSearchParams().get("entryId");
  const permission = readOnly
    ? MODULE_PERMISSIONS.creditAiExpertKnowledgeView
    : MODULE_PERMISSIONS.creditAiExpertKnowledgeEdit;

  return (
    <MembershipRouteGuard permission={permission}>
      {entryId ? (
        <ExpertKnowledgeForm entryId={entryId} readOnly={readOnly} />
      ) : (
        <div className="p-6">
          找不到專家指引。<Link href="/expert-knowledge">返回列表</Link>
        </div>
      )}
    </MembershipRouteGuard>
  );
}
