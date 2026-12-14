<?php

namespace App\Http\Controllers;

use App\Enums\Page;
use App\Models\Pinjaman;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PinjamanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $pengajuanPinjaman = Pinjaman::query()
            // ->search($request->input('search'))
            ->paginate($request->input('per_page', 10))
            ->onEachSide(2)
            ->withQueryString();

        return Inertia::render(Page::PengajuanPinjamanPAGES, [
            'pengajuanPinjaman' => $pengajuanPinjaman,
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
    public function show(Pinjaman $pinjaman)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Pinjaman $pinjaman)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pinjaman $pinjaman)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pinjaman $pinjaman)
    {
        //
    }
}
