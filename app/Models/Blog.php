<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'excerpt',
        'content',
        'image',
        'read_time',
        'views',
        'published_at',
    ];

    protected $casts = [
        'views' => 'integer',
        'published_at' => 'datetime',
    ];

    /**
     * Always order newest published/created blogs first.
     */
    public function scopeLatestFirst(Builder $query): Builder
    {
        return $query->orderByDesc('published_at')->orderByDesc('id');
    }
}
