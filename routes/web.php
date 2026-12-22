<?php

use App\Http\Controllers\AdminController;
use App\Models\Blog;
use App\Models\IncompleteOrder;
use App\Models\Order;
use App\Models\Page;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $products = Product::query()
        ->latestFirst()
        ->take(20)
        ->get();

    $blogs = Blog::query()
        ->latestFirst()
        ->get();

    return Inertia::render('Home', [
        'products' => $products,
        'blogs' => $blogs,
    ]);
});

Route::get('/shop', function (Request $request) {
    $category = $request->query('category');
    $search = $request->query('q');
    $minPrice = $request->filled('min_price') ? (int) $request->query('min_price') : null;
    $maxPrice = $request->filled('max_price') ? (int) $request->query('max_price') : null;
    $onSale = $request->boolean('on_sale');
    $inStock = $request->boolean('in_stock');
    $sort = $request->query('sort', 'latest');

    $query = Product::query()
        ->when($category, fn ($q) => $q->where('category', $category))
        ->when($search, fn ($q) => $q->where('name', 'like', "%{$search}%"))
        ->when($minPrice !== null, fn ($q) => $q->where('price', '>=', $minPrice))
        ->when($maxPrice !== null, fn ($q) => $q->where('price', '<=', $maxPrice))
        ->when($onSale, fn ($q) => $q->whereNotNull('discount_percent')->where('discount_percent', '>', 0))
        ->when($inStock, fn ($q) => $q->where('stock', '>', 0));

    match ($sort) {
        'price_asc' => $query->orderBy('price')->orderByDesc('id'),
        'price_desc' => $query->orderByDesc('price')->orderByDesc('id'),
        'discount' => $query->orderByDesc('discount_percent')->orderByDesc('id'),
        default => $query->latestFirst(),
    };

    $products = $query->get();

    $recentlyViewed = Product::query()
        ->latestFirst()
        ->take(6)
        ->get();

    return Inertia::render('Shop', [
        'products' => $products,
        'recentlyViewed' => $recentlyViewed,
        'activeCategory' => $category ?? '',
        'searchQuery' => $search ?? '',
        'filters' => [
            'min_price' => $minPrice ?? 0,
            'max_price' => $maxPrice ?? 2500,
            'on_sale' => $onSale,
            'in_stock' => $inStock,
            'sort' => $sort,
        ],
    ]);
});

Route::get('/product/{slug}', function (string $slug) {
    $product = Product::where('slug', $slug)->firstOrFail();

    $relatedProducts = Product::query()
        ->where('id', '!=', $product->id)
        ->where('category', $product->category)
        ->latestFirst()
        ->take(5)
        ->get();

    if ($relatedProducts->count() < 5) {
        $extra = Product::query()
            ->where('id', '!=', $product->id)
            ->whereNotIn('id', $relatedProducts->pluck('id'))
            ->latestFirst()
            ->take(5 - $relatedProducts->count())
            ->get();

        $relatedProducts = $relatedProducts->concat($extra);
    }

    return Inertia::render('ProductShow', [
        'product' => $product,
        'relatedProducts' => $relatedProducts,
    ]);
});

Route::get('/blog', function () {
    $blogs = Blog::query()
        ->latestFirst()
        ->get();

    return Inertia::render('BlogIndex', [
        'blogs' => $blogs,
    ]);
});

Route::get('/blog/{slug}', function (string $slug) {
    $blog = Blog::where('slug', $slug)->firstOrFail();
    $blog->increment('views');
    $blog->refresh();

    $relatedBlogs = Blog::query()
        ->where('id', '!=', $blog->id)
        ->latestFirst()
        ->take(3)
        ->get();

    return Inertia::render('BlogShow', [
        'blog' => $blog,
        'relatedBlogs' => $relatedBlogs,
    ]);
});

Route::get('/offers', function () {
    $products = Product::query()
        ->whereNotNull('discount_percent')
        ->where('discount_percent', '>', 0)
        ->latestFirst()
        ->get();

    return Inertia::render('Offers', [
        'products' => $products,
    ]);
});

