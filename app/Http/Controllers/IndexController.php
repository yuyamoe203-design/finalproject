<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function homepage()
    {
        $product = Product::with('category')->get();
        $category = Category::all();
        return Inertia::render('Frontend/HomePage', [
            'product' => $product,
            'category' => $category
        ]);
    }

    public function productdetail($id)
    {
        $product = Product::with('category')->findOrFail($id);
        $category = Category::all();
        return Inertia::render('Frontend/ProductPage', [
            'product' => $product,
            'category' => $category
        ]);
    }

    public function categorypage(string $slug)
    {
        $category = Category::where('slug', $slug)->firstOrFail();

        $products = Product::with('category')
            ->where('category_id', $category->id)
            ->latest()
            ->get();

        // Remove dd($products); once you finish debugging

        return Inertia::render('Frontend/CategoryPage', [
            'products' => $products,
            'category' => $category,
        ]);
    }
}
