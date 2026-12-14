/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EscalationPolicyStepTargetConfig } from "./EscalationPolicyStepTargetConfig";
import { EscalationPolicyStepTargetType } from "./EscalationPolicyStepTargetType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Defines a single escalation target within a step for an escalation policy creation or update request. Contains `id`, `type`, and optional `config`. For preview agent targets, `id` can be omitted; the server generates an identifier. Agent targets are in preview and are subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
 */
export class EscalationPolicyStepTarget {
  /**
   * Configuration for an escalation target, such as schedule position.
   */
  "config"?: EscalationPolicyStepTargetConfig;
  /**
   * Specifies the unique identifier for this target.
   */
  "id"?: string;
  /**
   * Specifies the type of escalation target: `users`, `schedules`, `teams`, or `agent`. The `agent` target is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access. An agent must be the only target in the first step and must be followed by a human escalation step.
   */
  "type"?: EscalationPolicyStepTargetType;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    config: {
      baseName: "config",
      type: "EscalationPolicyStepTargetConfig",
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "EscalationPolicyStepTargetType",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EscalationPolicyStepTarget.attributeTypeMap;
  }

  public constructor() {}
}
