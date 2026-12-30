/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * State of the committed use discount metadata export of a GCP billing account.
 */

export type CommitmentsGcpMetadataExportState =
  | typeof MISSING
  | typeof OPTED_OUT
  | typeof PENDING
  | typeof OK
  | typeof ERROR
  | UnparsedObject;
export const MISSING = "missing";
export const OPTED_OUT = "opted_out";
export const PENDING = "pending";
export const OK = "ok";
export const ERROR = "error";
