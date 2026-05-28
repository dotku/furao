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
    title: t(locale, "Membership & Packages", "会员与套餐"),
    description: t(
      locale,
      "Tiered packages, referrer system, wallet settlement, and the full order workflow.",
      "分级套餐、推荐人体系、钱包结算与完整订单流程介绍",
    ),
  };
}

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  const benefits = [
    {
      title: t(locale, "Tiered Packages", "套餐分级"),
      desc: t(
        locale,
        "Members select an entry package and may upgrade to higher tiers over time. Downgrading to a lower-tier package is not supported.",
        "会员可选择入门套餐并随时升级；系统不支持降级至更低级别的套餐",
      ),
    },
    {
      title: t(locale, "Referrer System", "推荐人体系"),
      desc: t(
        locale,
        "New members register under a referrer. Referrer email is verified at registration; an update flow is provided when changes are needed.",
        "新会员需在推荐人下注册，注册时校验推荐人邮箱，并提供变更推荐人的申请流程",
      ),
    },
    {
      title: t(locale, "Wallet & Withdrawal", "钱包与提现"),
      desc: t(
        locale,
        "Member wallet supports balance payment, withdrawal records, and offline/bank-transfer settlement via the WorldFirst (万里汇) channel.",
        "会员钱包支持余额支付、提现记录管理，并通过万里汇支付通道支持线下打款结算",
      ),
    },
    {
      title: t(locale, "Order Workflow", "订单流程"),
      desc: t(
        locale,
        "Orders move through pending payment, pending review, pending shipment, pending pickup, and completed states.",
        "订单贯穿待付款、待审核、待发货、待收货、已完成等状态",
      ),
    },
  ];

  const orderStates = [
    { en: "Pending Payment", zh: "待付款" },
    { en: "Pending Review", zh: "待审核" },
    { en: "Pending Shipment", zh: "待发货" },
    { en: "Pending Pickup", zh: "待收货" },
    { en: "Completed", zh: "已完成" },
  ];

  return (
    <div className="bg-gray-50 py-10 md:py-14">
      <div className="section-container space-y-6">
        <header className="rounded-2xl border border-gray-200 bg-white p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t(locale, "Membership & Packages", "会员与套餐")}
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-600 max-w-3xl">
            {t(
              locale,
              "How the tiered package system works — registration, upgrades, wallet settlement, and the order lifecycle.",
              "分级套餐体系的运作方式：注册、升级、钱包结算与订单全流程",
            )}
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900">{b.title}</h2>
              <p className="mt-3 text-sm text-gray-700 leading-relaxed">{b.desc}</p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-amber-100 bg-amber-50/40 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-gray-900">
            {t(locale, "Order Lifecycle", "订单生命周期")}
          </h2>
          <ol className="mt-5 grid gap-2 sm:grid-cols-5 text-center text-xs md:text-sm">
            {orderStates.map((state, idx) => (
              <li
                key={state.en}
                className="rounded-lg bg-white border border-amber-200 px-3 py-3 text-amber-900 font-medium"
              >
                <span className="block text-xs text-amber-700">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {t(locale, state.en, state.zh)}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50/60 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-red-800">
            {t(locale, "Fraud Prevention", "防诈骗提示")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-red-900 leading-relaxed">
            <li>
              {t(
                locale,
                "Furao Group will never contact members about “payment exceptions” to request transfers.",
                "富饶集团不会以「付款异常」等名义联系会员要求转账",
              )}
            </li>
            <li>
              {t(
                locale,
                "Never disclose bank card numbers, passwords, or SMS verification codes to anyone claiming to be staff.",
                "请勿向任何自称工作人员的人员泄露银行卡号、密码或短信验证码",
              )}
            </li>
            <li>
              {t(
                locale,
                "Verify all settlement instructions through official customer service.",
                "所有结算指令请通过官方客服核实",
              )}
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
