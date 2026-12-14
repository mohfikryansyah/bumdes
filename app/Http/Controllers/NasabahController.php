<?php

namespace App\Http\Controllers;

use App\Actions\Nasabah\CreateNasabahAction;
use App\Http\Requests\Nasabah\StoreNasabahRequest;
use App\Models\Nasabah;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NasabahController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $nasabah = Nasabah::query()
            ->with('user')
            ->search($request->input('search'))
            ->paginate($request->input('per_page', 10))
            ->onEachSide(2)
            ->withQueryString();

            dd($nasabah);

        return Inertia::render('menu-sidebar/nasabah/pages', [
            'nasabah' => $nasabah,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        return Inertia::render('menu-sidebar/nasabah/create', [
            'nasabah' => $request->user()->nasabah,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreNasabahRequest $request, CreateNasabahAction $action)
    {
        $action->handle($request->validated());

        return redirect()->route('profile.edit')->with('success', 'Data diri nasabah berhasil diperbarui.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Nasabah $nasabah)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Nasabah $nasabah)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Nasabah $nasabah)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Nasabah $nasabah)
    {
        //
    }
}
