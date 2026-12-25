<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function customerlist()
    {
        $customer = User::all();
        return Inertia::render('Backend/Customer', [
            'customers' => $customer
        ]);
    }

    public function dashboard()
    {
        $stats = [

            'customers' => User::count(),
            'products' => Product::count(),
        ];


        return Inertia::render('Backend/Dashboard', [
            'stats' => $stats,

        ]);
    }
}
