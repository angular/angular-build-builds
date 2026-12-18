/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { type AngularTransformContext } from './transform-utils';
/**
 * Callback that processes a discovered web worker entry point and returns the replacement
 * specifier to emit (or the original `file` if it should remain unchanged).
 */
export type WebWorkerFileProcessor = (file: string, importer: string) => string;
/**
 * Fast-path check for whether source code may contain a `Worker` or `SharedWorker` instantiation
 * referencing `import.meta.url`.
 */
export declare function mightContainWebWorker(code: string): boolean;
/**
 * Processes `Worker` and `SharedWorker` entry points referencing `new URL(..., import.meta.url)`
 * and rewrites their URL string arguments to the bundled worker path returned by `fileProcessor`.
 * Unsupported worker expressions are left in their original form.
 */
export declare function applyWebWorkerTransform(context: AngularTransformContext, fileProcessor: WebWorkerFileProcessor): void;
