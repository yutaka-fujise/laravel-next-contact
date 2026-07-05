import { Category } from "@/types/category";
import SubmitButton from "@/app/components/SubmitButton";

type ConfirmPageProps = {
  searchParams: Promise<{
    category_id?: string;
    first_name?: string;
    last_name?: string;
    gender?: string;
    email?: string;
    tel1?: string;
    tel2?: string;
    tel3?: string;
    address?: string;
    building?: string;
    detail?: string;
  }>;
};

export default async function ConfirmPage({ searchParams }: ConfirmPageProps) {
  const params = await searchParams;

  const genderLabels: Record<string, string> = {
    "1": "男性",
    "2": "女性",
    "3": "その他",
  };

  const genderLabel = params.gender ? genderLabels[params.gender] : "";

  const response = await fetch("http://localhost/api/categories");
  const categories: Category[] = await response.json();

  const selectedCategory = categories.find(
    (category) => String(category.id) === params.category_id
  );

  return (
    <main className="min-h-screen bg-white text-[#8b7969]">
      <header className="border-b border-[#eee] py-4 text-center">
        <h1 className="font-serif text-3xl">FashionablyLate</h1>
      </header>

      <section className="mx-auto max-w-3xl py-10">
        <h2 className="mb-8 text-center font-serif text-2xl">Confirm</h2>

        <div className="space-y-4 border border-[#ddd] p-8">
          <p>
            お名前：{params.first_name} {params.last_name}
          </p>
          <p>性別：{genderLabel}</p>
          <p>メールアドレス：{params.email}</p>
          <p>
            電話番号：{params.tel1}-{params.tel2}-{params.tel3}
          </p>
          <p>住所：{params.address}</p>
          <p>建物名：{params.building}</p>
          <p>お問い合わせの種類：{selectedCategory?.content}</p>
          <p>お問い合わせ内容：{params.detail}</p>
        </div>

        <div className="mt-8 flex justify-center gap-6">
          <a
            href={`/?${new URLSearchParams(params).toString()}`}
            className="border border-[#82756a] px-8 py-2 text-[#82756a]"
          >
            修正
          </a>

          <SubmitButton contact={params} />
        </div>
      </section>
    </main>
  );
}