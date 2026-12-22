<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'user_id',
        'order_number',
        'customer_name',
        'phone',
        'address',
        'delivery_area',
        'delivery_charge',
        'payment_method',
        'sender_number',
        'transaction_id',
        'payment_screenshot',
        'note',
        'subtotal',
        'total',
        'status',
    ];

    protected $casts = [
        'delivery_charge' => 'integer',
        'subtotal' => 'integer',
        'total' => 'integer',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
