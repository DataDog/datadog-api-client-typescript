/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Reported source of the change: `UI` for the Datadog app, `MCP` for a Model Context Protocol (MCP) client, or `TF` for Terraform. Null when no source was recorded.
 */

export type FeatureFlagChangeEventCreationSource =
  | typeof UI
  | typeof MCP
  | typeof TF
  | UnparsedObject;
export const UI = "UI";
export const MCP = "MCP";
export const TF = "TF";
