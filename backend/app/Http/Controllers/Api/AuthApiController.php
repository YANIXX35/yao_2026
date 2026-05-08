<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthApiController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'nom'       => 'required|string|max:100',
            'prenom'    => 'required|string|max:100',
            'email'     => 'required|email|unique:users',
            'password'  => 'required|string|min:8|confirmed',
            'role'      => 'required|in:fournisseur,acheteur',
            'telephone' => 'nullable|string|max:20',
        ]);

        $data['password'] = Hash::make($data['password']);
        $data['statut']   = 'actif';

        $user  = User::create($data);
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'user'  => $user,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['Email ou mot de passe incorrect.'],
            ]);
        }

        $user  = Auth::user();
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'user'  => $user,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté.']);
    }

    public function dashboard(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'fournisseur') {
            return response()->json([
                'role'    => 'fournisseur',
                'stats'   => [
                    'annonces_actives'   => $user->annonces()->where('statut', 'disponible')->count(),
                    'reservations_att'   => \App\Models\Reservation::whereHas('annonce', fn($q) => $q->where('user_id', $user->id))->where('statut', 'en_attente')->count(),
                    'echanges_completes' => \App\Models\Reservation::whereHas('annonce', fn($q) => $q->where('user_id', $user->id))->where('statut', 'complétée')->count(),
                ],
            ]);
        }

        return response()->json([
            'role'  => 'acheteur',
            'stats' => [
                'reservations_total' => $user->reservations()->count(),
                'reservations_att'   => $user->reservations()->where('statut', 'en_attente')->count(),
                'echanges_completes' => $user->reservations()->where('statut', 'complétée')->count(),
            ],
        ]);
    }
}
