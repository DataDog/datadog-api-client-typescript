/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * An item Metadata-only capture can enable. Each span item is structure or a number, never conversation text. `tool_usage` adds tool call and result counts; `tool_output_size` adds estimated tool output tokens, total and average; `tool_names` adds each tool call and result with its name, ID and type; `conversation_shape` adds every message with its role and no text; `input_size_by_role` adds estimated input tokens per role; `available_tools` adds the names of the tools the request offered; `generation_settings` adds numeric and enumerated settings such as temperature and the finish reason. `turn_classification` writes transient coding-agent turn records for task classification and adds nothing to spans.
 */

export type AiGatewayMetadataCaptureItem =
  | typeof TOOL_USAGE
  | typeof TOOL_OUTPUT_SIZE
  | typeof TOOL_NAMES
  | typeof CONVERSATION_SHAPE
  | typeof INPUT_SIZE_BY_ROLE
  | typeof AVAILABLE_TOOLS
  | typeof GENERATION_SETTINGS
  | typeof TURN_CLASSIFICATION
  | UnparsedObject;
export const TOOL_USAGE = "tool_usage";
export const TOOL_OUTPUT_SIZE = "tool_output_size";
export const TOOL_NAMES = "tool_names";
export const CONVERSATION_SHAPE = "conversation_shape";
export const INPUT_SIZE_BY_ROLE = "input_size_by_role";
export const AVAILABLE_TOOLS = "available_tools";
export const GENERATION_SETTINGS = "generation_settings";
export const TURN_CLASSIFICATION = "turn_classification";
