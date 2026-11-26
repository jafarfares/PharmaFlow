import MyNotificationDetails from "@/features/notification/components/show-notification/show-my-notification";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShowMyNotificationPage({ params }: PageProps) {
  const { id } = await params;

  return <MyNotificationDetails id={id} />;
}
