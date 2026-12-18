/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { type LazyRoutesTransformOptions } from './lazy-routes-transformer';
import { type WebWorkerFileProcessor } from './web-worker-transformer';
export interface AngularTransformOptions {
    /** Whether `code` has already been transpiled to JavaScript (even if `filename` ends in `.ts`). */
    isJavaScript?: boolean;
    /** Whether to emit or remap an inline base64 sourcemap when edits are made. */
    sourcemap?: boolean;
    /** Whether to replace `platformBrowserDynamic` calls with `platformBrowser` for AOT. */
    replaceBootstrap?: boolean;
    /** Options for the lazy-routes SSR metadata transformer. Omit to skip. */
    lazyRoutes?: LazyRoutesTransformOptions;
    /** Callback for processing web worker entry points. Omit to skip. */
    processWebWorker?: WebWorkerFileProcessor;
}
/**
 * Runs enabled Angular Oxc + MagicString source transformations in a single parse pass.
 * Returns `code` unchanged (without loading `oxc-parser` or parsing) when no candidate
 * tokens match.
 */
export declare function transformAngularCode(filename: string, code: string, options: AngularTransformOptions): string;
