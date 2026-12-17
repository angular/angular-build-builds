/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { type AngularTransformContext } from './transform-utils';
/**
 * Resolves a dynamic import module specifier relative to `containingFile` to a POSIX-normalized
 * file path, or `undefined` if the module cannot be resolved.
 */
export type ResolveModuleFn = (specifier: string, containingFile: string) => string | undefined;
/**
 * Options for applying the lazy-routes SSR metadata transformation.
 */
export interface LazyRoutesTransformOptions {
    /** POSIX-normalized base path used to compute the relative `ɵentryName`. */
    basePath: string;
    /** Resolves a module specifier relative to the importing file. */
    resolveModule: ResolveModuleFn;
}
/**
 * Fast-path check for whether source code may contain `loadComponent` or `loadChildren`.
 */
export declare function mightContainLazyRoutes(code: string): boolean;
/**
 * Appends a `ɵentryName` SSR metadata spread property to lazy-loaded route object literals
 * containing `loadComponent` or `loadChildren` with a statically analyzable dynamic `import()`.
 *
 * @example
 * **Before:**
 * ```ts
 * const routes: Routes = [
 *   {
 *     path: 'lazy',
 *     loadChildren: () => import('./lazy/lazy.module').then(m => m.LazyModule)
 *   }
 * ];
 * ```
 *
 * **After:**
 * ```ts
 * const routes: Routes = [
 *   {
 *     path: 'lazy',
 *     loadChildren: () => import('./lazy/lazy.module').then(m => m.LazyModule),
 *     ...(typeof ngServerMode !== "undefined" && ngServerMode ? { ɵentryName: "lazy/lazy.module.ts" } : {})
 *   }
 * ];
 * ```
 */
export declare function applyLazyRoutesTransform(context: AngularTransformContext, options: LazyRoutesTransformOptions): void;
