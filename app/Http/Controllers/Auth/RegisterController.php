<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\VerificationCodeMail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class RegisterController extends Controller
{
    public function create()
    {
        return Inertia::render('auth/Register');
    }

    // Step 1: Validate registration data, send 6-digit code
    public function store(Request $request)
    {
        $validated = $request->validate([
            'floating_first_name' => 'required|string|max:255',
            'floating_last_name'  => 'required|string|max:255',
            'floating_email'      => 'required|email|unique:users,email',
            'floating_password'   => 'required|min:6|same:repeat_password',
            'floating_phone'      => 'nullable|string|max:20',

        ]);

        $code = (string) random_int(100000, 999999);

        // Store pending registration data + code for 10 minutes
        Cache::put('register_' . $validated['floating_email'], [
            'data' => $validated,
            'code' => $code,
        ], now()->addMinutes(10));

        Mail::to($validated['floating_email'])->send(new VerificationCodeMail($code));

        // Save email in session so the verify page knows who to verify
        $request->session()->put('verify_email', $validated['floating_email']);

        return redirect()->route('register.verify');
    }

    // Step 2: Show the code input page
    public function showVerify(Request $request)
    {
        $email = $request->session()->get('verify_email');

        if (!$email) {
            return redirect()->route('register');
        }

        return Inertia::render('auth/VerifyCode', [
            'email' => $email,
        ]);
    }

    // Step 3: Check code and create the user
    public function verifyCode(Request $request)
    {
        $request->validate([
            'code' => 'required|digits:6',
        ]);

        $email = $request->session()->get('verify_email');
        $cached = Cache::get('register_' . $email);

        if (!$cached || $cached['code'] !== $request->code) {
            return back()->withErrors([
                'code' => 'Invalid or expired verification code.',
            ]);
        }

        $data = $cached['data'];

        $user = User::create([
            'name'     => $data['floating_first_name'] . ' ' . $data['floating_last_name'],
            'email'    => $data['floating_email'],
            'password' => Hash::make($data['floating_password']),
            // Add 'phone' / 'company' here if those columns exist in your users table
        ]);

        // Mark email as verified immediately
        $user->markEmailAsVerified();

        Cache::forget('register_' . $email);
        $request->session()->forget('verify_email');

        Auth::login($user);

        return redirect('/login');
    }
}
