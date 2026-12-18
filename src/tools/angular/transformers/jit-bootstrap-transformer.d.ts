/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { type AngularTransformContext } from './transform-utils';
/**
 * Fast-path check for whether source code may contain `platformBrowserDynamic`.
 */
export declare function mightContainJitBootstrap(code: string): boolean;
/**
 * Replaces unshadowed `platformBrowserDynamic(...)` calls with a namespace import of
 * `platformBrowser` from `@angular/platform-browser`, and removes any `platformBrowserDynamic`
 * import specifier(s) when no remaining runtime reference exists.
 *
 * Runs post-emit so TypeScript (when `useTypeScriptTranspilation` is enabled) or esbuild (under
 * `isolatedModules`) handles type-only import elision for all other specifiers in the file.
 */
export declare function applyJitBootstrapTransform(context: AngularTransformContext): void;
