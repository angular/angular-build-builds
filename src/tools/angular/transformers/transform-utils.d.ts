/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import type { Node, Program } from '@oxc-project/types';
import type { MagicString } from 'magic-string';
import type { EcmaScriptModule, Visitor, visitorKeys } from 'oxc-parser';
/**
 * Shared per-file state passed to individual Oxc + MagicString Angular transformers.
 */
export interface AngularTransformContext {
    readonly filename: string;
    readonly code: string;
    readonly source: MagicString;
    readonly Visitor: typeof Visitor;
    readonly visitorKeys: typeof visitorKeys;
    getModule(): EcmaScriptModule;
    getProgram(): Program;
}
/**
 * Extracts the string value from a string literal or no-substitution template literal,
 * matching TypeScript's `isStringLiteralLike`.
 */
export declare function getStringLiteralValue(node: Node | null | undefined): string | undefined;
/**
 * Prepends `statement` to the top of `source`, placing it after a leading shebang line if present.
 */
export declare function prependStatement(code: string, source: MagicString, statement: string): void;
