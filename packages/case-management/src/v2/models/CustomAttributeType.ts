import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The data type of the custom attribute, which determines the allowed values and UI input control. `USER` attributes accept a single user UUID (`is_multi: false`).
 */
export type CustomAttributeType =
  | typeof URL
  | typeof TEXT
  | typeof NUMBER
  | typeof SELECT
  | typeof USER
  | UnparsedObject;
export const URL = "URL";
export const TEXT = "TEXT";
export const NUMBER = "NUMBER";
export const SELECT = "SELECT";
export const USER = "USER";
