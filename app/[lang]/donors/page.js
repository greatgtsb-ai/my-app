import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Gem,
  Crown,
  Award,
  Medal,
  Star,
  BadgeCheck,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { localizedPath } from "@/lib/i18n";
import { donors, anonymousCount } from "@/lib/donors";
import { TierBenefitsDrawer } from "@/components/tier-benefits-drawer";
import { getDictionary, hasLocale } from "../dictionaries";

const TIER_META = {
  // Очир · Diamond
  ochir: {
    icon: Gem,
    gradient: "from-cyan-500 to-sky-500",
    chip:
      "border-cyan-300/70 bg-cyan-50 text-cyan-900 dark:border-cyan-800/70 dark:bg-cyan-950/40 dark:text-cyan-200",
    ring: "ring-cyan-400/40 dark:ring-cyan-700/40",
    iconClass: "bg-gradient-to-br from-cyan-500 to-sky-500",
    triggerClass:
      "bg-gradient-to-r from-cyan-600 to-sky-600 shadow-cyan-500/25 hover:from-cyan-500 hover:to-sky-500",
    limitedBadgeClass:
      "bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-200",
  },
  // Алтан · Gold
  altan: {
    icon: Crown,
    gradient: "from-amber-500 to-yellow-500",
    chip:
      "border-amber-300/70 bg-amber-50 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200",
    ring: "ring-amber-400/40 dark:ring-amber-700/40",
    iconClass: "bg-gradient-to-br from-amber-500 to-yellow-500",
    triggerClass:
      "bg-gradient-to-r from-amber-600 to-yellow-600 shadow-amber-500/25 hover:from-amber-500 hover:to-yellow-500",
    limitedBadgeClass:
      "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200",
  },
  // Мөнгөн · Silver
  mongon: {
    icon: Award,
    gradient: "from-slate-400 to-zinc-500",
    chip:
      "border-slate-300/70 bg-slate-50 text-slate-800 dark:border-slate-700/70 dark:bg-slate-900/50 dark:text-slate-200",
    ring: "",
    iconClass: "bg-gradient-to-br from-slate-400 to-zinc-500",
    triggerClass:
      "bg-gradient-to-r from-slate-500 to-zinc-600 shadow-slate-500/25 hover:from-slate-400 hover:to-zinc-500",
    limitedBadgeClass:
      "bg-slate-100 text-slate-700 dark:bg-slate-900/60 dark:text-slate-200",
  },
  // Хүрэл · Bronze
  hurel: {
    icon: Medal,
    gradient: "from-orange-600 to-amber-700",
    chip:
      "border-orange-300/70 bg-orange-50 text-orange-900 dark:border-orange-900/70 dark:bg-orange-950/40 dark:text-orange-200",
    ring: "",
    iconClass: "bg-gradient-to-br from-orange-600 to-amber-700",
    triggerClass:
      "bg-gradient-to-r from-orange-600 to-amber-700 shadow-orange-500/25 hover:from-orange-500 hover:to-amber-600",
    limitedBadgeClass:
      "bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-200",
  },
  // Эрхэм
  erhem: {
    icon: Star,
    gradient: "from-violet-500 to-fuchsia-500",
    chip:
      "border-violet-300/70 bg-violet-50 text-violet-900 dark:border-violet-800/70 dark:bg-violet-950/40 dark:text-violet-200",
    ring: "",
    iconClass: "bg-gradient-to-br from-violet-500 to-fuchsia-500",
    triggerClass:
      "bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-violet-500/25 hover:from-violet-500 hover:to-fuchsia-500",
    limitedBadgeClass:
      "bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200",
  },
  // Хүндэт
  hundet: {
    icon: BadgeCheck,
    gradient: "from-sky-500 to-cyan-500",
    chip:
      "border-sky-300/70 bg-sky-50 text-sky-900 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-200",
    ring: "",
    iconClass: "bg-gradient-to-br from-sky-500 to-cyan-500",
    triggerClass:
      "bg-gradient-to-r from-sky-600 to-cyan-600 shadow-sky-500/25 hover:from-sky-500 hover:to-cyan-500",
    limitedBadgeClass:
      "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200",
  },
  // Хандивлагч
  donor: {
    icon: Heart,
    gradient: "from-rose-500 to-pink-500",
    chip:
      "border-rose-300/70 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200",
    ring: "",
    iconClass: "bg-gradient-to-br from-rose-500 to-pink-500",
    triggerClass:
      "bg-gradient-to-r from-rose-600 to-pink-600 shadow-rose-500/25 hover:from-rose-500 hover:to-pink-500",
    limitedBadgeClass:
      "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200",
  },
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.donors.metaTitle,
    description: dict.donors.metaDescription,
  };
}

