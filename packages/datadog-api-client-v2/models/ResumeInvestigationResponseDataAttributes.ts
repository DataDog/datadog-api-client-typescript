/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for the resume investigation response.
 */
export class ResumeInvestigationResponseDataAttributes {
  /**
   * The number of the resumed attempt. The original run is attempt `0`, and resumed attempts are numbered from `1`.
   */
  "attemptNumber": number;
  /**
   * The identifier of the job that runs the resumed attempt.
   */
  "jobId": string;
  /**
   * The unique identifier of the follow-up message that starts the resumed attempt.
   */
  "steerRequestUuid": string;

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
    attemptNumber: {
      baseName: "attempt_number",
      type: "number",
      required: true,
      format: "int32",
    },
    jobId: {
      baseName: "job_id",
      type: "string",
      required: true,
    },
    steerRequestUuid: {
      baseName: "steer_request_uuid",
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
    return ResumeInvestigationResponseDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
