"use client";

import { useRouter } from "@/i18n/navigation";
import CreateRole from "@/features/roles/components/create/create-role";
import { useCreateRole } from "@/features/roles/hooks/useCreateRole";

export default function CreateRolesPage() {
  const router = useRouter();
  const createRole = useCreateRole();

  return (
    <main className="min-h-screen w-full p-6">
      <h1 className="mb-4 text-2xl font-bold">Create Role Test</h1>

      <CreateRole
        permissions={[]}
        isPending={createRole.isPending}
        onSubmit={async (payload) => {
          await createRole.mutateAsync(payload);
          router.push("/roles");
        }}
      />
    </main>
  );
}
