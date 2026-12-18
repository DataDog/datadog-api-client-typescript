/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DemJourneyRum } from "./DemJourneyRum";
import { DemJourneyState } from "./DemJourneyState";
import { DemTestSuiteNested } from "./DemTestSuiteNested";
import { DemUser } from "./DemUser";
import { DemVariant } from "./DemVariant";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes returned in a DEM journey response. The saved RUM boundaries, global filter, and nested variants are in `journey_rum`. `test_suite` contains the active Synthetic test suite associated with the journey. This field is omitted when no active suite is found or when the association can't be retrieved, so its absence doesn't confirm that the journey has no associated test suite.
 */
export class DemJourneyResponseAttributes {
  /**
   * The timestamp when the journey was created.
   */
  "createdAt": Date;
  /**
   * A Datadog user associated with a DEM operation.
   */
  "createdBy": DemUser;
  /**
   * An optional human-readable description of the journey.
   */
  "description"?: string;
  /**
   * The saved RUM definition for a journey. `rum_steps` contains the ordered start and stop boundaries of the parent journey. `variants` contains saved named subflows and their ordered intermediate steps. Each variant applies between the parent boundaries and uses the applicable parent, node, and variant filters.
   */
  "journeyRum": DemJourneyRum;
  /**
   * The name of the DEM journey.
   */
  "name": string;
  /**
   * The organization ID that owns this journey.
   */
  "orgId": Int64;
  /**
   * The current technical health of the journey, evaluated from its contributing signals. Technical health is separate from journey conversion and observed user outcomes. An unknown or no-data state doesn't indicate a specific cause.
   */
  "state"?: DemJourneyState;
  /**
   * List of tags associated with a DEM resource.
   */
  "tags": Array<string>;
  /**
   * A test suite associated with a DEM resource.
   */
  "testSuite"?: DemTestSuiteNested;
  /**
   * The timestamp when the journey was last updated. This field can be omitted or null.
   */
  "updatedAt"?: Date;
  /**
   * A Datadog user associated with a DEM operation.
   */
  "updatedBy"?: DemUser;
  /**
   * List of variants associated with a DEM journey.
   */
  "variants"?: Array<DemVariant>;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "DemUser",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    journeyRum: {
      baseName: "journey_rum",
      type: "DemJourneyRum",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    orgId: {
      baseName: "org_id",
      type: "number",
      required: true,
      format: "int64",
    },
    state: {
      baseName: "state",
      type: "DemJourneyState",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    testSuite: {
      baseName: "test_suite",
      type: "DemTestSuiteNested",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "DemUser",
    },
    variants: {
      baseName: "variants",
      type: "Array<DemVariant>",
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
    return DemJourneyResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
