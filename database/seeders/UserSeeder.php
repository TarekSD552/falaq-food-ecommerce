<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['role' => 'admin'],
            [
                'name' => 'admin',
                'email' => 'admin@falaqfood.com',
                'phone' => '01711000000',
                'role' => 'admin',
                'password' => Hash::make('admin123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'customer@falaqfood.com'],
            [
                'name' => 'Demo Customer',
                'phone' => '01700000000',
                'role' => 'customer',
                'password' => Hash::make('password'),
            ]
        );
    }
}
