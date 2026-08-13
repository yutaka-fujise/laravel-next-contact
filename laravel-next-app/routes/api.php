<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ContactController;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

Route::post('/login', function (Request $request) {
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (Auth::attempt($credentials)) {
        return response()->json(Auth::user());
    }

    return response()->json([
        'message' => 'The provided credentials do not match our records.',
    ], 401);
});

Route::post('/register', function (Request $request) {
    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'unique:users,email'],
        'password' => ['required', 'string', 'min:8'],
    ]);

    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
    ]);

    return response()->json([
        'message' => '管理者を登録しました。',
        'user' => $user,
    ], 201);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->get(
    '/admin/contacts',
    [ContactController::class, 'index']
);

Route::middleware('auth:sanctum')->get(
    '/admin/contacts/export',
    [ContactController::class, 'export']
);

Route::middleware('auth:sanctum')->get(
    '/admin/contacts/{contact}',
    [ContactController::class, 'show']
);

Route::middleware('auth:sanctum')->delete(
    '/admin/contacts/{contact}',
    [ContactController::class, 'destroy']
);

Route::get('/categories', [CategoryController::class, 'index']);

Route::post('/contacts', [ContactController::class, 'store']);