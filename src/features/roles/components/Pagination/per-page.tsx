
type PerPageProps = {
  pageSize: number;
  onPageSizeChange: (pageSize: number) => void;
};

export function PerPage({
  pageSize,
  onPageSizeChange,
}: PerPageProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span>Rows per page</span>

      <select
        className="h-9 rounded-md border bg-background px-2"
        value={pageSize}
        onChange={(event) =>
          onPageSizeChange(Number(event.target.value))
        }
      >
        {[5, 10, 15, 20].map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </div>
  );
}
