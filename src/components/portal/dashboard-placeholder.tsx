import { IconTile } from "@/components/icons";

export function DashboardPlaceholder({ title, next }: { title: string; next: string }) {
  return (
    <>
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <div className="slab mt-8 flex flex-col items-center gap-4 rounded-3xl px-6 py-16 text-center">
        <IconTile name="dashboard" size={84} />
        <p className="font-display text-xl font-semibold">This dashboard is not built yet</p>
        <p className="max-w-sm text-muted">{next}</p>
      </div>
    </>
  );
}
