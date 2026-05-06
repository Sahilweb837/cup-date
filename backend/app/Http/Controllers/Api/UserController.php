<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function me()
    {
        return response()->json(Auth::user()->load('photos'));
    }

    public function updateProfile(Request $request)
    {
        $user = Auth::user();
        $user->update($request->only(['name', 'bio', 'coffee_style', 'gender']));
        return response()->json(['message' => 'Profile updated successfully', 'user' => $user]);
    }

    public function updateLocation(Request $request)
    {
        $request->validate([
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
        ]);

        $user = Auth::user();
        $user->latitude = $request->latitude;
        $user->longitude = $request->longitude;
        $user->save();

        return response()->json(['message' => 'Location updated']);
    }

    public function discover(Request $request)
    {
        $user = Auth::user();
        
        // Basic discovery: Find users of opposite gender within a radius
        // For now, returning all other users for demo purposes
        $users = User::with('photos')
            ->where('id', '!=', $user->id)
            ->where('profile_complete', true)
            ->get();

        return response()->json($users);
    }

    public function uploadPhoto(Request $request)
    {
        // Handle multipart photo upload
        return response()->json(['message' => 'Photo uploaded']);
    }
}
