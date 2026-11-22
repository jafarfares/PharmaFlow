import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function HeadButton() {
  return (
    <Button render={<Link href="/roles/create" />}>
      Create Role
    </Button>
  );
}
