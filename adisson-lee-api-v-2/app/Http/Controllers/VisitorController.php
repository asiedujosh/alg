<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Visitors;
use Carbon\Carbon;

class VisitorController extends Controller
{
    public function recordVisit(Request $request)
    {
        $ip = $request->ip();
        $userAgent = $request->userAgent();

        // 1. Check if this IP address has already been logged TODAY
        $alreadyVisitedToday = Visitors::where('ip_address', $ip)
            ->whereDate('created_at', Carbon::today())
            ->exists();

        // 2. Only create a new record if they haven't visited today
        if (!$alreadyVisitedToday) {
            Visitors::create([
                'ip_address' => $ip,
                'user_agent' => $userAgent
            ]);
            return response()->json(['message' => 'New visit logged']);
        }

        return response()->json(['message' => 'Returning visitor today, no record added']);
    }

    public function getStats(){
        $now = Carbon::now();
        
        // Total visits for the current calendar day
        $dailyCount = Visitors::whereDate('created_at', $now->toDateString())->count();

        // Total visits for the current month and year
        $monthlyCount = Visitors::whereMonth('created_at', $now->month)
                                ->whereYear('created_at', $now->year)
                                ->count();

        // Total visits for the current year
        $yearlyCount = Visitors::whereYear('created_at', $now->year)->count();

        return response()->json([
            'today'   => number_format($dailyCount),
            'monthly' => number_format($monthlyCount),
            'yearly'  => number_format($yearlyCount)
        ]);
    }
}