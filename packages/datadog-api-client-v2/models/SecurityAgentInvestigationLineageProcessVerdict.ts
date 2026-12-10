/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Verdict on the process. Absent when the process has none.
 */

export type SecurityAgentInvestigationLineageProcessVerdict =
  | typeof BENIGN
  | typeof SUSPICIOUS
  | typeof UNINVESTIGATED
  | UnparsedObject;
export const BENIGN = "benign";
export const SUSPICIOUS = "suspicious";
export const UNINVESTIGATED = "uninvestigated";
