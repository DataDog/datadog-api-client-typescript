import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * How the rules of the scanning group are managed. A `managed` group includes every library rule
 * with one of its subscribed rule labels. A `user` group only includes the rules added to it.
 */
export type SensitiveDataScannerGroupManagementMode =
  | typeof MANAGED
  | typeof USER
  | UnparsedObject;
export const MANAGED = "managed";
export const USER = "user";