Route::get('/track-order', function (Request $request) {
    $rawInput = trim((string) $request->query('order', ''));
    $order = null;

    if ($rawInput !== '') {
        $normalized = '#' . ltrim($rawInput, '#');
        $order = Order::with('items')
            ->where('order_number', $rawInput)
            ->orWhere('order_number', $normalized)
            ->orWhere('order_number', strtoupper($rawInput))
            ->orWhere('phone', $rawInput)
            ->latest('id')
            ->first();
    }

    return Inertia::render('TrackOrder', [
        'searchedOrder' => $rawInput,
        'order' => $order,
    ]);
});

Route::get('/checkout', function () {
    return Inertia::render('Checkout');
});

Route::post('/checkout/draft', function (Request $request) {
    $name = trim((string) $request->input('customer_name', ''));
    $phone = trim((string) $request->input('phone', ''));
    $items = $request->input('items', []);

    if (($name === '' && strlen($phone) < 5) || empty($items)) {
        return response()->json(['saved' => false]);
    }

    $subtotal = collect($items)->sum(fn ($i) => ((int) ($i['price'] ?? 0)) * ((int) ($i['qty'] ?? 1)));

    IncompleteOrder::updateOrCreate(
        ['session_token' => $request->session()->getId()],
        [
            'customer_name' => $name ?: null,
            'phone' => $phone ?: null,
            'address' => $request->input('address'),
            'items' => $items,
            'subtotal' => $subtotal,
            'status' => 'abandoned',
        ]
    );

    return response()->json(['saved' => true]);
});

Route::post('/checkout/coupon', function (Request $request) {
    $code = strtoupper(trim((string) $request->input('code', '')));
    $subtotal = (int) $request->input('subtotal', 0);

    if ($code === '') {
        return response()->json(['valid' => false, 'message' => 'Please enter a coupon code.'], 422);
    }

    $coupon = \App\Models\Coupon::whereRaw('UPPER(code) = ?', [$code])
        ->where('is_active', true)
        ->first();

    if (! $coupon) {
        return response()->json(['valid' => false, 'message' => 'Invalid or inactive coupon code.'], 422);
    }

    if ($coupon->min_order > 0 && $subtotal < $coupon->min_order) {
        return response()->json([
            'valid' => false,
            'message' => "Minimum order ৳{$coupon->min_order} required for this coupon.",
        ], 422);
    }

    $discountAmount = (int) round(($subtotal * $coupon->discount_percent) / 100);

    return response()->json([
        'valid' => true,
        'code' => $coupon->code,
        'discount_percent' => $coupon->discount_percent,
        'discount_amount' => $discountAmount,
        'message' => "Coupon {$coupon->code} applied ({$coupon->discount_percent}% OFF)!",
    ]);
});

