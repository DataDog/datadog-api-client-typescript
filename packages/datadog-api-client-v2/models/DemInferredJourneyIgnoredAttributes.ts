/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DemJourneyRum } from "./DemJourneyRum";
import { DemJourneyState } from "./DemJourneyState";
import { DemTestSuiteNested } from "./DemTestSuiteNested";
import { DemVariant } from "./DemVariant";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of an inferred journey that the current user dismissed. A dismissal applies only to the current user, not to the whole team.
 */
export class DemInferredJourneyIgnoredAttributes {
  /**
   * Timestamp when the inferred journey was first observed.
   */
  "createdAt": Date;
  /**
   * An optional description of the inferred journey.
   */
  "description"?: string;
  /**
   * Timestamp when the inferred journey was ignored.
   */
  "ignoredAt": Date;
  /**
   * The saved RUM definition for a journey. `rum_steps` contains the ordered start and stop boundaries of the parent journey. `variants` contains saved named subflows and their ordered intermediate steps. Each variant applies between the parent boundaries and uses the applicable parent, node, and variant filters.
   */
  "journeyRum": DemJourneyRum;
  /**
   * The name of the inferred journey.
   */
  "name": string;
  /**
   * The organization ID that owns this inferred journey.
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
   * List of variants associated with a DEM journey.
   */
  "variants"?: Array<DemVariant>;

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
    description: {
      baseName: "description",
      type: "string",
    },
    ignoredAt: {
      baseName: "ignored_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    variants: {
      baseName: "variants",
      type: "Array<DemVariant>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DemInferredJourneyIgnoredAttributes.attributeTypeMap;
  }

  public constructor() {}
}
