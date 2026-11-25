import CategoryDetailsContainer from "@/features/categories/components/show-categories/show-categories";
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShowCategoriesPage({
  params,
}: PageProps) {
  const { id } = await params;

  return <CategoryDetailsContainer id={Number(id)} />;
}