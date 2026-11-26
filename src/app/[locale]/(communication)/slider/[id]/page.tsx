import SliderDetails from "@/features/slider/components/show-slider/show-slider";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShowSliderPage({ params }: PageProps) {
  const { id } = await params;

  return <SliderDetails id={Number(id)} />;
}