export default async function DonorsPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.donors;
  const lp = (p) => localizedPath(p, lang);

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-20 size-80 rounded-full bg-amber-400/25 blur-3xl dark:bg-amber-600/15" />
          <div className="absolute -top-10 right-0 size-80 rounded-full bg-rose-400/20 blur-3xl dark:bg-rose-600/10" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href={lp("/")} className="hover:text-foreground">
              {dict.common.home}
            </Link>
            <span>/</span>
            <Link href={lp("/donate")} className="hover:text-foreground">
              {dict.donate.breadcrumb}
            </Link>
            <span>/</span>
            <span className="text-foreground">{t.breadcrumb}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {t.h1Pre}{" "}
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                {t.h1Highlight}
              </span>{" "}
              {t.h1Post}
            </h1>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300">
              <Sparkles className="size-3.5" />
              {t.badge}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.lead}
          </p>
        </div>
      </section>

      {/* Honor roll */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.rollTitle}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.rollLead}</p>
        </div>

        {/* Locale-aware formatters for amount + date */}
        <div className="mt-12 space-y-6">
          {(() => {
            const amountFmt = new Intl.NumberFormat(
              lang === "mn" ? "mn-MN" : "en-US",
              { style: "currency", currency: "USD", maximumFractionDigits: 0 }
            );
            const dateFmt = new Intl.DateTimeFormat(
              lang === "mn" ? "mn-MN" : "en-US",
              { year: "numeric", month: "short", day: "numeric" }
            );
            return t.tiers.map((tier) => {
            const meta = TIER_META[tier.key];
            const Icon = meta.icon;
            const list = donors
              .filter((d) => d.tier === tier.key)
              .sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0));

            return (
              <Card
                key={tier.key}
                className={`p-2 ${meta.ring ? `ring-2 ${meta.ring}` : ""}`}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-md`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <CardTitle className="text-lg">{tier.label}</CardTitle>
                      <div className="text-sm font-medium text-muted-foreground">
                        {tier.range}
                      </div>
                    </div>
                    {tier.limited ? (
                      <span
                        className={`ml-auto rounded-full px-2.5 py-1 text-xs font-semibold ${meta.limitedBadgeClass}`}
                      >
                        {t.limitedBadgeTemplate.replace(
                          "{n}",
                          String(tier.limited)
                        )}
                      </span>
                    ) : (
                      <span className="ml-auto rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        {list.length}
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {list.length > 0 ? (
                    <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {list.map((donor) => (
                        <li
                          key={donor.name}
                          className={`flex flex-col gap-1 rounded-xl border px-3.5 py-2.5 ${meta.chip}`}
                        >
                          <span className="text-sm font-semibold leading-tight">
                            {donor.name}
                          </span>
                          <span className="flex items-center justify-between gap-2 text-xs opacity-80">
                            <span className="font-semibold tabular-nums">
                              {donor.amount != null
                                ? amountFmt.format(donor.amount)
                                : ""}
                            </span>
                            <time
                              dateTime={donor.date}
                              className="tabular-nums"
                            >
                              {donor.date
                                ? dateFmt.format(new Date(donor.date))
                                : ""}
                            </time>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {t.emptyTier}
                    </p>
                  )}

                  <div className="mt-4 border-t border-border pt-4">
                    <TierBenefitsDrawer
                      tier={tier}
                      tierStyles={{
                        iconClass: meta.iconClass,
                        triggerClass: meta.triggerClass,
                        limitedBadgeClass: meta.limitedBadgeClass,
                      }}
                      labels={{
                        viewBenefits: t.viewBenefits,
                        drawerDonateCta: t.drawerDonateCta,
                        drawerContactCta: t.drawerContactCta,
                        drawerClose: t.drawerClose,
                        limitedBadgeTemplate: t.limitedBadgeTemplate,
                      }}
                      donateHref={lp("/donate")}
                      contactHref={lp("/contact")}
                    />
                  </div>
                </CardContent>
              </Card>
            );
          });
          })()}
        </div>

        {/* Anonymous + note */}
        <div className="mt-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
          {anonymousCount > 0 ? (
            <p className="flex items-start gap-2.5">
              <Heart className="mt-0.5 size-4 shrink-0 text-rose-500" />
              {t.anonymousNote.replace("{count}", String(anonymousCount))}
            </p>
          ) : null}
          <p>{t.updatedNote}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-amber-600 via-orange-600 to-rose-600 px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
          >
            <div className="absolute -top-20 -right-10 size-72 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 size-72 rounded-full bg-white/20 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-orange-50">{t.ctaLead}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-xl bg-white px-8 text-base text-orange-700 shadow-lg hover:bg-orange-50"
              >
                <Link href={lp("/donate")}>
                  <Heart className="size-4" />
                  {t.ctaDonate}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-xl border-white/40 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
              >
                <Link href={lp("/contact")}>
                  {t.ctaContact}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
