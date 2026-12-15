/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A related resource that can be included with an incident postmortem.
 */

export type IncidentPostmortemRelatedObject =
  | typeof INCIDENT
  | typeof LAST_MODIFIED_BY_USER
  | typeof POSTMORTEM_OWNER_USER
  | typeof POSTMORTEM_OWNER_RESPONDER
  | UnparsedObject;
export const INCIDENT = "incident";
export const LAST_MODIFIED_BY_USER = "last_modified_by_user";
export const POSTMORTEM_OWNER_USER = "postmortem_owner_user";
export const POSTMORTEM_OWNER_RESPONDER = "postmortem_owner_responder";
