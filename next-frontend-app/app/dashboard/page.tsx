import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">ダッシュボード</h1>

      <div className="rounded-lg bg-white p-6 shadow">
        <p className="text-gray-600">
          ようこそ、{session.user?.name}さん！
        </p>

        <p className="mt-2 text-gray-600">
          このページは認証されたユーザーのみアクセスできます。
        </p>
      </div>
    </div>
  );
}