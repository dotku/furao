import type { Metadata } from "next";
import { t, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  return {
    title: t(locale, "Global Tour Rewards", "全球之旅"),
    description: t(
      locale,
      "Furao Group's milestone-based travel rewards program for qualified members.",
      "富饶集团面向达标会员的「全球之旅」业绩奖励计划",
    ),
  };
}

export default async function GlobalTourPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  const points = [
    t(
      locale,
      "Members reaching qualified performance unlock the Global Tour reward program.",
      "达到业绩门槛的会员可解锁「全球之旅」奖励计划",
    ),
    t(
      locale,
      "Tour itineraries and detail pages are member-only, with eligibility tied to package tier and order history.",
      "行程与详情页面仅限会员查看，资格与所购套餐级别及订单历史相关联",
    ),
    t(
      locale,
      "Travel rewards are issued as part of the member benefit structure and are not redeemable for cash.",
      "旅行奖励作为会员权益发放，不可折现",
    ),
    t(
      locale,
      "Eligibility, itinerary, and scheduling are subject to Furao Group's official program rules.",
      "资格、行程与排期以富饶集团官方计划规则为准",
    ),
  ];

  return (
    <div className="bg-gray-50 py-10 md:py-14">
      <div className="section-container space-y-6">
        <header className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-amber-50 p-6 md:p-10">
          <p className="text-xs md:text-sm font-medium tracking-widest text-rose-700 uppercase">
            {t(locale, "Member milestone rewards", "会员业绩奖励")}
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            {t(locale, "Global Tour", "全球之旅")}
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-700 max-w-3xl leading-relaxed">
            {t(
              locale,
              "Qualified Furao Group members unlock the Global Tour reward program — international travel itineraries tied to performance milestones.",
              "达标的富饶集团会员可解锁「全球之旅」奖励计划，享受与业绩里程碑挂钩的国际旅行行程",
            )}
          </p>
        </header>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold text-gray-900">
            {t(locale, "Program Highlights", "计划亮点")}
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-gray-700 leading-relaxed">
            {points.map((point, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-rose-400 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
