/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type for an external tool action connection binding.
 */

export type SecurityAgentActionConnectionType =
  | typeof ACTION_CONNECTION_BINDING
  | UnparsedObject;
export const ACTION_CONNECTION_BINDING = "action_connection_binding";
