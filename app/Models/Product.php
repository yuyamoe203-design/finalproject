<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'category_id',
        'weight',
        'price',
        'sale_price',
        'tag',
        'status',
        'slug',
        'image',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function wishlistedByUsers()
    {
        return $this->hasMany(User::class);
    }
}
