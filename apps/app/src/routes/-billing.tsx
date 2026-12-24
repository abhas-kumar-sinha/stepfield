import Check from "reicon-react/icons/Check";
import { PLAN_ENTITLEMENTS, PLAN_TIERS, type PlanTier } from "@stepfield/contracts/billing";
import { Badge, Button, Card } from "@stepfield/ui";
import { useQuery } from "@tanstack/react-query";
import { QuotaMeter } from "~/components/quota-meter";
import { EmptyState, PageHeader, TableSkeleton } from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

function formatCap(val: number | null, suffix = ""): string {
  return val === null ? "Unlimited" : `${val}${suffix}`;
}

export function BillingPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;

  const billing = useQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId),
    enabled: Boolean(session?.user && orgId),
  });

  if (billing.isLoading) {
    return (
      <div>
        <PageHeader
          title="Billing & Plan"
          description="Organization-level subscription, tier entitlements, and live resource quotas."
        />
        <TableSkeleton rows={5} />
      </div>
    );
  }

  if (billing.error || !billing.data) {
    return (
      <div>
        <PageHeader title="Billing & Plan" />
        <EmptyState
          title="Could not load billing summary"
          description={
            billing.error instanceof Error ? billing.error.message : "API unavailable."
          }
        />
      </div>
    );
  }

  const data = billing.data;

  return (
    <div className="space-y-7">
      <PageHeader
        title="Billing & Plan"
        description="Quotas apply at the organization level for providers, members, and projects, and across owned organizations per account."
        actions={
          <Badge variant="accent" size="md">
            {data.planName} plan · {data.status}
          </Badge>
        }
      />

      {/* Live server-enforced usage meters */}
      <Card padding="default" className="border-sf-line bg-sf-panel">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-medium text-foreground">Current usage</h2>
          <span className="text-xs text-muted-foreground">
            Enforced server-side on every creation request
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <QuotaMeter
            label="Organizations owned"
            used={data.usage.orgsOwned.used}
            limit={data.usage.orgsOwned.limit}
          />
          <QuotaMeter
            label="Projects in workspace"
            used={data.usage.projects.used}
            limit={data.usage.projects.limit}
          />
          <QuotaMeter
            label="Connected providers"
            used={data.usage.connections.used}
            limit={data.usage.connections.limit}
          />
          <QuotaMeter
            label="Synced services"
            used={data.usage.services.used}
            limit={data.usage.services.limit}
          />
          <QuotaMeter
            label="Workspace members"
            used={data.usage.members.used}
            limit={data.usage.members.limit}
          />
          <div className="flex flex-col justify-center rounded-xl border border-sf-line bg-sf-inset px-3.5 py-2.5 text-xs">
            <span className="font-medium text-foreground/90">Retention window</span>
            <span className="mt-1 font-mono tabular-nums text-muted-foreground">
              {data.entitlements.logRetentionDays}d logs ·{" "}
              {data.entitlements.auditRetentionDays}d audit
            </span>
          </div>
        </div>
      </Card>

      {/* 3-tier plan comparison */}
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-foreground">Plans</h2>
          <span className="text-xs text-muted-foreground">
            Self-serve Stripe checkout will connect directly to these tiers.
          </span>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-3">
          {PLAN_TIERS.map((tierId: PlanTier) => {
            const tier = PLAN_ENTITLEMENTS[tierId];
            const isCurrent = data.plan === tier.id;
            return (
              <Card
                key={tier.id}
                padding="default"
                className={`flex flex-col justify-between bg-sf-panel ${
                  isCurrent ? "border-accent/40" : "border-sf-line"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-medium text-foreground">
                      {tier.name}
                    </h3>
                    {isCurrent ? (
                      <Badge variant="accent" size="sm">
                        Current plan
                      </Badge>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-xs/relaxed text-muted-foreground">
                    {tier.tagline}
                  </p>

                  <p className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-medium tracking-[-0.03em] tabular-nums text-foreground">
                      ${tier.monthlyPriceUsd}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      / month
                      {tier.yearlyPriceUsd > 0
                        ? ` ($${tier.yearlyPriceUsd} billed yearly)`
                        : " free forever"}
                    </span>
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-foreground/90">
                    {[
                      `${formatCap(tier.maxOrgsPerOwner)} organization${tier.maxOrgsPerOwner === 1 ? "" : "s"} per owner`,
                      `${formatCap(tier.maxProjectsPerOrg)} projects per organization`,
                      `${formatCap(tier.maxConnectionsPerOrg)} connected providers`,
                      `${formatCap(tier.maxServicesPerOrg)} synced services`,
                      `${formatCap(tier.maxMembersPerOrg)} team members`,
                      `${tier.logRetentionDays}-day logs · ${tier.auditRetentionDays}-day audit`,
                      tier.multiApproverEnabled
                        ? "Multi-approver MCP policies"
                        : tier.approvalsEnabled
                          ? "Human-approved rollbacks & patches"
                          : "Read-only MCP access",
                    ].map((line) => (
                      <li key={line} className="flex items-center gap-2">
                        <Check size={14} className="shrink-0 text-accent" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={isCurrent ? "secondary" : "primary"}
                  size="md"
                  disabled
                  className="mt-6 w-full"
                >
                  {isCurrent ? "Active plan" : `Upgrade to ${tier.name} (soon)`}
                </Button>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