Route::post('/checkout', function (Request $request) {
    $isMfs = in_array($request->input('payment_method'), ['bkash', 'nagad', 'rocket'], true);

    $validated = $request->validate([
        'customer_name' => ['required', 'string', 'max:120'],
        'phone' => ['required', 'string', 'min:6', 'max:25'],
        'address' => ['required', 'string', 'max:500'],
        'delivery_area' => ['required', 'string', 'max:60'],
        'payment_method' => ['required', 'in:cod,bkash,nagad,rocket,card'],
        'sender_number' => [$isMfs ? 'required' : 'nullable', 'string', 'max:25'],
        'transaction_id' => [$isMfs ? 'required' : 'nullable', 'string', 'max:100'],
        'payment_screenshot' => ['nullable', 'image', 'max:4096'],
        'note' => ['nullable', 'string', 'max:500'],
        'coupon_code' => ['nullable', 'string', 'max:50'],
        'items' => ['required', 'array', 'min:1'],
        'items.*.id' => ['nullable', 'integer'],
        'items.*.qty' => ['required', 'integer', 'min:1', 'max:99'],
    ]);

    $screenshotPath = null;
    if ($request->hasFile('payment_screenshot')) {
        $screenshotPath = $request->file('payment_screenshot')->store('payments', 'public');
    }

    $fraud = Setting::getValue('fraud', []);
    $blockedPhones = array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', (string) ($fraud['blocked_phones'] ?? ''))));
    $blockedIps = array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', (string) ($fraud['blocked_ips'] ?? ''))));
    if (in_array(trim($validated['phone']), $blockedPhones, true) || in_array($request->ip(), $blockedIps, true)) {
        return back()->withErrors(['phone' => 'Your phone number or IP is restricted from placing orders.']);
    }

    $order = DB::transaction(function () use ($validated, $screenshotPath) {
        $subtotal = 0;
        $lineItems = [];

        foreach ($validated['items'] as $row) {
            $product = ! empty($row['id']) ? Product::find($row['id']) : null;
            $unitPrice = $product ? (int) $product->price : 0;
            $name = $product ? $product->name : 'Falaq Food Product';
            $qty = (int) $row['qty'];
            $lineTotal = $unitPrice * $qty;
            $subtotal += $lineTotal;

            $lineItems[] = [
                'product_id' => $product?->id,
                'product_name' => $name,
                'price' => $unitPrice,
                'qty' => $qty,
                'line_total' => $lineTotal,
            ];
        }

        $shipping = Setting::getValue('shipping', ['dhaka_charge' => 60, 'outside_charge' => 120]);
        $zones = is_array($shipping['zones'] ?? null) ? $shipping['zones'] : [];
        $matchedZone = collect($zones)->firstWhere('id', $validated['delivery_area']);
        if ($matchedZone) {
            $freeAbove = (int) ($matchedZone['free_above'] ?? 0);
            $deliveryCharge = ($freeAbove > 0 && $subtotal >= $freeAbove)
                ? 0
                : (int) ($matchedZone['rate'] ?? 0);
        } else {
            $deliveryCharge = $validated['delivery_area'] === 'dhaka'
                ? (int) ($shipping['dhaka_charge'] ?? 60)
                : (int) ($shipping['outside_charge'] ?? 120);
        }
        $discount = 0;
        if (! empty($validated['coupon_code'])) {
            $coupon = \App\Models\Coupon::whereRaw('UPPER(code) = ?', [strtoupper(trim($validated['coupon_code']))])
                ->where('is_active', true)
                ->first();
            if ($coupon && ($coupon->min_order <= 0 || $subtotal >= $coupon->min_order)) {
                $discount = (int) round(($subtotal * $coupon->discount_percent) / 100);
            }
        }

        $total = max(0, $subtotal - $discount) + $deliveryCharge;

        $nextNum = Order::where('order_number', 'like', '#%')->count() + 1;
        $orderNumber = '#' . $nextNum;

        $order = Order::create([
            'user_id' => Auth::id(),
            'order_number' => $orderNumber,
            'customer_name' => $validated['customer_name'],
            'phone' => $validated['phone'],
            'address' => $validated['address'],
            'delivery_area' => $validated['delivery_area'],
            'delivery_charge' => $deliveryCharge,
            'payment_method' => $validated['payment_method'],
            'sender_number' => $validated['sender_number'] ?? null,
            'transaction_id' => $validated['transaction_id'] ?? null,
            'payment_screenshot' => $screenshotPath,
            'note' => $validated['note'] ?? null,
            'subtotal' => $subtotal,
            'total' => $total,
            'status' => 'processing',
        ]);

        $order->items()->createMany($lineItems);

        return $order;
    });

    IncompleteOrder::where('session_token', $request->session()->getId())->delete();

    // Send Order Notification Email via Admin Gmail SMTP if configured
    try {
        $notif = Setting::getValue('notifications', []);
        if (! empty($notif['alert_email']) && ! empty($notif['sender_gmail']) && ! empty($notif['app_password'])) {
            config([
                'mail.mailers.smtp.host' => 'smtp.gmail.com',
                'mail.mailers.smtp.port' => 587,
                'mail.mailers.smtp.encryption' => 'tls',
                'mail.mailers.smtp.username' => $notif['sender_gmail'],
                'mail.mailers.smtp.password' => $notif['app_password'],
                'mail.from.address' => $notif['sender_gmail'],
                'mail.from.name' => 'Falaq Food Orders',
            ]);
            \Illuminate\Support\Facades\Mail::raw(
                "New Order {$order->order_number}\nCustomer: {$order->customer_name}\nPhone: {$order->phone}\nTotal: ৳{$order->total}\nPayment: {$order->payment_method}\nAddress: {$order->address}",
                function ($msg) use ($notif, $order) {
                    $msg->to($notif['alert_email'])->subject("New Order {$order->order_number} - Falaq Food");
                }
            );
        }
    } catch (\Throwable $e) {
        // Ignore SMTP failure so checkout completes smoothly
    }

    return redirect()->route('order.success', ['order' => $order->id]);
});

