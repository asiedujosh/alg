<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    /**
     * POST /api/login
     * Accepts { username, password } where username maps to the email column.
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        if (! Auth::attempt(['email' => $request->username, 'password' => $request->password])) {
            return response()->json(['message' => 'Invalid username or password'], 401);
        }

        $user  = Auth::user();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'data' => [
                'data'          => $user,
                'access_token'  => $token,
                'refresh_token' => $token,
            ],
        ]);
    }

    /**
     * POST /api/signUp
     * Accepts { username, email, fullName, phoneNo, password, confirmPassword }
     */
    public function register(Request $request): JsonResponse
    {
        $request->validate([
            'email'           => 'required|email|unique:users,email',
            'password'        => 'required|string|min:8',
            'confirmPassword' => 'required|same:password',
            'fullName'        => 'nullable|string|max:255',
            'username'        => 'nullable|string|max:255',
            'phoneNo'         => 'nullable|string|max:30',
        ]);

        $user = User::create([
            'name'     => $request->fullName ?? $request->username ?? $request->email,
            'email'    => $request->email,
            'password' => $request->password,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'data' => [
                'data'          => $user,
                'access_token'  => $token,
                'refresh_token' => $token,
            ],
        ], 201);
    }

    /**
     * GET /api/retrieve  (requires auth:sanctum)
     */
    public function retrieve(Request $request): JsonResponse
    {
        return response()->json([
            'user' => $request->user(),
        ]);
    }

    /**
     * POST /api/logout  (requires auth:sanctum)
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }
}
