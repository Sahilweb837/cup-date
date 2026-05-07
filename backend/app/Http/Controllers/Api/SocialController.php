<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\Story;
use App\Models\Comment;
use Illuminate\Http\Request;

class SocialController extends Controller
{
    public function getFeed()
    {
        $posts = Post::with('user', 'comments.user')
            ->orderBy('created_at', 'desc')
            ->paginate(10);
        
        return response()->json($posts);
    }

    public function createPost(Request $request)
    {
        $request->validate([
            'content' => 'required_without:image',
            'image' => 'nullable|image|max:5000',
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('posts', 'public');
            $imageUrl = asset('storage/' . $path);
        }

        $post = Post::create([
            'user_id' => auth()->id(),
            'content' => $request->content,
            'image_url' => $imageUrl,
        ]);

        return response()->json($post->load('user'), 201);
    }

    public function getStories()
    {
        $stories = Story::with('user')
            ->where('expires_at', '>', now())
            ->orderBy('created_at', 'desc')
            ->get();
        
        return response()->json($stories);
    }

    public function createStory(Request $request)
    {
        $request->validate([
            'media' => 'required|file|max:10000',
        ]);

        $path = $request->file('media')->store('stories', 'public');
        $mediaUrl = asset('storage/' . $path);

        $story = Story::create([
            'user_id' => auth()->id(),
            'media_url' => $mediaUrl,
            'expires_at' => now()->addHours(24),
        ]);

        return response()->json($story->load('user'), 201);
    }

    public function addComment(Request $request, $postId)
    {
        $request->validate([
            'content' => 'required|string',
        ]);

        $comment = Comment::create([
            'post_id' => $postId,
            'user_id' => auth()->id(),
            'content' => $request->content,
        ]);

        return response()->json($comment->load('user'), 201);
    }
}
