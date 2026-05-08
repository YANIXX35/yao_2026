<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Annonce;
use Illuminate\Http\Request;

class AnnonceApiController extends Controller
{
    public function index(Request $request)
    {
        $query = Annonce::with(['user', 'categorie', 'photoPrincipale'])
            ->where('statut', 'disponible');

        if ($request->filled('categorie'))  $query->where('categorie_id', $request->categorie);
        if ($request->filled('type'))       $query->where('type_offre',   $request->type);
        if ($request->filled('q'))          $query->where('titre', 'like', '%'.$request->q.'%');

        $annonces = $query->latest()->paginate(12);

        return response()->json($annonces);
    }

    public function show(Annonce $annonce)
    {
        $annonce->load(['user', 'categorie', 'photos', 'avis.auteur']);
        $annonce->increment('vues');
        return response()->json($annonce);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre'           => 'required|string|max:200',
            'description'     => 'required|string',
            'type_offre'      => 'required|in:vente,don,alimentation_animale,transformation',
            'categorie_id'    => 'required|exists:categories,id',
            'quantite'        => 'required|numeric|min:0.1',
            'unite'           => 'required|string',
            'prix'            => 'nullable|numeric|min:0',
            'adresse_collecte'=> 'required|string',
            'date_expiration' => 'nullable|date|after:today',
        ]);

        $data['user_id'] = $request->user()->id;
        $data['statut']  = 'disponible';

        $annonce = Annonce::create($data);

        return response()->json($annonce->load('categorie'), 201);
    }

    public function update(Request $request, Annonce $annonce)
    {
        if ($annonce->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $annonce->update($request->validate([
            'titre'       => 'sometimes|string|max:200',
            'description' => 'sometimes|string',
            'prix'        => 'sometimes|numeric|min:0',
            'statut'      => 'sometimes|in:disponible,reservé,expiré',
        ]));

        return response()->json($annonce);
    }

    public function destroy(Request $request, Annonce $annonce)
    {
        if ($annonce->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $annonce->update(['statut' => 'supprimé']);
        return response()->json(['message' => 'Annonce supprimée.']);
    }
}
