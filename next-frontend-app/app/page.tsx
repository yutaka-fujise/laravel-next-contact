import ContactForm from "./components/ContactForm";
import { Category } from "@/types/category";

type PageProps = {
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

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;

  const response = await fetch("http://localhost/api/categories");
  const categories: Category[] = await response.json();

  return (
    <main className="min-h-screen bg-white text-[#8b7969]">
      <header className="border-b border-[#eee] py-4 text-center">
        <h1 className="font-serif text-3xl">FashionablyLate</h1>
      </header>

      <section className="mx-auto max-w-3xl py-10">
        <h2 className="mb-8 text-center font-serif text-2xl">Contact</h2>

        <ContactForm
          categories={categories}
          defaultValues={params}
        />
      </section>
    </main>
  );
}