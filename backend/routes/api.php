<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\SwipeController;
use App\Http\Controllers\Api\MatchController;
use App\Http\Controllers\Api\MessageController;

/*
|--------------------------------------------------------------------------
| API Routes - CupDate Dating Platform
|--------------------------------------------------------------------------
*/

// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected Routes (JWT Required)
Route::middleware('auth:api')->group(function () {
    
    // User Profile & Discovery
    Route::get('/user', [UserController::class, 'me']);
    Route::put('/profile/update', [UserController::class, 'updateProfile']);
    Route::post('/profile/photos', [UserController::class, 'uploadPhoto']);
    Route::put('/profile/location', [UserController::class, 'updateLocation']);
    
    // Discovery Algorithm
    Route::get('/discover', [UserController::class, 'discover']);
    
    // Interaction System
    Route::post('/swipes', [SwipeController::class, 'store']);
    Route::get('/matches', [MatchController::class, 'index']);
    
    // Real-time Messaging
    Route::get('/messages/{match_id}', [\App\Http\Controllers\Api\MessageController::class, 'getMessages']);
    Route::post('/messages', [\App\Http\Controllers\Api\MessageController::class, 'sendMessage']);
    
    // Social Feed
    Route::get('/feed', [\App\Http\Controllers\Api\SocialController::class, 'getFeed']);
    Route::post('/posts', [\App\Http\Controllers\Api\SocialController::class, 'createPost']);
    Route::post('/posts/{id}/comment', [\App\Http\Controllers\Api\SocialController::class, 'addComment']);
    Route::get('/stories', [\App\Http\Controllers\Api\SocialController::class, 'getStories']);
    Route::post('/stories', [\App\Http\Controllers\Api\SocialController::class, 'createStory']);

    // Coffee Shops & Date Places
    Route::get('/venues', [\App\Http\Controllers\Api\VenueController::class, 'index']);
    Route::post('/invites', [\App\Http\Controllers\Api\UserController::class, 'sendInvite']);
    Route::get('/invites', [\App\Http\Controllers\Api\UserController::class, 'getInvites']);
});
