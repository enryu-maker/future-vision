import type { Metadata } from "next";
import { PageSchema } from "@/components/structured-data";
import { pageMetadata } from "@/data/seo";

const contactSeo = pageMetadata({
  title: "Contact Our Event Planners in Dubai, UAE",
  description:
    "Contact Future Vision Events to plan your corporate event, wedding or exhibition. Call +971-56-9401230 or visit our offices in Dubai, Sharjah and Abu Dhabi.",
  path: "/contact",
});

export const metadata: Metadata = {
  ...contactSeo,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageSchema name="Contact" path="/contact" />
      {children}
    </>
  );
}
