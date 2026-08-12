<?php

namespace Database\Seeders;

use App\Models\Contact;
use Illuminate\Database\Seeder;

class ContactSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Contact::create([
            'category_id' => 1,
            'first_name' => '太郎',
            'last_name' => '山田',
            'gender' => 1,
            'email' => 'taro@example.com',
            'tel' => '09011111111',
            'address' => '東京都渋谷区',
            'building' => 'サンプルビル101',
            'detail' => 'お問い合わせ内容1',
        ]);

        Contact::create([
            'category_id' => 2,
            'first_name' => '花子',
            'last_name' => '佐藤',
            'gender' => 2,
            'email' => 'hanako@example.com',
            'tel' => '09022222222',
            'address' => '東京都新宿区',
            'building' => 'サンプルビル202',
            'detail' => 'お問い合わせ内容2',
        ]);

        Contact::create([
            'category_id' => 3,
            'first_name' => '一郎',
            'last_name' => '鈴木',
            'gender' => 1,
            'email' => 'ichiro@example.com',
            'tel' => '09033333333',
            'address' => '東京都品川区',
            'building' => null,
            'detail' => 'お問い合わせ内容3',
        ]);

        Contact::create([
            'category_id' => 4,
            'first_name' => '美咲',
            'last_name' => '高橋',
            'gender' => 2,
            'email' => 'misaki@example.com',
            'tel' => '09044444444',
            'address' => '東京都世田谷区',
            'building' => null,
            'detail' => 'お問い合わせ内容4',
        ]);

        Contact::create([
            'category_id' => 5,
            'first_name' => '健太',
            'last_name' => '田中',
            'gender' => 1,
            'email' => 'kenta@example.com',
            'tel' => '09055555555',
            'address' => '東京都杉並区',
            'building' => 'テストマンション303',
            'detail' => 'お問い合わせ内容5',
        ]);

        Contact::create([
            'category_id' => 1,
            'first_name' => '優子',
            'last_name' => '伊藤',
            'gender' => 2,
            'email' => 'yuko@example.com',
            'tel' => '09066666666',
            'address' => '東京都中野区',
            'building' => null,
            'detail' => 'お問い合わせ内容6',
        ]);

        Contact::create([
            'category_id' => 2,
            'first_name' => '翔太',
            'last_name' => '渡辺',
            'gender' => 1,
            'email' => 'shota@example.com',
            'tel' => '09077777777',
            'address' => '東京都練馬区',
            'building' => null,
            'detail' => 'お問い合わせ内容7',
        ]);

        Contact::create([
            'category_id' => 3,
            'first_name' => '愛',
            'last_name' => '中村',
            'gender' => 2,
            'email' => 'ai@example.com',
            'tel' => '09088888888',
            'address' => '東京都目黒区',
            'building' => 'テストハイツ404',
            'detail' => 'お問い合わせ内容8',
        ]);

        Contact::create([
            'category_id' => 4,
            'first_name' => '大輔',
            'last_name' => '小林',
            'gender' => 1,
            'email' => 'daisuke@example.com',
            'tel' => '09099999999',
            'address' => '東京都豊島区',
            'building' => null,
            'detail' => 'お問い合わせ内容9',
        ]);

        Contact::create([
            'category_id' => 5,
            'first_name' => '由美',
            'last_name' => '加藤',
            'gender' => 2,
            'email' => 'yumi@example.com',
            'tel' => '09010101010',
            'address' => '東京都北区',
            'building' => null,
            'detail' => 'お問い合わせ内容10',
        ]);
    }
}