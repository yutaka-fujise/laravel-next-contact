"use client";

import { useRouter } from "next/navigation";

type SubmitButtonProps = {
  contact: {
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
  };
};

export default function SubmitButton({ contact }: SubmitButtonProps) {
  const router = useRouter();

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

  const handleSubmit = async () => {
    // ① CSRF Cookieを取得
    const csrfResponse = await fetch(
      `${BACKEND_URL}/sanctum/csrf-cookie`,
      {
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!csrfResponse.ok) {
      alert("送信準備に失敗しました。");
      return;
    }

    // ② XSRF-TOKENを取得
    const xsrfToken = getCookie("XSRF-TOKEN");

    if (!xsrfToken) {
      alert("CSRFトークンを取得できませんでした。");
      return;
    }

    // ③ お問い合わせ送信
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-XSRF-TOKEN": xsrfToken,
      },
      body: JSON.stringify({
        category_id: contact.category_id,
        first_name: contact.first_name,
        last_name: contact.last_name,
        gender: contact.gender,
        email: contact.email,
        tel: `${contact.tel1}${contact.tel2}${contact.tel3}`,
        address: contact.address,
        building: contact.building,
        detail: contact.detail,
      }),
    });

    if (response.ok) {
      router.push("/thanks");
      return;
    }

    const errorData = await response.json();
    console.log(errorData);
    alert("送信に失敗しました。コンソールを確認してください。");
  };

  return (
    <button
      type="button"
      onClick={handleSubmit}
      className="bg-[#82756a] px-8 py-2 text-white"
    >
      送信
    </button>
  );
}