<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DatingMatch;
use Illuminate\Http\Request;

class MatchController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $matches = DatingMatch::where('user_one_id', $user->id)
            ->orWhere('user_two_id', $user->id)
            ->with(['userOne', 'userTwo'])
            ->orderByDesc('created_at')
            ->get();

        return response()->json($matches);
    }

    public function show($id)
    {
        $match = DatingMatch::with(['userOne', 'userTwo'])->findOrFail($id);
        return response()->json($match);
    }
}
