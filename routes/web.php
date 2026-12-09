<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\IndexController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

// HOme page
Route::get('/', [IndexController::class, 'homepage'])->name('homepage');


//Admin Category
Route::get('admin/addcategory', [CategoryController::class, 'addcategory'])->name('addcategory');
Route::get('admin/categorylist', [CategoryController::class, 'categorylist'])->name('categorylist');
Route::post('admin/storecategory', [CategoryController::class, 'storecategory'])->name('storecategory');
