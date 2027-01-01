/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The latest run of one step of a rule execution. `evaluation` computes the outcomes of the rule; `indexing` makes them visible in scores and campaigns.
 */
export class RuleExecutionLifecycle {
  /**
   * End time of the latest run. Omitted while it runs.
   */
  "completedAt"?: Date;
  /**
   * Start time of the latest successful run.
   */
  "lastSuccessfulStartedAt"?: Date;
  /**
   * True when the latest run has been `running` for too long and has probably stopped.
   */
  "stale": boolean;
  /**
   * Start time of the latest run.
   */
  "startedAt"?: Date;
  /**
   * Status of the latest run, such as `running`, `success`, or `error`.
   */
  "status": string;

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
    completedAt: {
      baseName: "completed_at",
      type: "Date",
      format: "date-time",
    },
    lastSuccessfulStartedAt: {
      baseName: "last_successful_started_at",
      type: "Date",
      format: "date-time",
    },
    stale: {
      baseName: "stale",
      type: "boolean",
      required: true,
    },
    startedAt: {
      baseName: "started_at",
      type: "Date",
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "string",
      required: true,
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
    return RuleExecutionLifecycle.attributeTypeMap;
  }

  public constructor() {}
}
