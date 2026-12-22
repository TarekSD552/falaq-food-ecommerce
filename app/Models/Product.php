<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'short_description',
        'description',
        'slug',
        'category',
        'price',
        'old_price',
        'max_price',
        'discount_percent',
        'has_options',
        'image',
        'gallery',
        'is_featured',
        'stock',
    ];

    protected $casts = [
        'price' => 'integer',
        'old_price' => 'integer',
        'max_price' => 'integer',
        'discount_percent' => 'integer',
        'has_options' => 'boolean',
        'gallery' => 'array',
        'is_featured' => 'boolean',
        'stock' => 'integer',
    ];

    /**
     * Always order newest products first so newly added items appear at the top.
     */
    public function scopeLatestFirst(Builder $query): Builder
    {
        return $query->orderByDesc('created_at')->orderByDesc('id');
    }
}
