import { DiscoveredOrganization } from "@/features/discover/discover.interface";
import { Building2 } from "lucide-react";
import DiscoverSectionHeader from "./DiscoverSectionHeader";
import OrganizationCard from "./OrganizationCard";

type OrganizationsSectionProps = {
  organizations: DiscoveredOrganization[];
  onViewAll?: () => void;
  title?: string;
  description?: string;
};

export default function OrganizationsSection({
  organizations,
  onViewAll,
  title = "Organizations worth exploring",
  description = "Discover teams, companies, and communities.",
}: OrganizationsSectionProps) {
  if (organizations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-(--org-border) px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10">
          <Building2 size={21} className="text-indigo-300" />
        </div>
        <h3 className="mt-4 text-sm font-medium text-(--org-text)">
          No organizations found
        </h3>
        <p className="mt-1 text-xs text-(--org-text-muted)">
          Try searching by organization name or industry.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <DiscoverSectionHeader
        title={title}
        description={description}
        onAction={onViewAll}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
        {organizations.map((organization) => (
          <OrganizationCard key={organization.id} organization={organization} />
        ))}
      </div>
    </section>
  );
}
