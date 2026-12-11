import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The configuration for cross-product retention filters.
 */
export class RumCrossProductSampling {
  /**
   * Whether the cross-product retention filter for Session Replay is enabled.
   */
  "sessionReplayEnabled"?: boolean;
  /**
   * The percentage (0-100) of retained sessions with an ingested replay that keep their replay data.
   * Values returned by the API are rounded to two decimal places.
   */
  "sessionReplaySampleRate"?: number;
  /**
   * Whether the cross-product retention filter for APM traces is enabled.
   */
  "traceEnabled"?: boolean;
  /**
   * The sample rate for the APM cross-product retention filter, between 0 and 100. Values returned by the API are rounded to two decimal places.
   */
  "traceSampleRate"?: number;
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
    sessionReplayEnabled: {
      baseName: "session_replay_enabled",
      type: "boolean",
    },
    sessionReplaySampleRate: {
      baseName: "session_replay_sample_rate",
      type: "number",
      format: "double",
    },
    traceEnabled: {
      baseName: "trace_enabled",
      type: "boolean",
    },
    traceSampleRate: {
      baseName: "trace_sample_rate",
      type: "number",
      format: "double",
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
    return RumCrossProductSampling.attributeTypeMap;
  }

  public constructor() {}
}
