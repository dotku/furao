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
    title: t(locale, "Contact Furao Group", "联系富饶集团"),
    description: t(
      locale,
      "Reach Furao Group for member support, distribution, or B2B partnership via DK Wholesale.",
      "联系富饶集团获取会员支持、分销与 B2B 合作信息（由 DK Wholesale 协助）",
    ),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return (
    <div className="bg-gray-50 py-10 md:py-14">
      <div className="section-container space-y-6">
        <header className="rounded-2xl border border-gray-200 bg-white p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t(locale, "Contact Furao Group", "联系富饶集团")}
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-600 max-w-3xl">
            {t(
              locale,
              "Reach the team for member support, regional distribution, or B2B partnership. North American inquiries are routed through DK Wholesale.",
              "如需会员支持、地区分销或 B2B 合作，请与团队联系。北美区咨询由 DK Wholesale 协助处理",
            )}
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {t(locale, "Furao Group (Hong Kong)", "富饶集团（香港）")}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li>
                <span className="text-gray-500">{t(locale, "Official site", "官方网站")}：</span>
                <a
                  href="https://www.furaohk.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:text-amber-800"
                >
                  www.furaohk.com
                </a>
              </li>
              <li>
                <span className="text-gray-500">{t(locale, "Support", "客户支持")}：</span>
                {t(
                  locale,
                  "Customer service via the official member portal.",
                  "通过官方会员后台联系客服",
                )}
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {t(locale, "DK Wholesale (North America)", "DK Wholesale（北美）")}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li>
                <span className="text-gray-500">{t(locale, "Office", "办公地点")}：</span>
                600 California Street, San Francisco, CA 94108
              </li>
              <li>
                <span className="text-gray-500">{t(locale, "Email", "电子邮箱")}：</span>
                <a
                  href="mailto:dkwholesale2020@gmail.com"
                  className="text-amber-700 hover:text-amber-800"
                >
                  dkwholesale2020@gmail.com
                </a>
              </li>
              <li>
                <span className="text-gray-500">{t(locale, "Partner site", "合作站点")}：</span>
                <a
                  href="https://www.dkwholesale.us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:text-amber-800"
                >
                  www.dkwholesale.us
                </a>
              </li>
            </ul>
          </article>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50/60 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-red-800">
            {t(locale, "Security Reminder", "安全提示")}
          </h2>
          <p className="mt-3 text-sm text-red-900 leading-relaxed">
            {t(
              locale,
              "Furao Group will never request transfers due to so-called payment exceptions. Verify all settlement instructions through official customer service, and never share bank cards, passwords, or SMS codes.",
              "富饶集团不会以「付款异常」要求转账。所有结算指令请通过官方客服核实，请勿向任何人泄露银行卡、密码或短信验证码",
            )}
          </p>
        </section>
      </div>
    </div>
  );
}
