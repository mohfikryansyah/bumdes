import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengaturan/pembayaran',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengaturanPembayaranController::edit
 * @see app/Http/Controllers/PengaturanPembayaranController.php:16
 * @route '/pengaturan/pembayaran'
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
* @see \App\Http\Controllers\PengaturanPembayaranController::update
 * @see app/Http/Controllers/PengaturanPembayaranController.php:56
 * @route '/pengaturan/pembayaran'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/pengaturan/pembayaran',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PengaturanPembayaranController::update
 * @see app/Http/Controllers/PengaturanPembayaranController.php:56
 * @route '/pengaturan/pembayaran'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaturanPembayaranController::update
 * @see app/Http/Controllers/PengaturanPembayaranController.php:56
 * @route '/pengaturan/pembayaran'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PengaturanPembayaranController::update
 * @see app/Http/Controllers/PengaturanPembayaranController.php:56
 * @route '/pengaturan/pembayaran'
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
* @see \App\Http\Controllers\PengaturanPembayaranController::update
 * @see app/Http/Controllers/PengaturanPembayaranController.php:56
 * @route '/pengaturan/pembayaran'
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
const pengaturanPembayaran = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default pengaturanPembayaran