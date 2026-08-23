"use client";

import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

type Category = {
  id: number;
  content: string;
};

type Contact = {
  id: number;
  first_name: string;
  last_name: string;
  gender: number;
  email: string;
  tel: string;
  address: string;
  building: string | null;
  detail: string;
  category: Category;
};

type ContactsResponse = {
  data: Contact[];
  current_page: number;
  last_page: number;
};

export default function AdminPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [gender, setGender] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState("");
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const fetchContactDetail = async (id: number) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/contacts/${id}`,
        {
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error("お問い合わせ詳細の取得に失敗しました");
      }

      const result: Contact = await response.json();

      setSelectedContact(result);
      setError("");
    } catch (error) {
      console.error(error);
      setError("お問い合わせ詳細の取得に失敗しました");
    }
  };

  const fetchContacts = async (page = 1) => {
    try {
      const params = new URLSearchParams({
        page: String(page),
      });

      if (keyword) {
        params.set("keyword", keyword);
      }

      if (gender) {
        params.set("gender", gender);
      }

      if (categoryId) {
        params.set("category_id", categoryId);
      }

      if (date) {
        params.set("date", date);
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/contacts?${params.toString()}`,
        {
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error("お問い合わせ一覧の取得に失敗しました");
      }

      const result: ContactsResponse = await response.json();

      setContacts(result.data);
      setCurrentPage(result.current_page);
      setLastPage(result.last_page);
      setError("");
    } catch (error) {
      console.error(error);
      setError("お問い合わせ一覧の取得に失敗しました");
    }
  };

  const deleteContact = async (id: number) => {
    try {
      await fetch("http://localhost/sanctum/csrf-cookie", {
        credentials: "include",
      });

      const xsrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("XSRF-TOKEN="))
        ?.split("=")[1];

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/contacts/${id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "X-XSRF-TOKEN": decodeURIComponent(xsrfToken ?? ""),
          },
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error("お問い合わせの削除に失敗しました");
      }

      setSelectedContact(null);
      await fetchContacts(currentPage);
      setError("");
    } catch (error) {
      console.error(error);
      setError("お問い合わせの削除に失敗しました");
    }
  };

  const exportContacts = async () => {
    try {
      const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/contacts/export`,
  {
    credentials: "include",
    headers: {
      Accept: "text/csv",
    },
  }
);

if (response.status === 401) {
  window.location.href = "/login";
  return;
}

if (!response.ok) {
  throw new Error("CSVエクスポートに失敗しました");
}

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "contacts.csv";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      setError("");
    } catch (error) {
      console.error(error);
      setError("CSVエクスポートに失敗しました。再度ログインしてください。");
    }
  };

  const handleReset = async () => {
    setKeyword("");
    setGender("");
    setCategoryId("");
    setDate("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/contacts?page=1`,
        {
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error("お問い合わせ一覧の取得に失敗しました");
      }

      const result: ContactsResponse = await response.json();

      setContacts(result.data);
      setCurrentPage(result.current_page);
      setLastPage(result.last_page);
      setError("");
    } catch (error) {
      console.error(error);
      setError("お問い合わせ一覧の取得に失敗しました");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const genderLabel = (gender: number) => {
    if (gender === 1) return "男性";
    if (gender === 2) return "女性";
    return "その他";
  };

  return (
    <div className="min-h-screen bg-white text-[#8b7969]">
      {/* ヘッダー */}
      <header className="relative border-b border-[#eee8e3] py-5">
        <h1 className="text-center text-3xl font-serif">
          FashionablyLate
        </h1>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="absolute right-10 top-1/2 -translate-y-1/2 border border-[#ddd2c8] px-5 py-1 text-sm text-[#b6a79a]"
        >
          logout
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <h2 className="mb-8 text-center text-3xl font-serif font-bold">
          Admin
        </h2>

        {/* 検索欄 */}
        <div className="mb-6 flex items-center gap-4">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="名前やメールアドレスを入力してください"
            className="h-11 flex-[2] border border-[#e3ddd8] bg-[#fafafa] px-4 text-sm outline-none"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="h-11 flex-1 border border-[#e3ddd8] bg-[#f7f5f3] px-3 text-sm outline-none"
          >
            <option value="">性別</option>
            <option value="1">男性</option>
            <option value="2">女性</option>
            <option value="3">その他</option>
          </select>

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="h-11 flex-[1.4] border border-[#e3ddd8] bg-[#f7f5f3] px-3 text-sm outline-none"
          >
            <option value="">お問い合わせの種類</option>
            <option value="1">商品のお届けについて</option>
            <option value="2">商品の交換について</option>
            <option value="3">商品トラブル</option>
            <option value="4">ショップへのお問い合わせ</option>
            <option value="5">その他</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 flex-1 border border-[#e3ddd8] bg-[#f7f5f3] px-3 text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => fetchContacts(1)}
            className="h-11 bg-[#8b7969] px-7 text-white"
          >
            検索
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="h-11 bg-[#d9c9bb] px-7 text-white"
          >
            リセット
          </button>
        </div>

        {/* エクスポート・ページネーション */}
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={exportContacts}
            className="bg-[#eee9e5] px-5 py-2 text-sm"
          >
            エクスポート
          </button>

          <div className="flex">
            {Array.from({ length: lastPage }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => fetchContacts(page)}
                  className={`h-8 w-8 border border-[#e0d8d1] text-sm ${
                    page === currentPage
                      ? "bg-[#8b7969] text-white"
                      : "bg-white"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="mb-4 text-red-600">{error}</p>}

        {/* 一覧 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#8b7969] text-white">
                <th className="px-6 py-3 text-left">お名前</th>
                <th className="px-6 py-3 text-left">性別</th>
                <th className="px-6 py-3 text-left">
                  メールアドレス
                </th>
                <th className="px-6 py-3 text-left">
                  お問い合わせの種類
                </th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {contacts.map((contact) => (
                <tr
                  key={contact.id}
                  className="border-b border-[#eee8e3]"
                >
                  <td className="px-6 py-4">
                    {contact.last_name} {contact.first_name}
                  </td>

                  <td className="px-6 py-4">
                    {genderLabel(contact.gender)}
                  </td>

                  <td className="px-6 py-4">
                    {contact.email}
                  </td>

                  <td className="px-6 py-4">
                    {contact.category.content}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => fetchContactDetail(contact.id)}
                      className="border border-[#e3d8cf] px-4 py-1 text-sm text-[#b29e8c]"
                    >
                      詳細
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="relative w-[700px] bg-white px-16 py-12 shadow-lg">
            <button
              type="button"
              onClick={() => setSelectedContact(null)}
              className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#8b7969] text-[#8b7969]"
            >
              ×
            </button>

            <div className="space-y-6 text-sm">
              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">お名前</p>
                <p>
                  {selectedContact.last_name} {selectedContact.first_name}
                </p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">性別</p>
                <p>{genderLabel(selectedContact.gender)}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">メールアドレス</p>
                <p>{selectedContact.email}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">電話番号</p>
                <p>{selectedContact.tel}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">住所</p>
                <p>{selectedContact.address}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">建物名</p>
                <p>{selectedContact.building || "-"}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">お問い合わせの種類</p>
                <p>{selectedContact.category.content}</p>
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                <p className="font-bold">お問い合わせ内容</p>
                <p>{selectedContact.detail}</p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => deleteContact(selectedContact.id)}
                className="bg-red-700 px-6 py-2 text-white"
              >
                削除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}