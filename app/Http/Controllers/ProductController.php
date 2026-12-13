<?php



namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function addproduct()
    {
        $categories = Category::all();

        return Inertia::render('Backend/AddProduct', ['categories' => $categories]);
    }

    public function storeproduct(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'weight' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'sale_price' => 'nullable|numeric|min:0',
            'tag' => 'nullable|string|max:255',
            'status' => 'required|boolean',
            'slug' => 'required|string|max:255',
            'image' => 'nullable|image|max:2048',
        ]);
        Product::create([
            'name' => $validate['name'],
            'category_id' => $validate['category_id'],
            'weight' => $validate['weight'],
            'price' => $validate['price'],
            'sale_price' => $validate['sale_price'],
            'tag' => $validate['tag'],
            'status' => $validate['status'],
            'image' => $request->file('image')->store('products', 'public'),
            'slug' => $validate['slug'],

        ]);

        return redirect()->route('addproduct')->with('success', 'Product added successfull');
    }
}
