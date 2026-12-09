<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function addcategory()
    {
        return Inertia::render('Backend/AddCategory');
    }

    public function categorylist()
    {
        $category = Category::all();

        return Inertia::render('Backend/Category', [
            'categories' => $category
        ]);
    }
    public function storecategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'required|image|mimes:png,jpg,jpeg,gif,svg|max:2048',
            'slug' => 'required|string|max:255',
        ]);

        Category::create([
            'name' => $validated['name'],
            'image' => $request->file('image')->store('categories', 'public'),
            'slug' => $validated['slug'],
        ]);
        return redirect()->route('categorylist')->with('success', 'category added successfully');
    }
}
