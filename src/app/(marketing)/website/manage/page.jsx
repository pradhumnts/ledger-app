import { WebsiteManageClient } from "@/components/website/website-manage-client";

export const metadata = {
  title: "Manage your plan",
  description: "See or cancel your MoneyKit plan bought on the web.",
  robots: { index: false, follow: false },
};

export default function WebsiteManagePage() {
  return <WebsiteManageClient />;
}
