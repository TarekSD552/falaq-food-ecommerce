<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    protected $fillable = ['code', 'discount_percent', 'min_order', 'is_active'];

    protected $casts = [
        'discount_percent' => 'integer',
        'min_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
