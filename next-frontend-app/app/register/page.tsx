"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost/api";

const BACKEND_URL = API_BASE_URL.replace(/\/api\/?$/, "");

function getCookie(name: string): string | null {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find((row) => row.startsWith(`${name}=`));

  if (!cookie) {
    return null;
  }

  return decodeURIComponent(cookie.split("=")[1]);
}

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      // LaravelからCSRF Cookieを取得
      const csrfResponse = await fetch(
        `${BACKEND_URL}/sanctum/csrf-cookie`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!csrfResponse.ok) {
        throw new Error("CSRF Cookieの取得に失敗しました");
      }

      const xsrfToken = getCookie("XSRF-TOKEN");

      if (!xsrfToken) {
        throw new Error("XSRF-TOKENを取得できませんでした");
      }

      // 管理者登録
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": xsrfToken,
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(errorData);

        setError("管理者登録に失敗しました");
        return;
      }

      // 登録成功 → ログイン画面へ
      router.push("/login");
    } catch (error) {
      console.error(error);
      setError("管理者登録中にエラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1ece7] text-[#8b7969]">
      {/* ヘッダー */}
      <header className="relative border-b border-[#eee8e3] bg-white py-5">
        <h1 className="text-center text-3xl font-serif">
          FashionablyLate
        </h1>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="absolute right-10 top-1/2 -translate-y-1/2 border border-[#ddd2c8] px-4 py-1 text-sm text-[#b6a79a]"
        >
          login
        </button>
      </header>

      <main className="mx-auto max-w-xl px-6 py-8">
        <h2 className="mb-8 text-center text-3xl font-serif">
          Register
        </h2>

        <div className="rounded border border-[#ddd2c8] bg-white px-16 py-12">
          {error && (
            <p className="mb-6 text-sm text-red-500">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-7">
              <label
                htmlFor="name"
                className="mb-2 block text-sm"
              >
                お名前
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="例: 山田 太郎"
                className="w-full bg-[#f4f4f4] px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="mb-7">
              <label
                htmlFor="email"
                className="mb-2 block text-sm"
              >
                メールアドレス
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="例: test@example.com"
                className="w-full bg-[#f4f4f4] px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="mb-10">
              <label
                htmlFor="password"
                className="mb-2 block text-sm"
              >
                パスワード
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                placeholder="8文字以上で入力してください"
                className="w-full bg-[#f4f4f4] px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#82756a] px-8 py-2 text-white disabled:opacity-50"
              >
                {isLoading ? "登録中..." : "登録"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}