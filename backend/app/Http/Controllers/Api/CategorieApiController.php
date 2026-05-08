<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Categorie;

class CategorieApiController extends Controller
{
    public function index()
    {
        $categories = Categorie::withCount([
            'annonces' => fn($q) => $q->where('statut', 'disponible')
        ])->get();

        return response()->json($categories);
    }
}
