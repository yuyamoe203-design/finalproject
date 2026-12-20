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

        return redirect()->route('productlist')->with('success', 'Product added successfull');
    }

    public function productlist()
    {
        // 
        $product = Product::with('category')->get();


        return Inertia::render('Backend/Product', [
            'product' => $product
        ]);
    }

    public function productedit($id)
    {
        $product = Product::findOrFail($id);
        $category = Category::all();
        return Inertia::render('Backend/EditProduct', [
            'product' => $product,
            'category' => $category
        ]);
    }


    public function updateproduct(Request $request, $id)
    {
        $product = Product::findOrFail($id);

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

        $data = [
            'name' => $validate['name'],
            'category_id' => $validate['category_id'],
            'weight' => $validate['weight'],
            'price' => $validate['price'],
            'sale_price' => $validate['sale_price'],
            'tag' => $validate['tag'],
            'status' => $validate['status'],

            'slug' => $validate['slug'],
        ];

        if ($request->hasFile('image')) {
            $image = $request->file('image');

            $imageName = time() . '.' . $image->getClientOriginalExtension();

            $image->move(public_path('images/products'), $imageName);

            $data['image'] = $imageName;
        }

        $product->update($data);

        return redirect()->route('productlist')
            ->with('success', 'Product updated successfully');
    }
    public function deleteproduct($id)
    {
        $product = Product::findOrFail($id);

        $product->delete();

        return redirect()->route('productlist')
            ->with('success', 'Product deleted successfully');
    }
}
