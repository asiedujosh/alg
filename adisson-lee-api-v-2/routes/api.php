<?php

use App\Http\Controllers\VisitorController;
use App\Http\Controllers\SupportController;
use App\Http\Controllers\AdlerController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;


Route::prefix('visitors')->group(function () {
    Route::post('/record', [VisitorController::class, 'recordVisit']);
    Route::get('/stats', [VisitorController::class, 'getStats']);
});


Route::post('/send-support-email', [SupportController::class, 'sendEmail']);

// Auth routes
Route::post('/login',  [UserController::class, 'login']);
Route::post('/signUp', [UserController::class, 'register']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/retrieve', [UserController::class, 'retrieve']);
    Route::post('/logout',  [UserController::class, 'logout']);
});

Route::prefix('adler')->group(function () {
    Route::post('/quote', [AdlerController::class, 'getQuote']);
});

// Primary booking endpoint — accepts the clean JSON payload from the frontend
Route::post('/bookings', [AdlerController::class, 'bookJob']);






