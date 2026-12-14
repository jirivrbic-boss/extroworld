import AdminStats from "@/components/admin/Stats";

export default function AdminDashboardPage() {
	return (
		<div>
			<h1 className="mb-6 text-2xl font-semibold text-white">Přehled</h1>
			<AdminStats />
		</div>
	);
}
