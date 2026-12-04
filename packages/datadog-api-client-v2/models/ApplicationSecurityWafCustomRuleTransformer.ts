/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A WAF transformer applied to the inputs before the conditions are evaluated. `keys_only` and `values_only` select whether the conditions run on the keys or the values of the inputs.
 */

export type ApplicationSecurityWafCustomRuleTransformer =
  | typeof KEYS_ONLY
  | typeof VALUES_ONLY
  | typeof LOWERCASE
  | typeof REMOVE_NULLS
  | typeof COMPRESS_WHITESPACE
  | typeof NORMALIZE_PATH
  | typeof NORMALIZE_PATH_WIN
  | typeof URL_DECODE
  | typeof URL_DECODE_IIS
  | typeof CSS_DECODE
  | typeof JS_DECODE
  | typeof HTML_ENTITY_DECODE
  | typeof BASE64_DECODE
  | typeof BASE64URL_DECODE
  | typeof BASE64_ENCODE
  | typeof SHELL_UNESCAPE
  | typeof URL_BASENAME
  | typeof URL_PATH
  | typeof URL_QUERYSTRING
  | typeof REMOVE_COMMENTS
  | typeof UNICODE_NORMALIZE
  | UnparsedObject;
export const KEYS_ONLY = "keys_only";
export const VALUES_ONLY = "values_only";
export const LOWERCASE = "lowercase";
export const REMOVE_NULLS = "remove_nulls";
export const COMPRESS_WHITESPACE = "compress_whitespace";
export const NORMALIZE_PATH = "normalize_path";
export const NORMALIZE_PATH_WIN = "normalize_path_win";
export const URL_DECODE = "url_decode";
export const URL_DECODE_IIS = "url_decode_iis";
export const CSS_DECODE = "css_decode";
export const JS_DECODE = "js_decode";
export const HTML_ENTITY_DECODE = "html_entity_decode";
export const BASE64_DECODE = "base64_decode";
export const BASE64URL_DECODE = "base64url_decode";
export const BASE64_ENCODE = "base64_encode";
export const SHELL_UNESCAPE = "shell_unescape";
export const URL_BASENAME = "url_basename";
export const URL_PATH = "url_path";
export const URL_QUERYSTRING = "url_querystring";
export const REMOVE_COMMENTS = "remove_comments";
export const UNICODE_NORMALIZE = "unicode_normalize";
