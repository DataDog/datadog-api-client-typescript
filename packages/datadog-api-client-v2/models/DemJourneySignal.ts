/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DemJourneySignalDetail } from "./DemJourneySignalDetail";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A technical signal that contributes to the journey's health state. A configured association with the journey doesn't guarantee that a signal appears in this response.
 */
export class DemJourneySignal {
  /**
   * Optional signal-specific details. Only details applicable to the signal type and available in this response are populated.
   */
  "detail"?: DemJourneySignalDetail;
  /**
   * The ID of the contributing SLO, not the ID of the related test, test suite, or RUM operation.
   */
  "signalRef"?: string;
  /**
   * The type of the contributing SLO, such as `test_suite_slo` or `operation_slo`.
   */
  "signalType"?: string;
  /**
   * The evaluated status of this signal, such as `ok`. An unknown or no-data status doesn't indicate an execution result or a specific cause.
   */
  "status"?: string;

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
    detail: {
      baseName: "detail",
      type: "DemJourneySignalDetail",
    },
    signalRef: {
      baseName: "signal_ref",
      type: "string",
    },
    signalType: {
      baseName: "signal_type",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "string",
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
    return DemJourneySignal.attributeTypeMap;
  }

  public constructor() {}
}
