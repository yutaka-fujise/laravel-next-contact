<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => '管理者',
            'email' => 'test@example.com',
            'password' => 'password',
        ]);
    }
}