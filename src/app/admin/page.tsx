import StatsCards from "@/components/admin/StatsCards";
import DashboardProductsTable from "@/components/admin/DashboardProductsTable";
import FadeIn from "@/components/ui/FadeIn";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <FadeIn>
        <h1 className="font-serif text-3xl text-lumina-text">Dashboard</h1>
        <p className="mt-1 text-sm text-lumina-muted">
          Resumen general de la tienda
        </p>
      </FadeIn>

      <StatsCards />
      <DashboardProductsTable />
    </div>
  );
}
