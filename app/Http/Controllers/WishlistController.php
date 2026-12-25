<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WishlistController extends Controller
{
    public function wishlist()
    {

        return Inertia::render('Frontend/Wishlist');
    }
    public function useraddress()
    {

        return Inertia::render('Frontend/UserAddress');
    }
    public function profileorder()
    {

        return Inertia::render('Frontend/ProfileOrder');
    }
}
