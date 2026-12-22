<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()
                    ? [
                        'id' => $request->user()->id,
                        'name' => $request->user()->name,
                        'email' => $request->user()->email,
                        'phone' => $request->user()->phone,
                        'role' => $request->user()->role,
                        'address' => $request->user()->address,
                        'created_at' => $request->user()->created_at,
                    ]
                    : null,
            ],
            'siteSettings' => [
                'footer' => Setting::getValue('footer', [
                    'brand_description' => "Pure organic honey, ghee, jaggery & natural foods, sourced directly from nature for your family's health.",
                    'hotline' => '09613-821489',
                    'email' => 'support@falaqfood.com',
                    'address' => 'Bosila Future Town, Mohammadpur, Dhaka-1207',
                    'copyright' => 'Copyright © 2026 Falaq Food — All Rights Reserved',
                    'facebook_url' => 'https://facebook.com/falaqfood1',
                    'instagram_url' => '#instagram',
                    'youtube_url' => '#youtube',
                ]),
                'shipping' => Setting::getValue('shipping', [
                    'dhaka_charge' => 60,
                    'outside_charge' => 120,
                    'bkash_number' => '01711-000000',
                    'nagad_number' => '01711-000000',
                    'rocket_number' => '01711-000000-1',
                    'cod_enabled' => true,
                    'bkash_enabled' => true,
                    'nagad_enabled' => true,
                    'rocket_enabled' => true,
                    'card_enabled' => true,
                ]),
                'courier' => Setting::getValue('courier', [
                    'whatsapp_enabled' => true,
                    'whatsapp_number' => '+8809613821489',
                    'whatsapp_greeting' => 'Assalamu Alaikum! I want to know about a product.',
                ]),
                'branding' => Setting::getValue('branding', []),
                'cms' => Setting::getValue('cms', [
                    'site_name' => 'Falaq Food',
                    'tagline' => 'খাঁটি ও নিরাপদ খাবার',
                    'show_categories' => true,
                    'show_featured' => true,
                    'show_why_us' => true,
                    'show_blogs' => true,
                ]),
            ],
        ];
    }
}
