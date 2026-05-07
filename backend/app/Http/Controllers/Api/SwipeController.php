<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Swipe;
use App\Models\DatingMatch;
use Illuminate\Http\Request;

class SwipeController extends Controller
{
    public function like($id)
    {
        return $this->swipe($id, 'like');
    }

    public function dislike($id)
    {
        return $this->swipe($id, 'dislike');
    }

    public function superLike($id)
    {
        return $this->swipe($id, 'super_like');
    }

    private function swipe($targetId, string $action)
    {
        $user = auth()->user();

        if ($user->id == $targetId) {
            return response()->json(['error' => 'Cannot swipe yourself'], 422);
        }

        $target = User::findOrFail($targetId);

        // Upsert swipe
        $swipe = Swipe::updateOrCreate(
            ['swiper_id' => $user->id, 'swiped_id' => $targetId],
            ['action' => $action]
        );

        $matched = false;
        $match   = null;

        if (in_array($action, ['like', 'super_like'])) {
            // Check if the target already liked back
            $mutualSwipe = Swipe::where('swiper_id', $targetId)
                ->where('swiped_id', $user->id)
                ->whereIn('action', ['like', 'super_like'])
                ->exists();

            if ($mutualSwipe) {
                // Create match (ensure user_one < user_two for uniqueness)
                [$a, $b] = $user->id < $targetId
                    ? [$user->id, $targetId]
                    : [$targetId, $user->id];

                $match = DatingMatch::firstOrCreate(
                    ['user_one_id' => $a, 'user_two_id' => $b],
                    ['created_at' => now()]
                );

                $matched = true;

                // Notify both users (Event logic would go here)
            }
        }

        return response()->json([
            'matched' => $matched,
            'match'   => $matched ? $match->load('userOne', 'userTwo') : null,
        ]);
    }

    public function whoLikedMe()
    {
        $likers = Swipe::where('swiped_id', auth()->id())
            ->whereIn('action', ['like', 'super_like'])
            ->with('swiper')
            ->orderByDesc('created_at')
            ->get();

        return response()->json($likers);
    }
}
