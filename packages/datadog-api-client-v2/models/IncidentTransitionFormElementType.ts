/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The kind of input the form element asks for. `user_defined_field` asks for the value of an incident field; `responder_role` asks for a responder to fill a role.
 */

export type IncidentTransitionFormElementType =
  | typeof USER_DEFINED_FIELD
  | typeof RESPONDER_ROLE
  | UnparsedObject;
export const USER_DEFINED_FIELD = "user_defined_field";
export const RESPONDER_ROLE = "responder_role";
