<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Coupon;
use App\Models\Page;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Honey', 'slug' => 'honey', 'description' => 'Buy pure natural honey from Falaq Food.', 'sort_order' => 1],
            ['name' => 'Dry Food', 'slug' => 'dry-food', 'description' => 'Healthy dry fruits and organic superfoods.', 'sort_order' => 2],
            ['name' => 'Mix Food', 'slug' => 'mix-food', 'description' => 'Special honey nuts & organic food mixes.', 'sort_order' => 3],
            ['name' => 'Nuts & Seeds', 'slug' => 'nuts-seeds', 'description' => 'Chia seeds, kalojira, almonds & cashews.', 'sort_order' => 4],
            ['name' => 'Pickle (আচার)', 'slug' => 'pickle', 'description' => 'Homemade traditional Bangladeshi pickles.', 'sort_order' => 5],
            ['name' => 'Dates (খেজুর)', 'slug' => 'dates', 'description' => 'Premium Medjool and Ajwa dates.', 'sort_order' => 6],
            ['name' => 'Masala (মসলা কম্বো)', 'slug' => 'masala', 'description' => 'Pure sun-dried spices and Shahi Masala.', 'sort_order' => 7],
            ['name' => 'Tea', 'slug' => 'tea', 'description' => 'Organic Rosella & herbal teas.', 'sort_order' => 8],
            ['name' => 'Jaggery (গুড়)', 'slug' => 'jaggery', 'description' => 'Authentic Rajshahi Patali & Jhola Khejur Gur.', 'sort_order' => 9],
            ['name' => 'Pure Ghee', 'slug' => 'ghee', 'description' => 'Pure homemade Gawa Ghee.', 'sort_order' => 10],
        ];

        foreach ($categories as $cat) {
            Category::updateOrCreate(['slug' => $cat['slug']], $cat);
        }

        Coupon::updateOrCreate(
            ['code' => 'FALAQ10'],
            ['discount_percent' => 10, 'min_order' => 500, 'is_active' => true]
        );

        Page::updateOrCreate(
            ['slug' => 'about-us'],
            [
                'title' => 'About Us',
                'content' => "Falaq Food হলো বাংলাদেশের একটি নির্ভরযোগ্য অর্গানিক ও নিরাপদ খাদ্য সরবরাহকারী প্রতিষ্ঠান।\n\nআমাদের লক্ষ্য হলো শতভাগ খাঁটি মধু, গাওয়া ঘি, খেজুর গুড়, মসলা ও প্রাকৃতিক গ্রোসারি পণ্য ন্যায্যমূল্যে আপনার পরিবারের দোরগোড়ায় পৌঁছে দেওয়া।",
                'is_published' => true,
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'return-policy'],
            [
                'title' => 'Return & Refund Policy',
                'content' => "পণ্য হাতে পাওয়ার পর কোনো ত্রুটি বা সমস্যা থাকলে ডেলিভারির ৭ দিনের মধ্যে আমাদের হটলাইনে (09613-821489) যোগাযোগ করে সহজ রিটার্ন বা রিফান্ড নিতে পারবেন।",
                'is_published' => true,
            ]
        );
    }
}
