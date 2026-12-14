import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengaturan/aplikasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengaturanAplikasiController::edit
 * @see app/Http/Controllers/PengaturanAplikasiController.php:17
 * @route '/pengaturan/aplikasi'
 */
        editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\PengaturanAplikasiController::update
 * @see app/Http/Controllers/PengaturanAplikasiController.php:31
 * @route '/pengaturan/aplikasi'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/pengaturan/aplikasi',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PengaturanAplikasiController::update
 * @see app/Http/Controllers/PengaturanAplikasiController.php:31
 * @route '/pengaturan/aplikasi'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaturanAplikasiController::update
 * @see app/Http/Controllers/PengaturanAplikasiController.php:31
 * @route '/pengaturan/aplikasi'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PengaturanAplikasiController::update
 * @see app/Http/Controllers/PengaturanAplikasiController.php:31
 * @route '/pengaturan/aplikasi'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PengaturanAplikasiController::update
 * @see app/Http/Controllers/PengaturanAplikasiController.php:31
 * @route '/pengaturan/aplikasi'
 */
        updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const pengaturanAplikasi = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default pengaturanAplikasi