/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
 */
export class OpenAIComplianceConversationMessagesIntegrationDataflowRequest {
  /**
   * Whether Datadog collects this data. Defaults to `false`. Set to `true` to start collection.
   */
  "enabled": boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIComplianceConversationMessagesIntegrationDataflowRequest.attributeTypeMap;
  }

  public constructor() {}
}
