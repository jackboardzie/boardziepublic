import dynamic from "next/dynamic";
import CallToActions from "../components/common/CallToActions";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
import DefaultFooter from "../components/footer/footer-5";
import WhyChoose from "../components/home/home-6/BlockGuide";
import Block1 from "../components/about/Block1";
import Image from "next/image";
import Counter from "../components/counter/Counter";
import Team1 from "../components/team/Team1";
import Testimonial from "../components/home/home-6/Testimonial";
import Counter2 from "../components/counter/Counter2";
import Brand from "../components/brand/Brand";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
const tiers = [
  {
    name: "Basic",
    id: "tier-basic",
    href: "#",
    priceMonthly: "$15",
    description:
      "Perfect for sign owners on a budget or companies just looking for passive exposure.",
    features: [
      "Google Streetview imagery",
      "Your contact info",
      "Basic map icons",
    ],
    featured: false,
  },
  {
    name: "Standard",
    id: "tier-standard",
    href: "#",
    priceMonthly: "$25",
    description:
      "Great for small to mid-sized sign operators who want to actively manage their inventory on Boardzie.",
    features: [
      "Streetview imagery",
      "Contact info",
      "Customizable map icons",
      "Up to three static images per sign",
    ],
    featured: false,
  },
  {
    name: "Premium",
    id: "tier-premium",
    href: "#",
    priceMonthly: "$75",
    description:
      "Includes up to five images per sign structure, one video, and a Boardzie name plate for each sign face.",
    features: [
      "Up to five images per sign",
      "One video",
      "Boardzie name plate for each sign face",
    ],
    featured: true,
  },
  {
    name: "Pro",
    id: "tier-pro",
    href: "#",
    priceMonthly: "$175",
    description:
      "Unleash the full power of Boardzie with additional branding and customization options.",
    features: [
      "All Premium features",
      "Boardzie.com email",
      "Custom Boardzie subdomain",
      "Minimum of 10 sign structures",
    ],
    featured: false,
  },
  {
    name: "Partner with Boardzie",
    id: "tier-partner",
    href: "#",
    priceMonthly: "Negotiated",
    description: "Custom solutions tailored to your unique business needs.",
    features: [
      "Custom pricing and features",
      "Personalized consultation",
      "Scalable solutions",
    ],
    featured: false,
  },
];

const About = () => {
  const { t } = useTranslation();

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }
  return (
    <>
      <Seo pageTitle="Pricing" />
      {/* header top margin */}

      <DefaultHeader />
      {/* End Header 1 */}

      <div className="relative isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-3 -z-10 transform-gpu overflow-hidden px-36 blur-3xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="mx-auto aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
          />
        </div>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base/7 font-semibold text-indigo-600">Pricing</h2>
          <p className="mt-2 text-balance text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
            Choose the right plan for you
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg font-medium text-gray-600 sm:text-xl/8">
          Choose an affordable plan that’s packed with the best features for
          maximizing your billboard visibility, attracting advertisers, and
          boosting your revenue.
        </p>
        <div className="mx-auto mt-16 grid max-w-lg xl:max-w-max grid-cols-1 items-center gap-y-6 sm:mt-20 sm:gap-y-0 xl:grid-cols-5">
          {tiers.map((tier, tierIdx) => (
            <div
              key={tier.id}
              className={classNames(
                tier.featured
                  ? "relative bg-gray-900 shadow-2xl xl:scale-110"
                  : "bg-white/60 sm:mx-8 xl:mx-0",
                tier.featured
                  ? ""
                  : tierIdx === 0
                  ? "rounded-t-3xl sm:rounded-b-none xl:rounded-bl-3xl xl:rounded-tr-none"
                  : tierIdx === 1
                  ? "sm:rounded-t-none xl:rounded-br-none xl:rounded-tl-3xl"
                  : "sm:rounded-t-none xl:rounded-bl-none xl:rounded-tr-3xl",
                "rounded-3xl p-8 ring-1 ring-gray-900/10 sm:p-10"
              )}
            >
              <h3
                id={tier.id}
                className={classNames(
                  tier.featured ? "text-indigo-400" : "text-indigo-600",
                  tierIdx == tiers.length - 1 ? "text-base/5" : "text-base/7",
                  " font-semibold"
                )}
              >
                {tier.name}
              </h3>
              <p className="mt-4 flex items-baseline gap-x-2">
                <span
                  className={classNames(
                    tier.featured ? "text-white" : "text-gray-900",
                    " font-semibold tracking-tight",
                    tierIdx == tiers.length - 1 ? "text-2xl" : "text-5xl"
                  )}
                >
                  {tier.priceMonthly}
                </span>
                {tierIdx != tiers.length - 1 && (
                  <span
                    className={classNames(
                      tier.featured ? "text-gray-400" : "text-gray-500",
                      "text-base"
                    )}
                  >
                    /month
                  </span>
                )}
              </p>
              <p
                className={classNames(
                  tier.featured ? "text-gray-300" : "text-gray-600",
                  "mt-6 text-base/7"
                )}
              >
                {tier.description}
              </p>
              <ul
                role="list"
                className={classNames(
                  tier.featured ? "text-gray-300" : "text-gray-600",
                  "mt-8 space-y-3 text-sm/6 sm:mt-10"
                )}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={tier.href}
                aria-describedby={tier.id}
                className={classNames(
                  tier.featured
                    ? "bg-indigo-500 text-white shadow-sm hover:bg-indigo-400 focus-visible:outline-indigo-500"
                    : "text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 focus-visible:outline-indigo-600",
                  "mt-8 block rounded-md px-3.5 py-2.5 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:mt-10"
                )}
              >
                Get started today
              </a>
            </div>
          ))}
        </div>
      </div>
      <section className="pt-60">
        <div className="container">
          <div className="border-bottom-light pb-40">
            <div className="row y-gap-30 justify-center text-center">
              <Counter />
            </div>
          </div>
        </div>
      </section>
      {/* End counter Section */}

      {/*<section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Our Team</h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>
          </div>
          <div className=" pt-40 js-section-slider">
            <div className="item_gap-x30">
              <Team1 />
            </div>
          </div>
        </div>
      </section> */}
      {/* End team section */}

      <section className="section-bg layout-pt-lg layout-pb-lg">
        <div className="section-bg__item -mx-20 bg-light-2" />
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">
                  {t("Overheard_from_Travelers")}
                </h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  {t("special_offers_1")}
                </p>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="overflow-hidden pt-80 js-section-slider">
            <div className="item_gap-x30">
              <Testimonial />
            </div>
          </div>
          {/* End .overflow-hidden */}

          <div className="row y-gap-30 items-center pt-40 sm:pt-20">
            <div className="col-xl-4">
              <Counter2 />
            </div>
            {/* End .col */}

            <div className="col-xl-8">
              <div className="row y-gap-30 justify-between items-center">
                <Brand />
              </div>
            </div>
            {/* End .col */}
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End testimonial section */}

      {/* <CallToActions /> */}
      {/* End Call To Actions Section */}

      <DefaultFooter />
      {/* End Call To Actions Section */}
    </>
  );
};

export default dynamic(() => Promise.resolve(About), { ssr: false });
