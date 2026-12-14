import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/nasabah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\NasabahController::index
 * @see app/Http/Controllers/NasabahController.php:16
 * @route '/nasabah'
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
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/nasabah/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\NasabahController::create
 * @see app/Http/Controllers/NasabahController.php:35
 * @route '/nasabah/create'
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
* @see \App\Http\Controllers\NasabahController::store
 * @see app/Http/Controllers/NasabahController.php:45
 * @route '/nasabah'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/nasabah',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NasabahController::store
 * @see app/Http/Controllers/NasabahController.php:45
 * @route '/nasabah'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::store
 * @see app/Http/Controllers/NasabahController.php:45
 * @route '/nasabah'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\NasabahController::store
 * @see app/Http/Controllers/NasabahController.php:45
 * @route '/nasabah'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NasabahController::store
 * @see app/Http/Controllers/NasabahController.php:45
 * @route '/nasabah'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
export const show = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/nasabah/{nasabah}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
show.url = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { nasabah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { nasabah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    nasabah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        nasabah: typeof args.nasabah === 'object'
                ? args.nasabah.id
                : args.nasabah,
                }

    return show.definition.url
            .replace('{nasabah}', parsedArgs.nasabah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
show.get = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
show.head = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
    const showForm = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
        showForm.get = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\NasabahController::show
 * @see app/Http/Controllers/NasabahController.php:55
 * @route '/nasabah/{nasabah}'
 */
        showForm.head = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
export const edit = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/nasabah/{nasabah}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
edit.url = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { nasabah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { nasabah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    nasabah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        nasabah: typeof args.nasabah === 'object'
                ? args.nasabah.id
                : args.nasabah,
                }

    return edit.definition.url
            .replace('{nasabah}', parsedArgs.nasabah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
edit.get = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
edit.head = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
    const editForm = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
        editForm.get = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\NasabahController::edit
 * @see app/Http/Controllers/NasabahController.php:63
 * @route '/nasabah/{nasabah}/edit'
 */
        editForm.head = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
export const update = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/nasabah/{nasabah}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
update.url = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { nasabah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { nasabah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    nasabah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        nasabah: typeof args.nasabah === 'object'
                ? args.nasabah.id
                : args.nasabah,
                }

    return update.definition.url
            .replace('{nasabah}', parsedArgs.nasabah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
update.put = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
update.patch = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
    const updateForm = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
        updateForm.put = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\NasabahController::update
 * @see app/Http/Controllers/NasabahController.php:71
 * @route '/nasabah/{nasabah}'
 */
        updateForm.patch = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\NasabahController::destroy
 * @see app/Http/Controllers/NasabahController.php:79
 * @route '/nasabah/{nasabah}'
 */
export const destroy = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/nasabah/{nasabah}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\NasabahController::destroy
 * @see app/Http/Controllers/NasabahController.php:79
 * @route '/nasabah/{nasabah}'
 */
destroy.url = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { nasabah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { nasabah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    nasabah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        nasabah: typeof args.nasabah === 'object'
                ? args.nasabah.id
                : args.nasabah,
                }

    return destroy.definition.url
            .replace('{nasabah}', parsedArgs.nasabah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NasabahController::destroy
 * @see app/Http/Controllers/NasabahController.php:79
 * @route '/nasabah/{nasabah}'
 */
destroy.delete = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\NasabahController::destroy
 * @see app/Http/Controllers/NasabahController.php:79
 * @route '/nasabah/{nasabah}'
 */
    const destroyForm = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NasabahController::destroy
 * @see app/Http/Controllers/NasabahController.php:79
 * @route '/nasabah/{nasabah}'
 */
        destroyForm.delete = (args: { nasabah: string | number | { id: string | number } } | [nasabah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const nasabah = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default nasabah