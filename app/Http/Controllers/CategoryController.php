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

    public function editcategory($id)
    {
        $category = Category::findOrFail($id);

        return Inertia::render('Backend/EditCategory', [
            'category' => $category
        ]);
    }

    // public function updatecategory(Request $request, $id)
    // {
    //     $category = Category::findOrFail($id);
    //     $validated = $request->validate([
    //         'name' => 'required|string|max:255',
    //         'image' => 'required|image|mimes:png,jpg,jpeg,gif,svg|max:2048',
    //         'slug' => 'required|string|max:255',
    //     ]);
    //     $category->update([
    //         'name' => $validated['name'],
    //         'image' => $request->hasfile('image') ? $request->file('image')->store('categories', 'public') : $category->image,
    //         'slug' => $validated['slug'],

    //     ]);
    //     return redirect()->route('categorylist')->with('success', 'category update successfully');
    // }

    public function updatecategory(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:png,jpg,jpeg,gif,svg|max:2048',
            'slug' => 'required|string|max:255',
        ]);

        $data = [
            'name' => $validated['name'],
            'slug' => $validated['slug'],
        ];

        if ($request->hasFile('image')) {
            $image = $request->file('image');

            $imageName = time() . '.' . $image->getClientOriginalExtension();

            $image->move(public_path('images/categories'), $imageName);

            $data['image'] = $imageName;
        }

        $category->update($data);

        return redirect()->route('categorylist')
            ->with('success', 'Category updated successfully');
    }
    public function deletecategory($id)
    {
        $category = Category::findOrFail($id);

        $category->delete();

        return redirect()->route('categorylist')
            ->with('success', 'Category deleted successfully');
    }
}
