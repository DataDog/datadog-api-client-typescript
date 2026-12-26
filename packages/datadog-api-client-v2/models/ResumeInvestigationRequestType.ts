/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The resource type for resume investigation requests.
 */

export type ResumeInvestigationRequestType =
  | typeof RESUME_INVESTIGATION_REQUEST
  | UnparsedObject;
export const RESUME_INVESTIGATION_REQUEST = "resume_investigation_request";