Route::get('/order-success/{order}', function (Order $order) {
    $order->load('items');

    return Inertia::render('OrderSuccess', [
        'order' => $order,
    ]);
})->name('order.success');

Route::get('/sign-in', function () {
    if (Auth::check()) {
        return redirect(Auth::user()->isAdmin() ? '/admin' : '/account');
    }

    return Inertia::render('SignIn');
})->name('login');

Route::post('/sign-in', function (Request $request) {
    $validated = $request->validate([
        'login' => ['required', 'string'],
        'password' => ['required', 'string'],
    ]);

    $loginValue = trim($validated['login']);
    $password = $validated['password'];

    $authenticated = Auth::attempt(['email' => $loginValue, 'password' => $password], true)
        || Auth::attempt(['phone' => $loginValue, 'password' => $password], true)
        || Auth::attempt(['name' => $loginValue, 'password' => $password], true);

    if (! $authenticated) {
        return back()->withErrors([
            'login' => 'ইউজারনেম/ইমেইল/ফোন অথবা পাসওয়ার্ড সঠিক নয়।',
        ]);
    }

    $request->session()->regenerate();

    return redirect()->intended(Auth::user()->isAdmin() ? '/admin' : '/account');
});

Route::post('/register', function (Request $request) {
    $validated = $request->validate([
        'name' => ['required', 'string', 'max:120'],
        'login' => ['required', 'string', 'max:120'],
        'password' => ['required', 'string', 'min:6'],
    ]);

    $loginValue = trim($validated['login']);
    $isEmail = filter_var($loginValue, FILTER_VALIDATE_EMAIL) !== false;

    if ($isEmail && User::where('email', $loginValue)->exists()) {
        return back()->withErrors(['login' => 'এই ইমেইল দিয়ে আগেই একাউন্ট তৈরি আছে।']);
    }
    if (! $isEmail && User::where('phone', $loginValue)->exists()) {
        return back()->withErrors(['login' => 'এই ফোন নম্বর দিয়ে আগেই একাউন্ট তৈরি আছে।']);
    }

    $user = User::create([
        'name' => $validated['name'],
        'email' => $isEmail ? $loginValue : $loginValue . '@falaqfood.local',
        'phone' => $isEmail ? null : $loginValue,
        'role' => 'customer',
        'password' => Hash::make($validated['password']),
    ]);

    Auth::login($user, true);
    $request->session()->regenerate();

    return redirect('/account');
});

Route::post('/logout', function (Request $request) {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/');
});

