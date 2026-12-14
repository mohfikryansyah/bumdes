import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengaturan/akun-bank',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AkunBankController::index
 * @see app/Http/Controllers/AkunBankController.php:14
 * @route '/pengaturan/akun-bank'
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
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengaturan/akun-bank/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AkunBankController::create
 * @see app/Http/Controllers/AkunBankController.php:26
 * @route '/pengaturan/akun-bank/create'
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
* @see \App\Http\Controllers\AkunBankController::store
 * @see app/Http/Controllers/AkunBankController.php:34
 * @route '/pengaturan/akun-bank'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengaturan/akun-bank',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AkunBankController::store
 * @see app/Http/Controllers/AkunBankController.php:34
 * @route '/pengaturan/akun-bank'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::store
 * @see app/Http/Controllers/AkunBankController.php:34
 * @route '/pengaturan/akun-bank'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\AkunBankController::store
 * @see app/Http/Controllers/AkunBankController.php:34
 * @route '/pengaturan/akun-bank'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::store
 * @see app/Http/Controllers/AkunBankController.php:34
 * @route '/pengaturan/akun-bank'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
export const show = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengaturan/akun-bank/{akun_bank}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
show.url = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { akun_bank: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { akun_bank: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    akun_bank: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        akun_bank: typeof args.akun_bank === 'object'
                ? args.akun_bank.id
                : args.akun_bank,
                }

    return show.definition.url
            .replace('{akun_bank}', parsedArgs.akun_bank.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
show.get = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
show.head = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
    const showForm = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
        showForm.get = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AkunBankController::show
 * @see app/Http/Controllers/AkunBankController.php:42
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
        showForm.head = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
export const edit = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengaturan/akun-bank/{akun_bank}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
edit.url = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { akun_bank: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { akun_bank: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    akun_bank: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        akun_bank: typeof args.akun_bank === 'object'
                ? args.akun_bank.id
                : args.akun_bank,
                }

    return edit.definition.url
            .replace('{akun_bank}', parsedArgs.akun_bank.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
edit.get = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
edit.head = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
    const editForm = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
        editForm.get = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AkunBankController::edit
 * @see app/Http/Controllers/AkunBankController.php:50
 * @route '/pengaturan/akun-bank/{akun_bank}/edit'
 */
        editForm.head = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
export const update = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pengaturan/akun-bank/{akun_bank}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
update.url = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { akun_bank: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { akun_bank: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    akun_bank: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        akun_bank: typeof args.akun_bank === 'object'
                ? args.akun_bank.id
                : args.akun_bank,
                }

    return update.definition.url
            .replace('{akun_bank}', parsedArgs.akun_bank.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
update.put = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
update.patch = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
    const updateForm = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
        updateForm.put = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\AkunBankController::update
 * @see app/Http/Controllers/AkunBankController.php:58
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
        updateForm.patch = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\AkunBankController::destroy
 * @see app/Http/Controllers/AkunBankController.php:66
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
export const destroy = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pengaturan/akun-bank/{akun_bank}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AkunBankController::destroy
 * @see app/Http/Controllers/AkunBankController.php:66
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
destroy.url = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { akun_bank: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { akun_bank: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    akun_bank: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        akun_bank: typeof args.akun_bank === 'object'
                ? args.akun_bank.id
                : args.akun_bank,
                }

    return destroy.definition.url
            .replace('{akun_bank}', parsedArgs.akun_bank.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AkunBankController::destroy
 * @see app/Http/Controllers/AkunBankController.php:66
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
destroy.delete = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\AkunBankController::destroy
 * @see app/Http/Controllers/AkunBankController.php:66
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
    const destroyForm = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AkunBankController::destroy
 * @see app/Http/Controllers/AkunBankController.php:66
 * @route '/pengaturan/akun-bank/{akun_bank}'
 */
        destroyForm.delete = (args: { akun_bank: string | number | { id: string | number } } | [akun_bank: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const akunBank = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default akunBank