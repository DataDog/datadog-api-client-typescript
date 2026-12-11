import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { ProcessSummariesMeta } from "./ProcessSummariesMeta";
import { ProcessSummariesMetaPage } from "./ProcessSummariesMetaPage";
import { ProcessSummariesResponse } from "./ProcessSummariesResponse";
import { ProcessSummary } from "./ProcessSummary";
import { ProcessSummaryAttributes } from "./ProcessSummaryAttributes";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    ProcessSummaryType: ["process"],
  },
  oneOfMap: {},
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    ProcessSummariesMeta: ProcessSummariesMeta,
    ProcessSummariesMetaPage: ProcessSummariesMetaPage,
    ProcessSummariesResponse: ProcessSummariesResponse,
    ProcessSummary: ProcessSummary,
    ProcessSummaryAttributes: ProcessSummaryAttributes,
  },
};
