import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengajuan-pinjaman',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PinjamanController::index
 * @see app/Http/Controllers/PinjamanController.php:15
 * @route '/pengajuan-pinjaman'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengajuan-pinjaman/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PinjamanController::create
 * @see app/Http/Controllers/PinjamanController.php:31
 * @route '/pengajuan-pinjaman/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\PinjamanController::store
 * @see app/Http/Controllers/PinjamanController.php:39
 * @route '/pengajuan-pinjaman'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengajuan-pinjaman',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PinjamanController::store
 * @see app/Http/Controllers/PinjamanController.php:39
 * @route '/pengajuan-pinjaman'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::store
 * @see app/Http/Controllers/PinjamanController.php:39
 * @route '/pengajuan-pinjaman'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PinjamanController::store
 * @see app/Http/Controllers/PinjamanController.php:39
 * @route '/pengajuan-pinjaman'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::store
 * @see app/Http/Controllers/PinjamanController.php:39
 * @route '/pengajuan-pinjaman'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
export const show = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengajuan-pinjaman/{pengajuan_pinjaman}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
show.url = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengajuan_pinjaman: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    pengajuan_pinjaman: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        pengajuan_pinjaman: args.pengajuan_pinjaman,
                }

    return show.definition.url
            .replace('{pengajuan_pinjaman}', parsedArgs.pengajuan_pinjaman.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
show.get = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
show.head = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
    const showForm = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
        showForm.get = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PinjamanController::show
 * @see app/Http/Controllers/PinjamanController.php:47
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
        showForm.head = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
export const edit = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
edit.url = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengajuan_pinjaman: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    pengajuan_pinjaman: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        pengajuan_pinjaman: args.pengajuan_pinjaman,
                }

    return edit.definition.url
            .replace('{pengajuan_pinjaman}', parsedArgs.pengajuan_pinjaman.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
edit.get = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
edit.head = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
    const editForm = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
        editForm.get = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PinjamanController::edit
 * @see app/Http/Controllers/PinjamanController.php:55
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}/edit'
 */
        editForm.head = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
export const update = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pengajuan-pinjaman/{pengajuan_pinjaman}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
update.url = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengajuan_pinjaman: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    pengajuan_pinjaman: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        pengajuan_pinjaman: args.pengajuan_pinjaman,
                }

    return update.definition.url
            .replace('{pengajuan_pinjaman}', parsedArgs.pengajuan_pinjaman.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
update.put = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
update.patch = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
    const updateForm = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
        updateForm.put = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\PinjamanController::update
 * @see app/Http/Controllers/PinjamanController.php:63
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
        updateForm.patch = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\PinjamanController::destroy
 * @see app/Http/Controllers/PinjamanController.php:71
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
export const destroy = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pengajuan-pinjaman/{pengajuan_pinjaman}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\PinjamanController::destroy
 * @see app/Http/Controllers/PinjamanController.php:71
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
destroy.url = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengajuan_pinjaman: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    pengajuan_pinjaman: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        pengajuan_pinjaman: args.pengajuan_pinjaman,
                }

    return destroy.definition.url
            .replace('{pengajuan_pinjaman}', parsedArgs.pengajuan_pinjaman.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PinjamanController::destroy
 * @see app/Http/Controllers/PinjamanController.php:71
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
destroy.delete = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\PinjamanController::destroy
 * @see app/Http/Controllers/PinjamanController.php:71
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
    const destroyForm = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PinjamanController::destroy
 * @see app/Http/Controllers/PinjamanController.php:71
 * @route '/pengajuan-pinjaman/{pengajuan_pinjaman}'
 */
        destroyForm.delete = (args: { pengajuan_pinjaman: string | number } | [pengajuan_pinjaman: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const pengajuanPinjaman = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default pengajuanPinjaman