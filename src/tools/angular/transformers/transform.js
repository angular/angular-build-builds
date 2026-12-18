"use strict";
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformAngularCode = transformAngularCode;
const magic_string_1 = require("magic-string");
const node_module_1 = require("node:module");
const node_path_1 = require("node:path");
const source_map_1 = require("../../../utils/source-map");
const jit_bootstrap_transformer_1 = require("./jit-bootstrap-transformer");
const lazy_routes_transformer_1 = require("./lazy-routes-transformer");
const web_worker_transformer_1 = require("./web-worker-transformer");
let localRequire;
let oxcParserModule;
let remappingFn;
function getOxcParser() {
    if (!oxcParserModule) {
        localRequire ??= (0, node_module_1.createRequire)(__filename);
        oxcParserModule = localRequire('oxc-parser');
    }
    return oxcParserModule;
}
function getRemapping() {
    if (!remappingFn) {
        localRequire ??= (0, node_module_1.createRequire)(__filename);
        remappingFn = localRequire('@ampproject/remapping');
    }
    return remappingFn;
}
/**
 * Runs enabled Angular Oxc + MagicString source transformations in a single parse pass.
 * Returns `code` unchanged (without loading `oxc-parser` or parsing) when no candidate
 * tokens match.
 */
function transformAngularCode(filename, code, options) {
    const checkBootstrap = !!options.replaceBootstrap && (0, jit_bootstrap_transformer_1.mightContainJitBootstrap)(code);
    const checkLazyRoutes = !!options.lazyRoutes && (0, lazy_routes_transformer_1.mightContainLazyRoutes)(code);
    const checkWebWorker = !!options.processWebWorker && (0, web_worker_transformer_1.mightContainWebWorker)(code);
    if (!checkBootstrap && !checkLazyRoutes && !checkWebWorker) {
        return code;
    }
    const inputSourceMap = options.sourcemap ? (0, source_map_1.loadInputSourceMap)(filename, code) : undefined;
    const strippedCode = (0, source_map_1.removeSourceMappingURL)(code);
    const { parseSync, Visitor, visitorKeys } = getOxcParser();
    const parseResult = parseSync(filename, strippedCode, {
        lang: options.isJavaScript ? 'js' : undefined,
        sourceType: 'unambiguous',
    });
    if (parseResult.errors.length > 0) {
        // Avoid editing a partially recovered AST; leave the code unchanged for downstream
        // tooling (e.g., esbuild) to report the syntax errors.
        // NOTE: If the code is valid for TypeScript/esbuild but rejected by oxc, the enabled
        // transforms are skipped silently. For web workers this means the worker is not bundled
        // and the original URL is emitted, failing only at runtime.
        // TODO: Report a warning (e.g., via `EmitFileResult`) when transforms are skipped here.
        return code;
    }
    const source = new magic_string_1.MagicString(strippedCode);
    let moduleInfo;
    let program;
    const context = {
        filename,
        code: strippedCode,
        source,
        Visitor,
        visitorKeys,
        getModule: () => (moduleInfo ??= parseResult.module),
        getProgram: () => (program ??= parseResult.program),
    };
    if (checkBootstrap) {
        (0, jit_bootstrap_transformer_1.applyJitBootstrapTransform)(context);
    }
    if (checkLazyRoutes && options.lazyRoutes) {
        (0, lazy_routes_transformer_1.applyLazyRoutesTransform)(context, options.lazyRoutes);
    }
    if (checkWebWorker && options.processWebWorker) {
        (0, web_worker_transformer_1.applyWebWorkerTransform)(context, options.processWebWorker);
    }
    if (!source.hasChanged()) {
        return code;
    }
    let output = source.toString();
    if (options.sourcemap) {
        const sourceName = (0, node_path_1.basename)(filename);
        let serializedMap;
        if (inputSourceMap) {
            const rawMap = source.generateDecodedMap({
                hires: 'boundary',
                file: sourceName,
                source: sourceName,
            });
            const remapping = getRemapping();
            serializedMap = remapping([{ ...rawMap, version: 3 }, inputSourceMap], () => null).toString();
        }
        else {
            serializedMap = source
                .generateMap({
                hires: 'boundary',
                file: sourceName,
                source: sourceName,
                includeContent: true,
            })
                .toString();
        }
        const base64Map = Buffer.from(serializedMap).toString('base64');
        const separator = output.endsWith('\n') ? '' : '\n';
        output += `${separator}//# sourceMappingURL=data:application/json;charset=utf-8;base64,${base64Map}`;
    }
    return output;
}
//# sourceMappingURL=transform.js.map