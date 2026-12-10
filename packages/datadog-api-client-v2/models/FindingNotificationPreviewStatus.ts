/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The notification status for the given finding type. `success` means a matching finding was found and the test notification was queued. `default` means no matching finding was found and a placeholder test notification was queued instead. `error` means the test notification couldn't be built or queued. A queued notification can still fail to reach its target later; the response doesn't report it.
 */

export type FindingNotificationPreviewStatus =
  | typeof SUCCESS
  | typeof DEFAULT
  | typeof ERROR
  | UnparsedObject;
export const SUCCESS = "success";
export const DEFAULT = "default";
export const ERROR = "error";
