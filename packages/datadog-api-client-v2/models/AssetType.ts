/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The asset type. `ServerlessFunction` is deprecated and no longer returned or accepted by the API; use `ServerlessFunctionCode` instead.
 */

export type AssetType =
  | typeof REPOSITORY
  | typeof SERVICE
  | typeof HOST
  | typeof HOSTIMAGE
  | typeof IMAGE
  | typeof SERVERLESSFUNCTION
  | typeof SERVERLESSFUNCTIONCODE
  | UnparsedObject;
export const REPOSITORY = "Repository";
export const SERVICE = "Service";
export const HOST = "Host";
export const HOSTIMAGE = "HostImage";
export const IMAGE = "Image";
export const SERVERLESSFUNCTION = "ServerlessFunction";
export const SERVERLESSFUNCTIONCODE = "ServerlessFunctionCode";
