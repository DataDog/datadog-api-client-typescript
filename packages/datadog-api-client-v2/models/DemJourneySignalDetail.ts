/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DemJourneyBurnRateSnapshot } from "./DemJourneyBurnRateSnapshot";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Optional signal-specific details. Only details applicable to the signal type and available in this response are populated.
 */
export class DemJourneySignalDetail {
  /**
   * The stored SLO burn-rate snapshot, if available. This detail is returned when you get a single journey and can be omitted from search results. An omitted numeric field doesn't mean the value is zero.
   */
  "burnRate"?: DemJourneyBurnRateSnapshot;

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
    burnRate: {
      baseName: "burn_rate",
      type: "DemJourneyBurnRateSnapshot",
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
    return DemJourneySignalDetail.attributeTypeMap;
  }

  public constructor() {}
}
