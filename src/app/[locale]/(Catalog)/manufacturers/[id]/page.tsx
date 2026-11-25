import ManufacturerDetails from "@/features/manufacturer/components/showManufacturer/showManufacturer";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShowManufacturersPage({
  params,
}: PageProps) {
  const { id } = await params;

  return <ManufacturerDetails id={Number(id)} />;
}