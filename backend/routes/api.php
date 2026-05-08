<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthApiController;
use App\Http\Controllers\Api\AnnonceApiController;
use App\Http\Controllers\Api\CategorieApiController;

// ─── PUBLIQUES ──────────────────────────────────────────────────
Route::post('/login',    [AuthApiController::class, 'login']);
Route::post('/register', [AuthApiController::class, 'register']);

Route::get('/annonces',          [AnnonceApiController::class, 'index']);
Route::get('/annonces/{annonce}', [AnnonceApiController::class, 'show']);
Route::get('/categories',        [CategorieApiController::class, 'index']);

// ─── AUTHENTIFIÉES (Sanctum) ────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user',   fn(Request $r) => $r->user());
    Route::post('/logout', [AuthApiController::class, 'logout']);

    // Annonces
    Route::post('/annonces',           [AnnonceApiController::class, 'store']);
    Route::put('/annonces/{annonce}',  [AnnonceApiController::class, 'update']);
    Route::delete('/annonces/{annonce}', [AnnonceApiController::class, 'destroy']);

    // Dashboard stats
    Route::get('/dashboard', [AuthApiController::class, 'dashboard']);
});
