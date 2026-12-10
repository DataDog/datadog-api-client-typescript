/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Result of the managed policy check. `VALIDATION_STATUS_OK` means the policy is attached and
 * `VALIDATION_STATUS_MISSING_POLICY` means it is not. `VALIDATION_STATUS_CREDENTIAL_ERROR` and
 * `VALIDATION_STATUS_PERMISSION_ERROR` mean Datadog could not complete the check because it could
 * not assume the integration's credentials or was not allowed to list its attached policies.
 * `VALIDATION_STATUS_UNSPECIFIED` is the default value and is not returned for a completed check;
 * treat it as an unknown result.
 */

export type AWSManagedPolicyValidationStatus =
  | typeof VALIDATION_STATUS_UNSPECIFIED
  | typeof VALIDATION_STATUS_OK
  | typeof VALIDATION_STATUS_MISSING_POLICY
  | typeof VALIDATION_STATUS_CREDENTIAL_ERROR
  | typeof VALIDATION_STATUS_PERMISSION_ERROR
  | UnparsedObject;
export const VALIDATION_STATUS_UNSPECIFIED = "VALIDATION_STATUS_UNSPECIFIED";
export const VALIDATION_STATUS_OK = "VALIDATION_STATUS_OK";
export const VALIDATION_STATUS_MISSING_POLICY =
  "VALIDATION_STATUS_MISSING_POLICY";
export const VALIDATION_STATUS_CREDENTIAL_ERROR =
  "VALIDATION_STATUS_CREDENTIAL_ERROR";
export const VALIDATION_STATUS_PERMISSION_ERROR =
  "VALIDATION_STATUS_PERMISSION_ERROR";
