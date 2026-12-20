<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

// HOme page
Route::get('/', [IndexController::class, 'homepage'])->name('homepage');


//Admin Category
Route::get('/admin/addcategory', [CategoryController::class, 'addcategory'])->name('addcategory');
Route::get('/admin/categorylist', [CategoryController::class, 'categorylist'])->name('categorylist');
Route::post('/admin/storecategory', [CategoryController::class, 'storecategory'])->name('storecategory');

Route::get('/admin/editcategory/{id}', [CategoryController::class, 'editcategory'])->name('editcategory');
Route::post('/admin/updatecategory/{id}', [CategoryController::class, 'updatecategory'])->name('updatecategory');
Route::delete('/admin/deletecategory/{id}', [CategoryController::class, 'deletecategory'])->name('deletecategory');


//product
Route::get('/admin/addproduct', [ProductController::class, 'addproduct'])->name('addproduct');
Route::post('/admin/storeproduct', [ProductController::class, 'storeproduct'])->name('storeproduct');
Route::get('/admin/productlist', [ProductController::class, 'productlist'])->name('productlist');
Route::get('/admin/editproduct/{id}', [ProductController::class, 'productedit'])->name('editproduct');

Route::post('/admin/updateproduct/{id}', [ProductController::class, 'updateproduct'])->name('updateproduct');
Route::delete('/admin/deleteproduct/{id}', [ProductController::class, 'deleteproduct'])->name('deleteproduct');



//login

Route::get('/register', [AuthController::class, 'register'])->name('register');
Route::get('/login', [AuthController::class, 'login'])->name('login');
