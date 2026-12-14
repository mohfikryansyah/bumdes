<?php

namespace App\Http\Controllers;

use App\Models\AkunBank;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AkunBankController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $akunBank = AkunBank::get();
        
        return Inertia::render('menu-sidebar/rekening-bank/pages', [
            'akunBank' => $akunBank
        ]);   
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(AkunBank $akunBank)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(AkunBank $akunBank)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, AkunBank $akunBank)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(AkunBank $akunBank)
    {
        //
    }
}
