import Page from "@/layout/Sidebar/index/page";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Page>{children}</Page>;
}
