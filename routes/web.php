<?php

use App\Http\Controllers\admin\CustomerController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\WishlistController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

// HOme page
Route::get('/', [IndexController::class, 'homepage'])->name('homepage');
Route::get('/productdetail/{id}', [IndexController::class, 'productdetail'])->name('productdetail');

Route::get('/categorypage/{slug}', [IndexController::class, 'categorypage'])->name('categorypage');

// wishlist
Route::get('/profile/wishlist', [WishlistController::class, 'wishlist'])->name('wishlist');
//useraddress
Route::get('profile/useraddress', [WishlistController::class, 'useraddress'])->name('useraddress');
//profileorder
Route::get('/profile/order', [WishlistController::class, 'profileorder'])->name('profileorder');


//admin dashboard
Route::get('admin/dashboard', [CustomerController::class, 'dashboard'])->name('dashboard');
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

// userlist
Route::get('/admin/userlist', [CustomerController::class, 'customerlist'])->name('customerlist');



//login and register

Route::get('/login', [LoginController::class, 'login'])->name('login');


Route::post('/login', [LoginController::class, 'logindata'])->name('logindata');

Route::get('/register', [RegisterController::class, 'create'])->name('register');
Route::post('/register', [RegisterController::class, 'store']);

Route::get('/register/verify', [RegisterController::class, 'showVerify'])->name('register.verify');
Route::post('/register/verify', [RegisterController::class, 'verifyCode'])->name('register.verify.post');
