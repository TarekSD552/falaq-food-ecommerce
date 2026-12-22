<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IncompleteOrder extends Model
{
    protected $fillable = [
        'session_token',
        'customer_name',
        'phone',
        'address',
        'items',
        'subtotal',
        'status',
    ];

    protected $casts = [
        'items' => 'array',
        'subtotal' => 'integer',
    ];
}
