"use client";

import { Category } from "@/types/category";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  first_name: z
    .string()
    .min(1, "名を入力してください")
    .max(8, "名は8文字以内で入力してください"),
  last_name: z
    .string()
    .min(1, "姓を入力してください")
    .max(8, "姓は8文字以内で入力してください"),
  gender: z
    .string({
      error: "性別を選択してください",
    })
    .min(1, "性別を選択してください"),
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("メールアドレス形式で入力してください"),
  tel1: z.string().min(1, "電話番号を入力してください"),
  tel2: z.string().min(1, "電話番号を入力してください"),
  tel3: z.string().min(1, "電話番号を入力してください"),
  address: z.string().min(1, "住所を入力してください"),
  building: z.string().optional(),
  category_id: z
    .string()
    .min(1, "お問い合わせの種類を選択してください"),
  detail: z
    .string()
    .min(1, "お問い合わせ内容を入力してください")
    .max(120, "お問い合わせ内容は120文字以内で入力してください"),
});

type ContactFormData = z.infer<typeof contactSchema>;

type ContactFormProps = {
  categories: Category[];
  defaultValues?: Partial<ContactFormData>;
};

export default function ContactForm({
  categories,
  defaultValues,
}: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      first_name: defaultValues?.first_name ?? "",
      last_name: defaultValues?.last_name ?? "",
      gender: defaultValues?.gender ?? "",
      email: defaultValues?.email ?? "",
      tel1: defaultValues?.tel1 ?? "",
      tel2: defaultValues?.tel2 ?? "",
      tel3: defaultValues?.tel3 ?? "",
      address: defaultValues?.address ?? "",
      building: defaultValues?.building ?? "",
      category_id: defaultValues?.category_id ?? "",
      detail: defaultValues?.detail ?? "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const params = new URLSearchParams(data).toString();
    window.location.href = `/confirm?${params}`;
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          お名前 <span className="text-red-300">※</span>
        </label>

        <div>
          <div className="grid grid-cols-2 gap-6">
            <input
              {...register("last_name")}
              className="bg-[#f4f4f4] px-4 py-2"
              placeholder="例: 山田"
            />

            <input
              {...register("first_name")}
              className="bg-[#f4f4f4] px-4 py-2"
              placeholder="例: 太郎"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <p className="text-sm text-red-400">
              {errors.last_name?.message}
            </p>
            <p className="text-sm text-red-400">
              {errors.first_name?.message}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          性別 <span className="text-red-300">※</span>
        </label>

        <div>
          <div className="flex gap-8">
            <label>
              <input type="radio" value="1" {...register("gender")} /> 男性
            </label>
            <label>
              <input type="radio" value="2" {...register("gender")} /> 女性
            </label>
            <label>
              <input type="radio" value="3" {...register("gender")} /> その他
            </label>
          </div>
          <p className="text-sm text-red-400">{errors.gender?.message}</p>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          メールアドレス <span className="text-red-300">※</span>
        </label>

        <div>
          <input
            {...register("email")}
            className="w-full bg-[#f4f4f4] px-4 py-2"
            placeholder="例: test@example.com"
          />
          <p className="text-sm text-red-400">{errors.email?.message}</p>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          電話番号 <span className="text-red-300">※</span>
        </label>

        <div>
          <div className="grid grid-cols-3 gap-4">
            <input
              {...register("tel1")}
              className="bg-[#f4f4f4] px-4 py-2"
              placeholder="080"
            />
            <input
              {...register("tel2")}
              className="bg-[#f4f4f4] px-4 py-2"
              placeholder="1234"
            />
            <input
              {...register("tel3")}
              className="bg-[#f4f4f4] px-4 py-2"
              placeholder="5678"
            />
          </div>
          <p className="text-sm text-red-400">
            {errors.tel1?.message ||
              errors.tel2?.message ||
              errors.tel3?.message}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          住所 <span className="text-red-300">※</span>
        </label>

        <div>
          <input
            {...register("address")}
            className="w-full bg-[#f4f4f4] px-4 py-2"
            placeholder="例: 東京都渋谷区千駄ヶ谷1-2-3"
          />
          <p className="text-sm text-red-400">{errors.address?.message}</p>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>建物名</label>

        <div>
          <input
            {...register("building")}
            className="w-full bg-[#f4f4f4] px-4 py-2"
            placeholder="例: 千駄ヶ谷マンション101"
          />
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          お問い合わせの種類 <span className="text-red-300">※</span>
        </label>

        <div>
          <select
            {...register("category_id")}
            className="w-full bg-[#f4f4f4] px-4 py-2"
          >
            <option value="">選択してください</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.content}
              </option>
            ))}
          </select>
          <p className="text-sm text-red-400">
            {errors.category_id?.message}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] items-start gap-6">
        <label>
          お問い合わせ内容 <span className="text-red-300">※</span>
        </label>

        <div>
          <textarea
            {...register("detail")}
            className="h-32 w-full bg-[#f4f4f4] px-4 py-2"
            placeholder="お問い合わせ内容をご記載ください"
          />
          <p className="text-sm text-red-400">{errors.detail?.message}</p>
        </div>
      </div>

      <div className="text-center">
        <button className="bg-[#82756a] px-8 py-2 text-white">
          確認画面
        </button>
      </div>
    </form>
  );
}