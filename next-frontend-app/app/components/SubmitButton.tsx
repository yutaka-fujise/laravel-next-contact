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

  const handleSubmit = async () => {
  const response = await fetch("http://127.0.0.1/api/contacts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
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