import GovernorateDetails from "@/features/governorate/components/show-governorate/show-governorate";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShowGovernoratePage({ params }: PageProps) {
  const { id } = await params;

  return <GovernorateDetails id={Number(id)} />;
}
