<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\IncompleteOrder;
use App\Models\Order;
use App\Models\Page;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AdminController extends Controller
{
    protected function authorizeAdmin(): void
    {
        abort_unless(Auth::user()?->isAdmin(), 403);
    }

    public function index()
    {
        $this->authorizeAdmin();

        $orders = Order::with('items')->latest('id')->get();
        $incompleteOrders = IncompleteOrder::latest('updated_at')->get();
        $products = Product::latestFirst()->get();
        $categories = Category::orderBy('sort_order')->orderBy('id')->get();
        $pages = Page::latest('id')->get();
        $coupons = Coupon::latest('id')->get();
        $customers = User::withCount('orders')->latest('id')->get();

        $totalOrders = $orders->count();
        $totalRevenue = (int) $orders->sum('total');

        $paymentBreakdown = [
            'cod' => (int) $orders->where('payment_method', 'cod')->sum('total'),
            'bkash' => (int) $orders->where('payment_method', 'bkash')->sum('total'),
            'nagad' => (int) $orders->where('payment_method', 'nagad')->sum('total'),
            'rocket' => (int) $orders->where('payment_method', 'rocket')->sum('total'),
            'card' => (int) $orders->where('payment_method', 'card')->sum('total'),
        ];

        $settings = [
            'header_menus' => Setting::getValue('header_menus', [
                ['label' => 'Honey', 'url' => '/shop?category=honey', 'active' => true],
                ['label' => 'Dry Food', 'url' => '/shop?category=dry-food', 'active' => true],
                ['label' => 'Mix Food', 'url' => '/shop?category=mix-food', 'active' => true],
                ['label' => 'Nuts & Seeds', 'url' => '/shop?category=nuts-seeds', 'active' => true],
                ['label' => 'Pickle (আচার)', 'url' => '/shop?category=pickle', 'active' => true],
                ['label' => 'Dates (খেজুর)', 'url' => '/shop?category=dates', 'active' => true],
                ['label' => 'Masala (মসলা কম্বো)', 'url' => '/shop?category=masala', 'active' => true],
                ['label' => 'Tea', 'url' => '/shop?category=tea', 'active' => true],
            ]),
            'seo' => Setting::getValue('seo', [
                'meta_title' => 'Falaq Food | খাঁটি ও নিরাপদ খাবার',
                'meta_description' => 'Pure honey, ghee, dates, jaggery, and organic foods delivered across Bangladesh.',
                'og_image' => '/images/banner-ghee.webp',
                'allow_indexing' => true,
            ]),
            'courier' => Setting::getValue('courier', [
                'steadfast_enabled' => false,
                'steadfast_key' => '',
                'pathao_enabled' => false,
                'pathao_client_id' => '',
                'redx_enabled' => false,
                'whatsapp_enabled' => true,
                'whatsapp_number' => '+8809613821489',
                'whatsapp_greeting' => 'Assalamu Alaikum! I want to know about a product.',
            ]),
            'gateways' => Setting::getValue('gateways', [
                'ssl_enabled' => false,
                'ssl_sandbox' => true,
                'bkash_enabled' => true,
                'bkash_number' => '01711-000000',
                'nagad_enabled' => true,
                'nagad_number' => '01711-000000',
                'rocket_enabled' => true,
                'rocket_number' => '01711-000000-1',
            ]),
            'fraud' => Setting::getValue('fraud', [
                'blocked_phones' => '',
                'blocked_ips' => '',
            ]),
            'notifications' => Setting::getValue('notifications', [
                'alert_email' => 'orders@falaqfood.com',
                'sender_gmail' => '',
                'app_password' => '',
            ]),
            'branding' => Setting::getValue('branding', [
                'site_name' => 'Falaq Food | খাঁটি ও নিরাপদ খাবার',
            ]),
            'admin_profile' => Setting::getValue('admin_profile', [
                'avatar' => '',
            ]),
            'cms' => Setting::getValue('cms', [
                'site_name' => 'Falaq Food',
                'tagline' => 'খাঁটি ও নিরাপদ খাবার',
                'show_categories' => true,
                'show_featured' => true,
                'show_why_us' => true,
                'show_blogs' => true,
            ]),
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
            'pixel' => Setting::getValue('pixel', [
                'meta_pixel_id' => '',
                'meta_test_code' => '',
                'gtm_id' => '',
                'ga4_id' => '',
                'tiktok_id' => '',
                'clarity_id' => '',
            ]),
        ];

        return Inertia::render('AdminDashboard', [
            'stats' => [
                'revenue' => $totalRevenue,
                'orders' => $totalOrders,
                'avg_order' => $totalOrders > 0 ? (int) round($totalRevenue / $totalOrders) : 0,
                'customers' => $customers->where('role', 'customer')->count(),
                'products' => $products->count(),
                'categories' => $categories->count(),
                'pending_orders' => $orders->where('status', 'processing')->count(),
                'delivered_orders' => $orders->where('status', 'delivered')->count(),
                'blogs' => Blog::count(),
            ],
            'paymentBreakdown' => $paymentBreakdown,
            'orders' => $orders,
            'incompleteOrders' => $incompleteOrders,
            'products' => $products,
            'categories' => $categories,
            'pages' => $pages,
            'coupons' => $coupons,
            'customers' => $customers,
            'settings' => $settings,
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'status' => ['required', 'in:processing,confirmed,shipped,delivered,cancelled,trash'],
        ]);
        $order->update(['status' => $validated['status']]);

        return back();
    }

    public function destroyOrder(Order $order)
    {
        $this->authorizeAdmin();
        $order->delete();

        return back();
    }

    public function storeProduct(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'short_description' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],
            'category' => ['required', 'string', 'max:80'],
            'price' => ['required', 'integer', 'min:1'],
            'old_price' => ['nullable', 'integer', 'min:1'],
            'stock' => ['required', 'integer', 'min:0'],
            'is_featured' => ['nullable', 'boolean'],
            'main_image' => ['nullable', 'image', 'max:4096'],
            'gallery_images.*' => ['nullable', 'image', 'max:4096'],
        ]);

        $imagePath = '/images/products/honey-jar.svg';
        if ($request->hasFile('main_image')) {
            $stored = $request->file('main_image')->store('products', 'public');
            $imagePath = '/storage/' . $stored;
        }

        $galleryPaths = [];
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $file) {
                $galleryPaths[] = '/storage/' . $file->store('products/gallery', 'public');
            }
        }

        $discount = null;
        if (! empty($validated['old_price']) && $validated['old_price'] > $validated['price']) {
            $discount = (int) round((($validated['old_price'] - $validated['price']) / $validated['old_price']) * 100);
        }

        $slugBase = Str::slug($validated['name']) ?: 'product';
        $slug = $slugBase . '-' . Str::lower(Str::random(4));

        Product::create([
            'name' => $validated['name'],
            'short_description' => $validated['short_description'] ?? null,
            'description' => $validated['description'] ?? null,
            'slug' => $slug,
            'category' => $validated['category'],
            'price' => $validated['price'],
            'old_price' => $validated['old_price'] ?? null,
            'discount_percent' => $discount,
            'stock' => $validated['stock'],
            'image' => $imagePath,
            'gallery' => count($galleryPaths) > 0 ? $galleryPaths : null,
            'is_featured' => $request->boolean('is_featured', true),
        ]);

        return back();
    }

    public function updateProductStock(Request $request, Product $product)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'stock' => ['required', 'integer', 'min:0'],
        ]);
        $product->update(['stock' => $validated['stock']]);

        return back();
    }

    public function updateProduct(Request $request, Product $product)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:80'],
            'price' => ['required', 'integer', 'min:1'],
            'old_price' => ['nullable', 'integer', 'min:1'],
            'stock' => ['required', 'integer', 'min:0'],
        ]);

        $discount = null;
        if (! empty($validated['old_price']) && $validated['old_price'] > $validated['price']) {
            $discount = (int) round((($validated['old_price'] - $validated['price']) / $validated['old_price']) * 100);
        }

        $product->update([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'price' => $validated['price'],
            'old_price' => $validated['old_price'] ?? null,
            'discount_percent' => $discount,
            'stock' => $validated['stock'],
        ]);

        return back();
    }

    public function toggleProductFeatured(Product $product)
    {
        $this->authorizeAdmin();
        $product->update(['is_featured' => ! $product->is_featured]);

        return back();
    }

    public function destroyProduct(Product $product)
    {
        $this->authorizeAdmin();
        $product->delete();

        return back();
    }

    public function storeCategory(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['nullable', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:1'],
            'is_active' => ['boolean'],
        ]);

        $slug = Str::slug($validated['slug'] ?: $validated['name']);
        Category::updateOrCreate(
            ['slug' => $slug],
            [
                'name' => $validated['name'],
                'description' => $validated['description'] ?? '',
                'sort_order' => $validated['sort_order'] ?? 1,
                'is_active' => $validated['is_active'] ?? true,
            ]
        );

        return back();
    }

    public function destroyCategory(Category $category)
    {
        $this->authorizeAdmin();
        $category->delete();

        return back();
    }

    public function storePage(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['nullable', 'string', 'max:180'],
            'content' => ['required', 'string'],
            'is_published' => ['boolean'],
        ]);

        $slug = Str::slug($validated['slug'] ?: $validated['title']);
        Page::updateOrCreate(
            ['slug' => $slug],
            [
                'title' => $validated['title'],
                'content' => $validated['content'],
                'is_published' => $validated['is_published'] ?? true,
            ]
        );

        return back();
    }

    public function destroyPage(Page $page)
    {
        $this->authorizeAdmin();
        $page->delete();

        return back();
    }

    public function storeCoupon(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:40'],
            'discount_percent' => ['required', 'integer', 'min:1', 'max:99'],
            'min_order' => ['required', 'integer', 'min:0'],
        ]);

        Coupon::updateOrCreate(
            ['code' => strtoupper(trim($validated['code']))],
            [
                'discount_percent' => $validated['discount_percent'],
                'min_order' => $validated['min_order'],
                'is_active' => true,
            ]
        );

        return back();
    }

    public function toggleCoupon(Coupon $coupon)
    {
        $this->authorizeAdmin();
        $coupon->update(['is_active' => ! $coupon->is_active]);

        return back();
    }

    public function destroyCoupon(Coupon $coupon)
    {
        $this->authorizeAdmin();
        $coupon->delete();

        return back();
    }

    public function saveSettings(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'key' => ['required', 'string', 'max:80'],
            'value' => ['required'],
        ]);

        Setting::setValue($validated['key'], $validated['value']);

        return back();
    }

    public function updateAdminAccount(Request $request)
    {
        $this->authorizeAdmin();
        $user = Auth::user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'max:120'],
            'phone' => ['nullable', 'string', 'max:25'],
            'new_password' => ['nullable', 'string', 'min:6'],
            'avatar' => ['nullable', 'string'],
        ]);

        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->phone = $validated['phone'] ?? $user->phone;
        if (! empty($validated['new_password'])) {
            $user->password = Hash::make($validated['new_password']);
        }
        $user->save();

        if (array_key_exists('avatar', $validated)) {
            Setting::setValue('admin_profile', [
                'avatar' => $validated['avatar'] ?? '',
            ]);
        }

        return back();
    }

    public function exportOrders()
    {
        $this->authorizeAdmin();
        $orders = Order::latest('id')->get();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="falaqfood-orders.csv"',
        ];

        $callback = function () use ($orders) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['Order ID', 'Customer', 'Phone', 'Address', 'Payment', 'Total', 'Status', 'Date']);
            foreach ($orders as $o) {
                fputcsv($file, [
                    $o->order_number,
                    $o->customer_name,
                    $o->phone,
                    $o->address,
                    $o->payment_method,
                    $o->total,
                    $o->status,
                    $o->created_at?->toDateTimeString(),
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }

    public function exportProducts()
    {
        $this->authorizeAdmin();
        $products = Product::latestFirst()->get();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="falaqfood-products.csv"',
        ];

        $callback = function () use ($products) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Name', 'Category', 'Price', 'Old Price', 'Stock', 'Image']);
            foreach ($products as $p) {
                fputcsv($file, [$p->id, $p->name, $p->category, $p->price, $p->old_price, $p->stock, $p->image]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }

    public function storeUser(Request $request)
    {
        $this->authorizeAdmin();
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:120', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:25'],
            'role' => ['required', 'in:customer,admin'],
            'password' => ['required', 'string', 'min:6'],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'role' => $validated['role'],
            'password' => Hash::make($validated['password']),
        ]);

        return back();
    }

    public function destroyUser(User $user)
    {
        $this->authorizeAdmin();
        if ($user->id !== Auth::id()) {
            $user->delete();
        }

        return back();
    }

    public function destroyIncompleteOrder(IncompleteOrder $incompleteOrder)
    {
        $this->authorizeAdmin();
        $incompleteOrder->delete();

        return back();
    }

    public function convertIncompleteOrder(IncompleteOrder $incompleteOrder)
    {
        $this->authorizeAdmin();

        $nextNum = Order::where('order_number', 'like', '#%')->count() + 1;
        $orderNumber = '#' . $nextNum;

        $order = Order::create([
            'order_number' => $orderNumber,
            'customer_name' => $incompleteOrder->customer_name ?: 'Guest Customer',
            'phone' => $incompleteOrder->phone ?: 'N/A',
            'address' => $incompleteOrder->address ?: 'Address pending confirmation',
            'delivery_area' => 'dhaka',
            'delivery_charge' => 60,
            'payment_method' => 'cod',
            'subtotal' => $incompleteOrder->subtotal,
            'total' => $incompleteOrder->subtotal + 60,
            'status' => 'processing',
        ]);

        foreach ($incompleteOrder->items ?? [] as $item) {
            $qty = (int) ($item['qty'] ?? 1);
            $price = (int) ($item['price'] ?? 0);
            $order->items()->create([
                'product_id' => $item['id'] ?? null,
                'product_name' => $item['name'] ?? 'Product',
                'price' => $price,
                'qty' => $qty,
                'line_total' => $price * $qty,
            ]);
        }

        $incompleteOrder->delete();

        return back();
    }
}
