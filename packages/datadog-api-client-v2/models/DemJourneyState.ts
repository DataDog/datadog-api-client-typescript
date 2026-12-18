/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DemJourneySignal } from "./DemJourneySignal";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The current technical health of the journey, evaluated from its contributing signals. Technical health is separate from journey conversion and observed user outcomes. An unknown or no-data state doesn't indicate a specific cause.
 */
export class DemJourneyState {
  /**
   * The overall technical health category of the journey, such as `good`. The list of categories can expand, so don't treat unrecognized values as healthy.
   */
  "kind"?: string;
  /**
   * The time of the most recent change to the health category, if available. This value doesn't reflect when each contributing metric was observed.
   */
  "lastChangedAt"?: Date;
  /**
   * The technical signals that contribute to this health state. This list doesn't include every configured relationship and isn't a count of triggered monitors.
   */
  "signals"?: Array<DemJourneySignal>;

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
    kind: {
      baseName: "kind",
      type: "string",
    },
    lastChangedAt: {
      baseName: "last_changed_at",
      type: "Date",
      format: "date-time",
    },
    signals: {
      baseName: "signals",
      type: "Array<DemJourneySignal>",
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
    return DemJourneyState.attributeTypeMap;
  }

  public constructor() {}
}
