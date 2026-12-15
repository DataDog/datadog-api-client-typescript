import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The resource type. The value must be `rum_geoip_processing`.
 */
export type RUMGeoIPProcessingType =
  | typeof RUM_GEOIP_PROCESSING
  | UnparsedObject;
export const RUM_GEOIP_PROCESSING = "rum_geoip_processing";
