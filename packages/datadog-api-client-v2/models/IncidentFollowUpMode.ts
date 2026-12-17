/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The follow-up mode for the incident's organization. `legacy` means the organization uses incident todos. `external` means it uses follow-up drafts and linked work items.
 */

export type IncidentFollowUpMode =
  | typeof LEGACY
  | typeof EXTERNAL
  | UnparsedObject;
export const LEGACY = "legacy";
export const EXTERNAL = "external";
