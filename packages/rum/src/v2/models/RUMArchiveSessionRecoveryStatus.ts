import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMRecoverySessionStatus } from "./RUMRecoverySessionStatus";

/**
 * Session recovery state. A missing recovery record can be represented as null. Optional request_id and recovered_at are omitted when unavailable.
 */
export class RUMArchiveSessionRecoveryStatus {
  /**
   * Recovery timestamp, when available.
   */
  "recoveredAt"?: Date;
  /**
   * Associated recovery request ID.
   */
  "requestId"?: string;
  /**
   * Session availability or recovery state. `RECOVERED` indicates that the session is ready to query.
   */
  "status": RUMRecoverySessionStatus;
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
    recoveredAt: {
      baseName: "recovered_at",
      type: "Date",
      format: "date-time",
    },
    requestId: {
      baseName: "request_id",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "RUMRecoverySessionStatus",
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
    return RUMArchiveSessionRecoveryStatus.attributeTypeMap;
  }

  public constructor() {}
}