Route::middleware('auth')->group(function () {
    Route::get('/admin', [AdminController::class, 'index']);
    Route::post('/admin/orders/{order}/status', [AdminController::class, 'updateOrderStatus']);
    Route::delete('/admin/orders/{order}', [AdminController::class, 'destroyOrder']);
    Route::post('/admin/products', [AdminController::class, 'storeProduct']);
    Route::post('/admin/products/{product}', [AdminController::class, 'updateProduct']);
    Route::post('/admin/products/{product}/featured', [AdminController::class, 'toggleProductFeatured']);
    Route::post('/admin/products/{product}/stock', [AdminController::class, 'updateProductStock']);
    Route::delete('/admin/products/{product}', [AdminController::class, 'destroyProduct']);
    Route::post('/admin/categories', [AdminController::class, 'storeCategory']);
    Route::delete('/admin/categories/{category}', [AdminController::class, 'destroyCategory']);
    Route::post('/admin/pages', [AdminController::class, 'storePage']);
    Route::delete('/admin/pages/{page}', [AdminController::class, 'destroyPage']);
    Route::post('/admin/coupons', [AdminController::class, 'storeCoupon']);
    Route::post('/admin/coupons/{coupon}/toggle', [AdminController::class, 'toggleCoupon']);
    Route::delete('/admin/coupons/{coupon}', [AdminController::class, 'destroyCoupon']);
    Route::post('/admin/settings', [AdminController::class, 'saveSettings']);
    Route::post('/admin/account', [AdminController::class, 'updateAdminAccount']);
    Route::get('/admin/export/orders', [AdminController::class, 'exportOrders']);
    Route::get('/admin/export/products', [AdminController::class, 'exportProducts']);
    Route::post('/admin/users', [AdminController::class, 'storeUser']);
    Route::delete('/admin/users/{user}', [AdminController::class, 'destroyUser']);
    Route::post('/admin/incomplete-orders/{incompleteOrder}/convert', [AdminController::class, 'convertIncompleteOrder']);
    Route::delete('/admin/incomplete-orders/{incompleteOrder}', [AdminController::class, 'destroyIncompleteOrder']);
});

Route::get('/page/{slug}', function (string $slug) {
    $page = Page::where('slug', $slug)->where('is_published', true)->firstOrFail();

    return Inertia::render('CustomPage', [
        'page' => $page,
    ]);
});

Route::get('/account', function () {
    $user = Auth::user();
    $orders = Order::with('items.product')
        ->where(function ($query) use ($user) {
            $query->where('user_id', $user->id);
            if ($user->phone) {
                $query->orWhere('phone', $user->phone);
            }
        })
        ->latest('id')
        ->get();

    return Inertia::render('CustomerAccount', [
        'orders' => $orders,
    ]);
})->middleware('auth');

Route::post('/account/profile', function (Request $request) {
    $user = Auth::user();

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:120'],
        'phone' => ['nullable', 'string', 'max:25'],
        'email' => ['nullable', 'email', 'max:120'],
        'address' => ['nullable', 'string', 'max:500'],
    ]);

    $user->update([
        'name' => $validated['name'],
        'phone' => $validated['phone'] ?: $user->phone,
        'email' => $validated['email'] ?: $user->email,
        'address' => $validated['address'] ?? $user->address,
    ]);

    return back();
})->middleware('auth');

Route::get('/api/feed/products.csv', function () {
    $products = Product::where('is_published', true)->orderByDesc('id')->get();
    $baseUrl = url('/');

    $callback = function () use ($products, $baseUrl) {
        $handle = fopen('php://output', 'w');
        fputcsv($handle, [
            'id',
            'title',
            'description',
            'availability',
            'condition',
            'price',
            'link',
            'image_link',
            'brand',
        ]);

        foreach ($products as $p) {
            $img = $p->image
                ? (str_starts_with($p->image, 'http') ? $p->image : $baseUrl . $p->image)
                : $baseUrl . '/images/hero-1.webp';

            fputcsv($handle, [
                $p->sku ?: 'FF-' . $p->id,
                $p->name,
                strip_tags($p->short_description ?: $p->description ?: $p->name),
                ($p->stock ?? 0) > 0 ? 'in stock' : 'out of stock',
                'new',
                number_format((float) $p->price, 2, '.', '') . ' BDT',
                $baseUrl . '/product/' . $p->slug,
                $img,
                'Falaq Food',
            ]);
        }
        fclose($handle);
    };

    return response()->stream($callback, 200, [
        'Content-Type' => 'text/csv; charset=UTF-8',
        'Content-Disposition' => 'inline; filename="products.csv"',
    ]);
});
