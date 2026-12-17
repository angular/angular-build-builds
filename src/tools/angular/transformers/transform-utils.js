"use strict";
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStringLiteralValue = getStringLiteralValue;
/**
 * Extracts the string value from a string literal or no-substitution template literal,
 * matching TypeScript's `isStringLiteralLike`.
 */
function getStringLiteralValue(node) {
    if (!node) {
        return undefined;
    }
    if (node.type === 'Literal' && typeof node.value === 'string') {
        return node.value;
    }
    if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
        const quasi = node.quasis[0];
        return quasi?.value.cooked ?? quasi?.value.raw;
    }
    return undefined;
}
//# sourceMappingURL=transform-utils.js.map