import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";
import { Int64Input } from "../../datadog-api-client-common/util";

import { ExperimentsAnalysisPlanV2DTO } from "../models/ExperimentsAnalysisPlanV2DTO";
import { ExperimentsAnalysisPlanV2MutationResponse } from "../models/ExperimentsAnalysisPlanV2MutationResponse";
import { ExperimentsAnalysisPlanWriteV2Request } from "../models/ExperimentsAnalysisPlanWriteV2Request";
import { ExperimentsAttachExperimentHoldoutV2Request } from "../models/ExperimentsAttachExperimentHoldoutV2Request";
import { ExperimentsBanditPolicyHistoryV2DTOArray } from "../models/ExperimentsBanditPolicyHistoryV2DTOArray";
import { ExperimentsBanditRefreshV2DTO } from "../models/ExperimentsBanditRefreshV2DTO";
import { ExperimentsBanditResultsV2DTO } from "../models/ExperimentsBanditResultsV2DTO";
import { ExperimentsBanditTrafficSummaryV2DTO } from "../models/ExperimentsBanditTrafficSummaryV2DTO";
import { ExperimentsBanditV2DTO } from "../models/ExperimentsBanditV2DTO";
import { ExperimentsBanditV2ListDTOArray } from "../models/ExperimentsBanditV2ListDTOArray";
import { ExperimentsCancelExperimentV2Request } from "../models/ExperimentsCancelExperimentV2Request";
import { ExperimentsConcludeExperimentV2Request } from "../models/ExperimentsConcludeExperimentV2Request";
import { ExperimentsCoveredExperimentV2DTOArray } from "../models/ExperimentsCoveredExperimentV2DTOArray";
import { ExperimentsCreateBanditV2Request } from "../models/ExperimentsCreateBanditV2Request";
import { ExperimentsCreateExperimentMetricGroupV2Request } from "../models/ExperimentsCreateExperimentMetricGroupV2Request";
import { ExperimentsCreateExperimentProtocolRequest } from "../models/ExperimentsCreateExperimentProtocolRequest";
import { ExperimentsCreateExperimentV2Request } from "../models/ExperimentsCreateExperimentV2Request";
import { ExperimentsCreateExposureSQLModelV2Request } from "../models/ExperimentsCreateExposureSQLModelV2Request";
import { ExperimentsCreateHoldoutV2Request } from "../models/ExperimentsCreateHoldoutV2Request";
import { ExperimentsCreateMetricCollectionV2Request } from "../models/ExperimentsCreateMetricCollectionV2Request";
import { ExperimentsCreateMetricSQLModelV2Request } from "../models/ExperimentsCreateMetricSQLModelV2Request";
import { ExperimentsCreateMetricV2Request } from "../models/ExperimentsCreateMetricV2Request";
import { ExperimentsCreateSubjectTypeV2Request } from "../models/ExperimentsCreateSubjectTypeV2Request";
import { ExperimentsExperimentDiagnosticsV2DTO } from "../models/ExperimentsExperimentDiagnosticsV2DTO";
import { ExperimentsExperimentHoldoutV2DTOArray } from "../models/ExperimentsExperimentHoldoutV2DTOArray";
import { ExperimentsExperimentMetricGroupMutationV2 } from "../models/ExperimentsExperimentMetricGroupMutationV2";
import { ExperimentsExperimentMetricGroupV2DTOArray } from "../models/ExperimentsExperimentMetricGroupV2DTOArray";
import { ExperimentsExperimentV2DTO } from "../models/ExperimentsExperimentV2DTO";
import { ExperimentsExperimentV2ListDTOArray } from "../models/ExperimentsExperimentV2ListDTOArray";
import { ExperimentsExposureSQLModelV2DTO } from "../models/ExperimentsExposureSQLModelV2DTO";
import { ExperimentsExposureSQLModelV2DTOArray } from "../models/ExperimentsExposureSQLModelV2DTOArray";
import { ExperimentsHoldoutAnalysisPlanV2MutationResponse } from "../models/ExperimentsHoldoutAnalysisPlanV2MutationResponse";
import { ExperimentsHoldoutAnalysisPlanV2Request } from "../models/ExperimentsHoldoutAnalysisPlanV2Request";
import { ExperimentsHoldoutAnalysisPlanV2Response } from "../models/ExperimentsHoldoutAnalysisPlanV2Response";
import { ExperimentsHoldoutFilterStatus } from "../models/ExperimentsHoldoutFilterStatus";
import { ExperimentsHoldoutFilterType } from "../models/ExperimentsHoldoutFilterType";
import { ExperimentsHoldoutInclude } from "../models/ExperimentsHoldoutInclude";
import { ExperimentsHoldoutResultsPhase } from "../models/ExperimentsHoldoutResultsPhase";
import { ExperimentsHoldoutResultsRefreshV2DTO } from "../models/ExperimentsHoldoutResultsRefreshV2DTO";
import { ExperimentsHoldoutV2DTO } from "../models/ExperimentsHoldoutV2DTO";
import { ExperimentsHoldoutV2DTOArray } from "../models/ExperimentsHoldoutV2DTOArray";
import { ExperimentsHoldoutV2MutationResponse } from "../models/ExperimentsHoldoutV2MutationResponse";
import { ExperimentsHoldoutVariantResultsV2DTOArray } from "../models/ExperimentsHoldoutVariantResultsV2DTOArray";
import { ExperimentsMetricCollectionV2DTO } from "../models/ExperimentsMetricCollectionV2DTO";
import { ExperimentsMetricCollectionV2DTOArray } from "../models/ExperimentsMetricCollectionV2DTOArray";
import { ExperimentsMetricSQLModelPropertyValueV2DTOArray } from "../models/ExperimentsMetricSQLModelPropertyValueV2DTOArray";
import { ExperimentsMetricSQLModelV2DTO } from "../models/ExperimentsMetricSQLModelV2DTO";
import { ExperimentsMetricSQLModelV2DTOArray } from "../models/ExperimentsMetricSQLModelV2DTOArray";
import { ExperimentsMetricV2DTO } from "../models/ExperimentsMetricV2DTO";
import { ExperimentsMetricV2DTOArray } from "../models/ExperimentsMetricV2DTOArray";
import { ExperimentsPatchBanditV2Request } from "../models/ExperimentsPatchBanditV2Request";
import { ExperimentsPatchExperimentMetricGroupV2Request } from "../models/ExperimentsPatchExperimentMetricGroupV2Request";
import { ExperimentsPatchExperimentProtocolRequest } from "../models/ExperimentsPatchExperimentProtocolRequest";
import { ExperimentsPatchExperimentV2Request } from "../models/ExperimentsPatchExperimentV2Request";
import { ExperimentsPatchExperimentV2Response } from "../models/ExperimentsPatchExperimentV2Response";
import { ExperimentsPatchMetricCollectionV2Request } from "../models/ExperimentsPatchMetricCollectionV2Request";
import { ExperimentsPatchSubjectTypeV2Request } from "../models/ExperimentsPatchSubjectTypeV2Request";
import { ExperimentsPublicProtocolListResponseArray } from "../models/ExperimentsPublicProtocolListResponseArray";
import { ExperimentsPublicProtocolResponse } from "../models/ExperimentsPublicProtocolResponse";
import { ExperimentsPublicProtocolResponseDataAttributesStatus } from "../models/ExperimentsPublicProtocolResponseDataAttributesStatus";
import { ExperimentsRefreshExperimentResultsV2DTO } from "../models/ExperimentsRefreshExperimentResultsV2DTO";
import { ExperimentsRefreshExperimentResultsV2DTOArray } from "../models/ExperimentsRefreshExperimentResultsV2DTOArray";
import { ExperimentsReplaceExperimentProtocolRequest } from "../models/ExperimentsReplaceExperimentProtocolRequest";
import { ExperimentsStartExperimentV2Request } from "../models/ExperimentsStartExperimentV2Request";
import { ExperimentsStopBanditV2Request } from "../models/ExperimentsStopBanditV2Request";
import { ExperimentsSubjectTypeV2DTO } from "../models/ExperimentsSubjectTypeV2DTO";
import { ExperimentsSubjectTypeV2DTOArray } from "../models/ExperimentsSubjectTypeV2DTOArray";
import { ExperimentsTrafficSummaryV2DTO } from "../models/ExperimentsTrafficSummaryV2DTO";
import { ExperimentsUpdateExperimentHoldoutOrderV2Request } from "../models/ExperimentsUpdateExperimentHoldoutOrderV2Request";
import { ExperimentsUpdateExposureSQLModelV2Response } from "../models/ExperimentsUpdateExposureSQLModelV2Response";
import { ExperimentsUpdateHoldoutV2Request } from "../models/ExperimentsUpdateHoldoutV2Request";
import { ExperimentsUpdateMetricSQLModelV2Response } from "../models/ExperimentsUpdateMetricSQLModelV2Response";
import { ExperimentsUpdateMetricV2Request } from "../models/ExperimentsUpdateMetricV2Request";
import { ExperimentsVariantResultsV2DTOArray } from "../models/ExperimentsVariantResultsV2DTOArray";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class ExperimentsApiRequestFactory extends BaseAPIRequestFactory {
  public async archiveExperimentProtocol(
    protocolId: string,
    expectedUpdatedAt?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "archiveExperimentProtocol");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/protocols/{protocol_id}/archive".replace(
        "{protocol_id}",
        encodeURIComponent(String(protocolId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.archiveExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (expectedUpdatedAt !== undefined) {
      requestContext.setQueryParam(
        "expected_updated_at",
        ObjectSerializer.serialize(expectedUpdatedAt, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async archiveExposureSQLModel(
    exposureSqlModelId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exposureSqlModelId' is not null or undefined
    if (exposureSqlModelId === null || exposureSqlModelId === undefined) {
      throw new RequiredError("exposureSqlModelId", "archiveExposureSQLModel");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/exposure-sql-models/{exposure_sql_model_id}/archive".replace(
        "{exposure_sql_model_id}",
        encodeURIComponent(String(exposureSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.archiveExposureSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async attachExperimentHoldout(
    experimentId: string,
    body: ExperimentsAttachExperimentHoldoutV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "attachExperimentHoldout");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "attachExperimentHoldout");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/holdouts".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.attachExperimentHoldout")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsAttachExperimentHoldoutV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async cancelExperiment(
    experimentId: string,
    body: ExperimentsCancelExperimentV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "cancelExperiment");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "cancelExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/cancel".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.cancelExperiment")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCancelExperimentV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async cancelHoldoutRun(
    holdoutId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "cancelHoldoutRun");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/runs/cancel".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.cancelHoldoutRun")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async concludeExperiment(
    experimentId: string,
    body: ExperimentsConcludeExperimentV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "concludeExperiment");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "concludeExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/conclude".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.concludeExperiment")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsConcludeExperimentV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createBandit(
    body: ExperimentsCreateBanditV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createBandit'");
    if (!_config.unstableOperations["v2.createBandit"]) {
      throw new Error("Unstable operation 'createBandit' is disabled");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createBandit");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsCreateBanditV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createExperiment(
    body: ExperimentsCreateExperimentV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createExperiment")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateExperimentV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createExperimentMetricGroup(
    experimentId: string,
    body: ExperimentsCreateExperimentMetricGroupV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "createExperimentMetricGroup");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createExperimentMetricGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/metric-groups".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createExperimentMetricGroup")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateExperimentMetricGroupV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createExperimentMetricGroupFromCollection(
    experimentId: string,
    metricCollectionId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError(
        "experimentId",
        "createExperimentMetricGroupFromCollection"
      );
    }

    // verify required parameter 'metricCollectionId' is not null or undefined
    if (metricCollectionId === null || metricCollectionId === undefined) {
      throw new RequiredError(
        "metricCollectionId",
        "createExperimentMetricGroupFromCollection"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/metric-groups/from-collection/{metric_collection_id}"
        .replace("{experiment_id}", encodeURIComponent(String(experimentId)))
        .replace(
          "{metric_collection_id}",
          encodeURIComponent(String(metricCollectionId))
        );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createExperimentMetricGroupFromCollection")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createExperimentProtocol(
    body: ExperimentsCreateExperimentProtocolRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createExperimentProtocol");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateExperimentProtocolRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createExposureSQLModel(
    body: ExperimentsCreateExposureSQLModelV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createExposureSQLModel");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/exposure-sql-models";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createExposureSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateExposureSQLModelV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createHoldout(
    body: ExperimentsCreateHoldoutV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createHoldout");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/holdouts";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createHoldout")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsCreateHoldoutV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createMetric(
    body: ExperimentsCreateMetricV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createMetric");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metrics";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createMetric")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsCreateMetricV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createMetricCollection(
    body: ExperimentsCreateMetricCollectionV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createMetricCollection");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metric-collections";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createMetricCollection")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateMetricCollectionV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createMetricSQLModel(
    body: ExperimentsCreateMetricSQLModelV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createMetricSQLModel");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metric-sql-models";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createMetricSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateMetricSQLModelV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createSubjectType(
    body: ExperimentsCreateSubjectTypeV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSubjectType");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/subject-types";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.createSubjectType")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateSubjectTypeV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteBandit(
    banditId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteBandit'");
    if (!_config.unstableOperations["v2.deleteBandit"]) {
      throw new Error("Unstable operation 'deleteBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "deleteBandit");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits/{bandit_id}".replace(
      "{bandit_id}",
      encodeURIComponent(String(banditId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteBandit")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteExperiment(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "deleteExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteExperiment")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteExperimentMetricGroup(
    experimentId: string,
    metricGroupId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "deleteExperimentMetricGroup");
    }

    // verify required parameter 'metricGroupId' is not null or undefined
    if (metricGroupId === null || metricGroupId === undefined) {
      throw new RequiredError("metricGroupId", "deleteExperimentMetricGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/metric-groups/{metric_group_id}"
        .replace("{experiment_id}", encodeURIComponent(String(experimentId)))
        .replace(
          "{metric_group_id}",
          encodeURIComponent(String(metricGroupId))
        );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteExperimentMetricGroup")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteExperimentProtocol(
    protocolId: string,
    expectedUpdatedAt?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "deleteExperimentProtocol");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols/{protocol_id}".replace(
      "{protocol_id}",
      encodeURIComponent(String(protocolId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (expectedUpdatedAt !== undefined) {
      requestContext.setQueryParam(
        "expected_updated_at",
        ObjectSerializer.serialize(expectedUpdatedAt, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteHoldout(
    holdoutId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "deleteHoldout");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/holdouts/{holdout_id}".replace(
      "{holdout_id}",
      encodeURIComponent(String(holdoutId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteHoldout")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteMetric(
    metricId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricId' is not null or undefined
    if (metricId === null || metricId === undefined) {
      throw new RequiredError("metricId", "deleteMetric");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metrics/{metric_id}".replace(
      "{metric_id}",
      encodeURIComponent(String(metricId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteMetric")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteMetricCollection(
    metricCollectionId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricCollectionId' is not null or undefined
    if (metricCollectionId === null || metricCollectionId === undefined) {
      throw new RequiredError("metricCollectionId", "deleteMetricCollection");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-collections/{metric_collection_id}".replace(
        "{metric_collection_id}",
        encodeURIComponent(String(metricCollectionId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteMetricCollection")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteSubjectType(
    subjectTypeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'subjectTypeId' is not null or undefined
    if (subjectTypeId === null || subjectTypeId === undefined) {
      throw new RequiredError("subjectTypeId", "deleteSubjectType");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/subject-types/{subject_type_id}".replace(
        "{subject_type_id}",
        encodeURIComponent(String(subjectTypeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.deleteSubjectType")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async detachExperimentHoldout(
    experimentId: string,
    holdoutId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "detachExperimentHoldout");
    }

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "detachExperimentHoldout");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/holdouts/{holdout_id}"
        .replace("{experiment_id}", encodeURIComponent(String(experimentId)))
        .replace("{holdout_id}", encodeURIComponent(String(holdoutId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.detachExperimentHoldout")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getBandit(
    banditId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getBandit'");
    if (!_config.unstableOperations["v2.getBandit"]) {
      throw new Error("Unstable operation 'getBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "getBandit");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits/{bandit_id}".replace(
      "{bandit_id}",
      encodeURIComponent(String(banditId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getBandit")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getBanditResults(
    banditId: string,
    filterFrom?: Date,
    filterTo?: Date,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getBanditResults'");
    if (!_config.unstableOperations["v2.getBanditResults"]) {
      throw new Error("Unstable operation 'getBanditResults' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "getBanditResults");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/results".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getBanditResults")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "Date", "date-time"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "Date", "date-time"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getBanditTrafficSummary(
    banditId: string,
    filterFrom?: Date,
    filterTo?: Date,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getBanditTrafficSummary'");
    if (!_config.unstableOperations["v2.getBanditTrafficSummary"]) {
      throw new Error(
        "Unstable operation 'getBanditTrafficSummary' is disabled"
      );
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "getBanditTrafficSummary");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/traffic-summary".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getBanditTrafficSummary")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "Date", "date-time"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "Date", "date-time"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperiment(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "getExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperiment")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperimentAnalysisPlan(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "getExperimentAnalysisPlan");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/analysis-plan".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperimentAnalysisPlan")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperimentDiagnostics(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "getExperimentDiagnostics");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/diagnostics".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperimentDiagnostics")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperimentProtocol(
    protocolId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "getExperimentProtocol");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols/{protocol_id}".replace(
      "{protocol_id}",
      encodeURIComponent(String(protocolId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperimentResults(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "getExperimentResults");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/results".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperimentResults")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExperimentTrafficSummary(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "getExperimentTrafficSummary");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/traffic-summary".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExperimentTrafficSummary")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getExposureSQLModel(
    exposureSqlModelId: string,
    include?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exposureSqlModelId' is not null or undefined
    if (exposureSqlModelId === null || exposureSqlModelId === undefined) {
      throw new RequiredError("exposureSqlModelId", "getExposureSQLModel");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/exposure-sql-models/{exposure_sql_model_id}".replace(
        "{exposure_sql_model_id}",
        encodeURIComponent(String(exposureSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getExposureSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getHoldout(
    holdoutId: string,
    include?: ExperimentsHoldoutInclude,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "getHoldout");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/holdouts/{holdout_id}".replace(
      "{holdout_id}",
      encodeURIComponent(String(holdoutId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getHoldout")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "ExperimentsHoldoutInclude", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getHoldoutAnalysisPlan(
    holdoutId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "getHoldoutAnalysisPlan");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/analysis-plan".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getHoldoutAnalysisPlan")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getHoldoutResults(
    holdoutId: string,
    phase: ExperimentsHoldoutResultsPhase,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "getHoldoutResults");
    }

    // verify required parameter 'phase' is not null or undefined
    if (phase === null || phase === undefined) {
      throw new RequiredError("phase", "getHoldoutResults");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/results".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getHoldoutResults")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (phase !== undefined) {
      requestContext.setQueryParam(
        "phase",
        ObjectSerializer.serialize(phase, "ExperimentsHoldoutResultsPhase", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getMetric(
    metricId: string,
    include?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricId' is not null or undefined
    if (metricId === null || metricId === undefined) {
      throw new RequiredError("metricId", "getMetric");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metrics/{metric_id}".replace(
      "{metric_id}",
      encodeURIComponent(String(metricId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getMetric")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getMetricCollection(
    metricCollectionId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricCollectionId' is not null or undefined
    if (metricCollectionId === null || metricCollectionId === undefined) {
      throw new RequiredError("metricCollectionId", "getMetricCollection");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-collections/{metric_collection_id}".replace(
        "{metric_collection_id}",
        encodeURIComponent(String(metricCollectionId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getMetricCollection")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getMetricSQLModel(
    metricSqlModelId: string,
    include?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricSqlModelId' is not null or undefined
    if (metricSqlModelId === null || metricSqlModelId === undefined) {
      throw new RequiredError("metricSqlModelId", "getMetricSQLModel");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-sql-models/{metric_sql_model_id}".replace(
        "{metric_sql_model_id}",
        encodeURIComponent(String(metricSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getMetricSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSubjectType(
    subjectTypeId: string,
    include?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'subjectTypeId' is not null or undefined
    if (subjectTypeId === null || subjectTypeId === undefined) {
      throw new RequiredError("subjectTypeId", "getSubjectType");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/subject-types/{subject_type_id}".replace(
        "{subject_type_id}",
        encodeURIComponent(String(subjectTypeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.getSubjectType")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listBanditPolicies(
    banditId: string,
    filterFrom?: Date,
    filterTo?: Date,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listBanditPolicies'");
    if (!_config.unstableOperations["v2.listBanditPolicies"]) {
      throw new Error("Unstable operation 'listBanditPolicies' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "listBanditPolicies");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/policies".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listBanditPolicies")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "Date", "date-time"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "Date", "date-time"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listBandits(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterQuery?: string,
    sort?: string,
    filterStatus?: Array<string>,
    filterSubjectTypeId?: Array<string>,
    filterTags?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listBandits'");
    if (!_config.unstableOperations["v2.listBandits"]) {
      throw new Error("Unstable operation 'listBandits' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listBandits")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(filterStatus, "Array<string>", ""),
        "multi"
      );
    }
    if (filterSubjectTypeId !== undefined) {
      requestContext.setQueryParam(
        "filter[subject_type_id]",
        ObjectSerializer.serialize(
          filterSubjectTypeId,
          "Array<string>",
          "uuid"
        ),
        "multi"
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "Array<string>", ""),
        "multi"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listExperimentHoldouts(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "listExperimentHoldouts");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/holdouts".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listExperimentHoldouts")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listExperimentMetricGroups(
    experimentId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "listExperimentMetricGroups");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/metric-groups".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listExperimentMetricGroups")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listExperimentProtocols(
    filterStatus?: Array<ExperimentsPublicProtocolResponseDataAttributesStatus>,
    filterPrimaryMetricId?: string,
    filterQuery?: string,
    filterSubjectTypeId?: string,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listExperimentProtocols")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(
          filterStatus,
          "Array<ExperimentsPublicProtocolResponseDataAttributesStatus>",
          ""
        ),
        "multi"
      );
    }
    if (filterPrimaryMetricId !== undefined) {
      requestContext.setQueryParam(
        "filter[primary_metric_id]",
        ObjectSerializer.serialize(filterPrimaryMetricId, "string", "uuid"),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterSubjectTypeId !== undefined) {
      requestContext.setQueryParam(
        "filter[subject_type_id]",
        ObjectSerializer.serialize(filterSubjectTypeId, "string", "uuid"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listExperiments(
    concludedSince?: Date,
    createdSince?: Date,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    protocolId?: Array<string>,
    resultsUpdatedBefore?: Date,
    resultsUpdatedSince?: Date,
    search?: string,
    sort?: string,
    status?: Array<string>,
    tags?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listExperiments")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (concludedSince !== undefined) {
      requestContext.setQueryParam(
        "concluded_since",
        ObjectSerializer.serialize(concludedSince, "Date", "date-time"),
        ""
      );
    }
    if (createdSince !== undefined) {
      requestContext.setQueryParam(
        "created_since",
        ObjectSerializer.serialize(createdSince, "Date", "date-time"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (protocolId !== undefined) {
      requestContext.setQueryParam(
        "protocol_id",
        ObjectSerializer.serialize(protocolId, "Array<string>", "uuid"),
        "multi"
      );
    }
    if (resultsUpdatedBefore !== undefined) {
      requestContext.setQueryParam(
        "results_updated_before",
        ObjectSerializer.serialize(resultsUpdatedBefore, "Date", "date-time"),
        ""
      );
    }
    if (resultsUpdatedSince !== undefined) {
      requestContext.setQueryParam(
        "results_updated_since",
        ObjectSerializer.serialize(resultsUpdatedSince, "Date", "date-time"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }
    if (status !== undefined) {
      requestContext.setQueryParam(
        "status",
        ObjectSerializer.serialize(status, "Array<string>", ""),
        "multi"
      );
    }
    if (tags !== undefined) {
      requestContext.setQueryParam(
        "tags",
        ObjectSerializer.serialize(tags, "Array<string>", ""),
        "multi"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listExposureSQLModels(
    include?: Array<string>,
    includeArchived?: boolean,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    search?: string,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/exposure-sql-models";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listExposureSQLModels")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }
    if (includeArchived !== undefined) {
      requestContext.setQueryParam(
        "include_archived",
        ObjectSerializer.serialize(includeArchived, "boolean", ""),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listHoldoutExperiments(
    holdoutId: string,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "listHoldoutExperiments");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/experiments".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listHoldoutExperiments")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listHoldouts(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    search?: string,
    status?: Array<ExperimentsHoldoutFilterStatus>,
    usesDatadogFeatureFlags?: boolean,
    type?: Array<ExperimentsHoldoutFilterType>,
    subjectTypeId?: Array<string>,
    eligibleForExperimentId?: string,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/holdouts";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listHoldouts")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (status !== undefined) {
      requestContext.setQueryParam(
        "status",
        ObjectSerializer.serialize(
          status,
          "Array<ExperimentsHoldoutFilterStatus>",
          ""
        ),
        "multi"
      );
    }
    if (usesDatadogFeatureFlags !== undefined) {
      requestContext.setQueryParam(
        "uses_datadog_feature_flags",
        ObjectSerializer.serialize(usesDatadogFeatureFlags, "boolean", ""),
        ""
      );
    }
    if (type !== undefined) {
      requestContext.setQueryParam(
        "type",
        ObjectSerializer.serialize(
          type,
          "Array<ExperimentsHoldoutFilterType>",
          ""
        ),
        "multi"
      );
    }
    if (subjectTypeId !== undefined) {
      requestContext.setQueryParam(
        "subject_type_id",
        ObjectSerializer.serialize(subjectTypeId, "Array<string>", "uuid"),
        "multi"
      );
    }
    if (eligibleForExperimentId !== undefined) {
      requestContext.setQueryParam(
        "eligible_for_experiment_id",
        ObjectSerializer.serialize(eligibleForExperimentId, "string", "uuid"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listMetricCollections(
    include?: Array<string>,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    search?: string,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/metric-collections";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listMetricCollections")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listMetrics(
    include?: Array<string>,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    search?: string,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/metrics";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listMetrics")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listMetricSQLModelPropertyValues(
    metricSqlModelId: string,
    propertyId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricSqlModelId' is not null or undefined
    if (metricSqlModelId === null || metricSqlModelId === undefined) {
      throw new RequiredError(
        "metricSqlModelId",
        "listMetricSQLModelPropertyValues"
      );
    }

    // verify required parameter 'propertyId' is not null or undefined
    if (propertyId === null || propertyId === undefined) {
      throw new RequiredError("propertyId", "listMetricSQLModelPropertyValues");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-sql-models/{metric_sql_model_id}/properties/{property_id}/values"
        .replace(
          "{metric_sql_model_id}",
          encodeURIComponent(String(metricSqlModelId))
        )
        .replace("{property_id}", encodeURIComponent(String(propertyId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listMetricSQLModelPropertyValues")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listMetricSQLModels(
    include?: Array<string>,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/metric-sql-models";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listMetricSQLModels")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSubjectTypes(
    include?: string,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    search?: string,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/subject-types";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.listSubjectTypes")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "string", ""),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async patchBandit(
    banditId: string,
    body: ExperimentsPatchBanditV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'patchBandit'");
    if (!_config.unstableOperations["v2.patchBandit"]) {
      throw new Error("Unstable operation 'patchBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "patchBandit");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "patchBandit");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits/{bandit_id}".replace(
      "{bandit_id}",
      encodeURIComponent(String(banditId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.patchBandit")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsPatchBanditV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async patchExperiment(
    experimentId: string,
    body: ExperimentsPatchExperimentV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "patchExperiment");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "patchExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.patchExperiment")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsPatchExperimentV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async patchExperimentProtocol(
    protocolId: string,
    body: ExperimentsPatchExperimentProtocolRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "patchExperimentProtocol");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "patchExperimentProtocol");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols/{protocol_id}".replace(
      "{protocol_id}",
      encodeURIComponent(String(protocolId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.patchExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsPatchExperimentProtocolRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async patchSubjectType(
    subjectTypeId: string,
    body: ExperimentsPatchSubjectTypeV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'subjectTypeId' is not null or undefined
    if (subjectTypeId === null || subjectTypeId === undefined) {
      throw new RequiredError("subjectTypeId", "patchSubjectType");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "patchSubjectType");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/subject-types/{subject_type_id}".replace(
        "{subject_type_id}",
        encodeURIComponent(String(subjectTypeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.patchSubjectType")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsPatchSubjectTypeV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async pauseBandit(
    banditId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'pauseBandit'");
    if (!_config.unstableOperations["v2.pauseBandit"]) {
      throw new Error("Unstable operation 'pauseBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "pauseBandit");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/pause".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.pauseBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async publishExperimentProtocol(
    protocolId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "publishExperimentProtocol");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/protocols/{protocol_id}/publish".replace(
        "{protocol_id}",
        encodeURIComponent(String(protocolId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.publishExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async refreshBandit(
    banditId: string,
    fullRefresh?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'refreshBandit'");
    if (!_config.unstableOperations["v2.refreshBandit"]) {
      throw new Error("Unstable operation 'refreshBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "refreshBandit");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/refresh".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.refreshBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (fullRefresh !== undefined) {
      requestContext.setQueryParam(
        "full_refresh",
        ObjectSerializer.serialize(fullRefresh, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async refreshExperimentResults(
    experimentId: string,
    fullRefresh?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "refreshExperimentResults");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/results/refresh".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.refreshExperimentResults")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (fullRefresh !== undefined) {
      requestContext.setQueryParam(
        "full_refresh",
        ObjectSerializer.serialize(fullRefresh, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async refreshExperimentResultsForOrg(
    fullRefresh?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/experiments/results/refresh";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.refreshExperimentResultsForOrg")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (fullRefresh !== undefined) {
      requestContext.setQueryParam(
        "full_refresh",
        ObjectSerializer.serialize(fullRefresh, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async refreshHoldoutResults(
    holdoutId: string,
    fullRefresh?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "refreshHoldoutResults");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/results/refresh".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.refreshHoldoutResults")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (fullRefresh !== undefined) {
      requestContext.setQueryParam(
        "full_refresh",
        ObjectSerializer.serialize(fullRefresh, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async replaceExperimentProtocol(
    protocolId: string,
    body: ExperimentsReplaceExperimentProtocolRequest,
    expectedUpdatedAt?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'protocolId' is not null or undefined
    if (protocolId === null || protocolId === undefined) {
      throw new RequiredError("protocolId", "replaceExperimentProtocol");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "replaceExperimentProtocol");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/protocols/{protocol_id}".replace(
      "{protocol_id}",
      encodeURIComponent(String(protocolId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.replaceExperimentProtocol")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (expectedUpdatedAt !== undefined) {
      requestContext.setQueryParam(
        "expected_updated_at",
        ObjectSerializer.serialize(expectedUpdatedAt, "string", ""),
        ""
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsReplaceExperimentProtocolRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async resumeBandit(
    banditId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'resumeBandit'");
    if (!_config.unstableOperations["v2.resumeBandit"]) {
      throw new Error("Unstable operation 'resumeBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "resumeBandit");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/resume".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.resumeBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async setDefaultSubjectType(
    subjectTypeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'subjectTypeId' is not null or undefined
    if (subjectTypeId === null || subjectTypeId === undefined) {
      throw new RequiredError("subjectTypeId", "setDefaultSubjectType");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/subject-types/{subject_type_id}/default".replace(
        "{subject_type_id}",
        encodeURIComponent(String(subjectTypeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.setDefaultSubjectType")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async startBandit(
    banditId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'startBandit'");
    if (!_config.unstableOperations["v2.startBandit"]) {
      throw new Error("Unstable operation 'startBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "startBandit");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/bandits/{bandit_id}/start".replace(
        "{bandit_id}",
        encodeURIComponent(String(banditId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.startBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async startExperiment(
    experimentId: string,
    body?: ExperimentsStartExperimentV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "startExperiment");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/start".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.startExperiment")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsStartExperimentV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async stopBandit(
    banditId: string,
    body: ExperimentsStopBanditV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'stopBandit'");
    if (!_config.unstableOperations["v2.stopBandit"]) {
      throw new Error("Unstable operation 'stopBandit' is disabled");
    }

    // verify required parameter 'banditId' is not null or undefined
    if (banditId === null || banditId === undefined) {
      throw new RequiredError("banditId", "stopBandit");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "stopBandit");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/bandits/{bandit_id}/stop".replace(
      "{bandit_id}",
      encodeURIComponent(String(banditId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.stopBandit")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsStopBanditV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async unarchiveExposureSQLModel(
    exposureSqlModelId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exposureSqlModelId' is not null or undefined
    if (exposureSqlModelId === null || exposureSqlModelId === undefined) {
      throw new RequiredError(
        "exposureSqlModelId",
        "unarchiveExposureSQLModel"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/exposure-sql-models/{exposure_sql_model_id}/unarchive".replace(
        "{exposure_sql_model_id}",
        encodeURIComponent(String(exposureSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.unarchiveExposureSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateExperimentAnalysisPlanAttributes(
    experimentId: string,
    body: ExperimentsAnalysisPlanWriteV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError(
        "experimentId",
        "updateExperimentAnalysisPlanAttributes"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateExperimentAnalysisPlanAttributes");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/analysis-plan".replace(
        "{experiment_id}",
        encodeURIComponent(String(experimentId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateExperimentAnalysisPlanAttributes")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsAnalysisPlanWriteV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateExperimentHoldoutOrder(
    experimentId: string,
    body: ExperimentsUpdateExperimentHoldoutOrderV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "updateExperimentHoldoutOrder");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateExperimentHoldoutOrder");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/{experiment_id}/holdouts".replace(
      "{experiment_id}",
      encodeURIComponent(String(experimentId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateExperimentHoldoutOrder")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsUpdateExperimentHoldoutOrderV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateExperimentMetricGroup(
    experimentId: string,
    metricGroupId: string,
    body: ExperimentsPatchExperimentMetricGroupV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'experimentId' is not null or undefined
    if (experimentId === null || experimentId === undefined) {
      throw new RequiredError("experimentId", "updateExperimentMetricGroup");
    }

    // verify required parameter 'metricGroupId' is not null or undefined
    if (metricGroupId === null || metricGroupId === undefined) {
      throw new RequiredError("metricGroupId", "updateExperimentMetricGroup");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateExperimentMetricGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/{experiment_id}/metric-groups/{metric_group_id}"
        .replace("{experiment_id}", encodeURIComponent(String(experimentId)))
        .replace(
          "{metric_group_id}",
          encodeURIComponent(String(metricGroupId))
        );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateExperimentMetricGroup")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsPatchExperimentMetricGroupV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateExposureSQLModel(
    exposureSqlModelId: string,
    body: ExperimentsCreateExposureSQLModelV2Request,
    include?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'exposureSqlModelId' is not null or undefined
    if (exposureSqlModelId === null || exposureSqlModelId === undefined) {
      throw new RequiredError("exposureSqlModelId", "updateExposureSQLModel");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateExposureSQLModel");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/exposure-sql-models/{exposure_sql_model_id}".replace(
        "{exposure_sql_model_id}",
        encodeURIComponent(String(exposureSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateExposureSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "Array<string>", ""),
        "multi"
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateExposureSQLModelV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateHoldout(
    holdoutId: string,
    body: ExperimentsUpdateHoldoutV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "updateHoldout");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateHoldout");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/holdouts/{holdout_id}".replace(
      "{holdout_id}",
      encodeURIComponent(String(holdoutId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateHoldout")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsUpdateHoldoutV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateHoldoutAnalysisPlan(
    holdoutId: string,
    body: ExperimentsHoldoutAnalysisPlanV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'holdoutId' is not null or undefined
    if (holdoutId === null || holdoutId === undefined) {
      throw new RequiredError("holdoutId", "updateHoldoutAnalysisPlan");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateHoldoutAnalysisPlan");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/holdouts/{holdout_id}/analysis-plan".replace(
        "{holdout_id}",
        encodeURIComponent(String(holdoutId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateHoldoutAnalysisPlan")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsHoldoutAnalysisPlanV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateMetric(
    metricId: string,
    body: ExperimentsUpdateMetricV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricId' is not null or undefined
    if (metricId === null || metricId === undefined) {
      throw new RequiredError("metricId", "updateMetric");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateMetric");
    }

    // Path Params
    const localVarPath = "/api/v2/experiments/metrics/{metric_id}".replace(
      "{metric_id}",
      encodeURIComponent(String(metricId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateMetric")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "ExperimentsUpdateMetricV2Request", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateMetricCollection(
    metricCollectionId: string,
    body: ExperimentsPatchMetricCollectionV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricCollectionId' is not null or undefined
    if (metricCollectionId === null || metricCollectionId === undefined) {
      throw new RequiredError("metricCollectionId", "updateMetricCollection");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateMetricCollection");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-collections/{metric_collection_id}".replace(
        "{metric_collection_id}",
        encodeURIComponent(String(metricCollectionId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateMetricCollection")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsPatchMetricCollectionV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateMetricSQLModel(
    metricSqlModelId: string,
    body: ExperimentsCreateMetricSQLModelV2Request,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricSqlModelId' is not null or undefined
    if (metricSqlModelId === null || metricSqlModelId === undefined) {
      throw new RequiredError("metricSqlModelId", "updateMetricSQLModel");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateMetricSQLModel");
    }

    // Path Params
    const localVarPath =
      "/api/v2/experiments/metric-sql-models/{metric_sql_model_id}".replace(
        "{metric_sql_model_id}",
        encodeURIComponent(String(metricSqlModelId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ExperimentsApi.updateMetricSQLModel")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "ExperimentsCreateMetricSQLModelV2Request",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class ExperimentsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to archiveExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async archiveExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to archiveExposureSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async archiveExposureSQLModel(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to attachExperimentHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async attachExperimentHoldout(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to cancelExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelExperiment(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to cancelHoldoutRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelHoldoutRun(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to concludeExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async concludeExperiment(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createBandit(
    response: ResponseContext
  ): Promise<ExperimentsBanditV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createExperiment(
    response: ResponseContext
  ): Promise<ExperimentsExperimentV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsExperimentV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsExperimentV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsExperimentV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 422 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsExperimentV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsExperimentV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createExperimentMetricGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createExperimentMetricGroup(
    response: ResponseContext
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createExperimentMetricGroupFromCollection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createExperimentMetricGroupFromCollection(
    response: ResponseContext
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createExposureSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createExposureSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsExposureSQLModelV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsExposureSQLModelV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExposureSQLModelV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createHoldout(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsHoldoutV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createMetric(
    response: ResponseContext
  ): Promise<ExperimentsMetricV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createMetricCollection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createMetricCollection(
    response: ResponseContext
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createMetricSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createMetricSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsMetricSQLModelV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsMetricSQLModelV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricSQLModelV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricSQLModelV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricSQLModelV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricSQLModelV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricSQLModelV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createSubjectType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSubjectType(
    response: ResponseContext
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteBandit(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteExperiment(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteExperimentMetricGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteExperimentMetricGroup(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteExperimentProtocol(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteHoldout(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteMetric(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteMetricCollection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteMetricCollection(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteSubjectType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSubjectType(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to detachExperimentHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async detachExperimentHoldout(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getBandit(
    response: ResponseContext
  ): Promise<ExperimentsBanditV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getBanditResults
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getBanditResults(
    response: ResponseContext
  ): Promise<ExperimentsBanditResultsV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditResultsV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditResultsV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditResultsV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditResultsV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditResultsV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditResultsV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getBanditTrafficSummary
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getBanditTrafficSummary(
    response: ResponseContext
  ): Promise<ExperimentsBanditTrafficSummaryV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditTrafficSummaryV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditTrafficSummaryV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditTrafficSummaryV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditTrafficSummaryV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditTrafficSummaryV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditTrafficSummaryV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperiment(
    response: ResponseContext
  ): Promise<ExperimentsExperimentV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsExperimentV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsExperimentV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsExperimentV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsExperimentV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperimentAnalysisPlan
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperimentAnalysisPlan(
    response: ResponseContext
  ): Promise<ExperimentsAnalysisPlanV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsAnalysisPlanV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsAnalysisPlanV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsAnalysisPlanV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsAnalysisPlanV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsAnalysisPlanV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsAnalysisPlanV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperimentDiagnostics
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperimentDiagnostics(
    response: ResponseContext
  ): Promise<ExperimentsExperimentDiagnosticsV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentDiagnosticsV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentDiagnosticsV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentDiagnosticsV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentDiagnosticsV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentDiagnosticsV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentDiagnosticsV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperimentResults
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperimentResults(
    response: ResponseContext
  ): Promise<ExperimentsVariantResultsV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsVariantResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsVariantResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsVariantResultsV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsVariantResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsVariantResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsVariantResultsV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExperimentTrafficSummary
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExperimentTrafficSummary(
    response: ResponseContext
  ): Promise<ExperimentsTrafficSummaryV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsTrafficSummaryV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsTrafficSummaryV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsTrafficSummaryV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsTrafficSummaryV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsTrafficSummaryV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsTrafficSummaryV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getExposureSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getExposureSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsExposureSQLModelV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExposureSQLModelV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExposureSQLModelV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHoldout(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getHoldoutAnalysisPlan
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHoldoutAnalysisPlan(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutAnalysisPlanV2Response> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutAnalysisPlanV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutAnalysisPlanV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutAnalysisPlanV2Response;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutAnalysisPlanV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutAnalysisPlanV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutAnalysisPlanV2Response;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getHoldoutResults
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHoldoutResults(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutVariantResultsV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutVariantResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutVariantResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutVariantResultsV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutVariantResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutVariantResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutVariantResultsV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMetric(
    response: ResponseContext
  ): Promise<ExperimentsMetricV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getMetricCollection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMetricCollection(
    response: ResponseContext
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getMetricSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMetricSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsMetricSQLModelV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricSQLModelV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricSQLModelV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricSQLModelV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricSQLModelV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricSQLModelV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricSQLModelV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSubjectType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSubjectType(
    response: ResponseContext
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listBanditPolicies
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listBanditPolicies(
    response: ResponseContext
  ): Promise<ExperimentsBanditPolicyHistoryV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditPolicyHistoryV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditPolicyHistoryV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditPolicyHistoryV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditPolicyHistoryV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditPolicyHistoryV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditPolicyHistoryV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listBandits
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listBandits(
    response: ResponseContext
  ): Promise<ExperimentsBanditV2ListDTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditV2ListDTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditV2ListDTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditV2ListDTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditV2ListDTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsBanditV2ListDTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsBanditV2ListDTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listExperimentHoldouts
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listExperimentHoldouts(
    response: ResponseContext
  ): Promise<ExperimentsExperimentHoldoutV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentHoldoutV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentHoldoutV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentHoldoutV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentHoldoutV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentHoldoutV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentHoldoutV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listExperimentMetricGroups
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listExperimentMetricGroups(
    response: ResponseContext
  ): Promise<ExperimentsExperimentMetricGroupV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentMetricGroupV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentMetricGroupV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listExperimentProtocols
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listExperimentProtocols(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolListResponseArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolListResponseArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolListResponseArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolListResponseArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolListResponseArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolListResponseArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolListResponseArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listExperiments
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listExperiments(
    response: ResponseContext
  ): Promise<ExperimentsExperimentV2ListDTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentV2ListDTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentV2ListDTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentV2ListDTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentV2ListDTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentV2ListDTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentV2ListDTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listExposureSQLModels
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listExposureSQLModels(
    response: ResponseContext
  ): Promise<ExperimentsExposureSQLModelV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExposureSQLModelV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExposureSQLModelV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExposureSQLModelV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExposureSQLModelV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listHoldoutExperiments
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listHoldoutExperiments(
    response: ResponseContext
  ): Promise<ExperimentsCoveredExperimentV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsCoveredExperimentV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsCoveredExperimentV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsCoveredExperimentV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsCoveredExperimentV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsCoveredExperimentV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsCoveredExperimentV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listHoldouts
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listHoldouts(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutV2DTOArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTOArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutV2DTOArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsHoldoutV2DTOArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsHoldoutV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listMetricCollections
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricCollections(
    response: ResponseContext
  ): Promise<ExperimentsMetricCollectionV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricCollectionV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricCollectionV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listMetrics
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetrics(
    response: ResponseContext
  ): Promise<ExperimentsMetricV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricV2DTOArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTOArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricV2DTOArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTOArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listMetricSQLModelPropertyValues
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricSQLModelPropertyValues(
    response: ResponseContext
  ): Promise<ExperimentsMetricSQLModelPropertyValueV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricSQLModelPropertyValueV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricSQLModelPropertyValueV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricSQLModelPropertyValueV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricSQLModelPropertyValueV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricSQLModelPropertyValueV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricSQLModelPropertyValueV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listMetricSQLModels
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricSQLModels(
    response: ResponseContext
  ): Promise<ExperimentsMetricSQLModelV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricSQLModelV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricSQLModelV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricSQLModelV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricSQLModelV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricSQLModelV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricSQLModelV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSubjectTypes
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSubjectTypes(
    response: ResponseContext
  ): Promise<ExperimentsSubjectTypeV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsSubjectTypeV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsSubjectTypeV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsSubjectTypeV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsSubjectTypeV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsSubjectTypeV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsSubjectTypeV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to patchBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async patchBandit(
    response: ResponseContext
  ): Promise<ExperimentsBanditV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to patchExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async patchExperiment(
    response: ResponseContext
  ): Promise<ExperimentsPatchExperimentV2Response> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPatchExperimentV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPatchExperimentV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPatchExperimentV2Response;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPatchExperimentV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPatchExperimentV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPatchExperimentV2Response;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to patchExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async patchExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to patchSubjectType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async patchSubjectType(
    response: ResponseContext
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsSubjectTypeV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsSubjectTypeV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsSubjectTypeV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to pauseBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async pauseBandit(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to publishExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async publishExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to refreshBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async refreshBandit(
    response: ResponseContext
  ): Promise<ExperimentsBanditRefreshV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: ExperimentsBanditRefreshV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditRefreshV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditRefreshV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsBanditRefreshV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsBanditRefreshV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsBanditRefreshV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to refreshExperimentResults
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async refreshExperimentResults(
    response: ResponseContext
  ): Promise<ExperimentsRefreshExperimentResultsV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: ExperimentsRefreshExperimentResultsV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsRefreshExperimentResultsV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsRefreshExperimentResultsV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsRefreshExperimentResultsV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsRefreshExperimentResultsV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsRefreshExperimentResultsV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to refreshExperimentResultsForOrg
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async refreshExperimentResultsForOrg(
    response: ResponseContext
  ): Promise<ExperimentsRefreshExperimentResultsV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: ExperimentsRefreshExperimentResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsRefreshExperimentResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsRefreshExperimentResultsV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsRefreshExperimentResultsV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsRefreshExperimentResultsV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsRefreshExperimentResultsV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to refreshHoldoutResults
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async refreshHoldoutResults(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutResultsRefreshV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: ExperimentsHoldoutResultsRefreshV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutResultsRefreshV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutResultsRefreshV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutResultsRefreshV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutResultsRefreshV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutResultsRefreshV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to replaceExperimentProtocol
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async replaceExperimentProtocol(
    response: ResponseContext
  ): Promise<ExperimentsPublicProtocolResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 500
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsPublicProtocolResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsPublicProtocolResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsPublicProtocolResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to resumeBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async resumeBandit(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to setDefaultSubjectType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async setDefaultSubjectType(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to startBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async startBandit(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to startExperiment
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async startExperiment(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to stopBandit
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async stopBandit(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to unarchiveExposureSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async unarchiveExposureSQLModel(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateExperimentAnalysisPlanAttributes
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateExperimentAnalysisPlanAttributes(
    response: ResponseContext
  ): Promise<ExperimentsAnalysisPlanV2MutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsAnalysisPlanV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsAnalysisPlanV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsAnalysisPlanV2MutationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsAnalysisPlanV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsAnalysisPlanV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsAnalysisPlanV2MutationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateExperimentHoldoutOrder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateExperimentHoldoutOrder(
    response: ResponseContext
  ): Promise<ExperimentsExperimentHoldoutV2DTOArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentHoldoutV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentHoldoutV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentHoldoutV2DTOArray;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentHoldoutV2DTOArray =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentHoldoutV2DTOArray",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentHoldoutV2DTOArray;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateExperimentMetricGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateExperimentMetricGroup(
    response: ResponseContext
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsExperimentMetricGroupMutationV2 =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsExperimentMetricGroupMutationV2",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsExperimentMetricGroupMutationV2;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateExposureSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateExposureSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsUpdateExposureSQLModelV2Response> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsUpdateExposureSQLModelV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsUpdateExposureSQLModelV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsUpdateExposureSQLModelV2Response;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsUpdateExposureSQLModelV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsUpdateExposureSQLModelV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsUpdateExposureSQLModelV2Response;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateHoldout
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateHoldout(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutV2MutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutV2MutationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutV2MutationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateHoldoutAnalysisPlan
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateHoldoutAnalysisPlan(
    response: ResponseContext
  ): Promise<ExperimentsHoldoutAnalysisPlanV2MutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsHoldoutAnalysisPlanV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutAnalysisPlanV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutAnalysisPlanV2MutationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsHoldoutAnalysisPlanV2MutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsHoldoutAnalysisPlanV2MutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsHoldoutAnalysisPlanV2MutationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateMetric(
    response: ResponseContext
  ): Promise<ExperimentsMetricV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricV2DTO = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ExperimentsMetricV2DTO",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ExperimentsMetricV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateMetricCollection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateMetricCollection(
    response: ResponseContext
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 415 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsMetricCollectionV2DTO =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsMetricCollectionV2DTO",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsMetricCollectionV2DTO;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateMetricSQLModel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateMetricSQLModel(
    response: ResponseContext
  ): Promise<ExperimentsUpdateMetricSQLModelV2Response> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ExperimentsUpdateMetricSQLModelV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsUpdateMetricSQLModelV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsUpdateMetricSQLModelV2Response;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ExperimentsUpdateMetricSQLModelV2Response =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ExperimentsUpdateMetricSQLModelV2Response",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ExperimentsUpdateMetricSQLModelV2Response;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ExperimentsApiArchiveExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
  /**
   * The updated_at value from the last read. Include the full timestamp, with fractional seconds. Returns 409 if another write changed the protocol. Omit to skip this check.
   * @type string
   */
  expectedUpdatedAt?: string;
}

export interface ExperimentsApiArchiveExposureSQLModelRequest {
  /**
   * The UUID of the exposure SQL model.
   * @type string
   */
  exposureSqlModelId: string;
}

export interface ExperimentsApiAttachExperimentHoldoutRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * Holdout resource identifier to attach.
   * @type ExperimentsAttachExperimentHoldoutV2Request
   */
  body: ExperimentsAttachExperimentHoldoutV2Request;
}

export interface ExperimentsApiCancelExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsCancelExperimentV2Request
   */
  body: ExperimentsCancelExperimentV2Request;
}

export interface ExperimentsApiCancelHoldoutRunRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
}

export interface ExperimentsApiConcludeExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsConcludeExperimentV2Request
   */
  body: ExperimentsConcludeExperimentV2Request;
}

export interface ExperimentsApiCreateBanditRequest {
  /**
   * @type ExperimentsCreateBanditV2Request
   */
  body: ExperimentsCreateBanditV2Request;
}

export interface ExperimentsApiCreateExperimentRequest {
  /**
   * @type ExperimentsCreateExperimentV2Request
   */
  body: ExperimentsCreateExperimentV2Request;
}

export interface ExperimentsApiCreateExperimentMetricGroupRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsCreateExperimentMetricGroupV2Request
   */
  body: ExperimentsCreateExperimentMetricGroupV2Request;
}

export interface ExperimentsApiCreateExperimentMetricGroupFromCollectionRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * The UUID of the metric collection.
   * @type string
   */
  metricCollectionId: string;
}

export interface ExperimentsApiCreateExperimentProtocolRequest {
  /**
   * @type ExperimentsCreateExperimentProtocolRequest
   */
  body: ExperimentsCreateExperimentProtocolRequest;
}

export interface ExperimentsApiCreateExposureSQLModelRequest {
  /**
   * @type ExperimentsCreateExposureSQLModelV2Request
   */
  body: ExperimentsCreateExposureSQLModelV2Request;
}

export interface ExperimentsApiCreateHoldoutRequest {
  /**
   * Holdout creation payload.
   * @type ExperimentsCreateHoldoutV2Request
   */
  body: ExperimentsCreateHoldoutV2Request;
}

export interface ExperimentsApiCreateMetricRequest {
  /**
   * @type ExperimentsCreateMetricV2Request
   */
  body: ExperimentsCreateMetricV2Request;
}

export interface ExperimentsApiCreateMetricCollectionRequest {
  /**
   * @type ExperimentsCreateMetricCollectionV2Request
   */
  body: ExperimentsCreateMetricCollectionV2Request;
}

export interface ExperimentsApiCreateMetricSQLModelRequest {
  /**
   * @type ExperimentsCreateMetricSQLModelV2Request
   */
  body: ExperimentsCreateMetricSQLModelV2Request;
}

export interface ExperimentsApiCreateSubjectTypeRequest {
  /**
   * @type ExperimentsCreateSubjectTypeV2Request
   */
  body: ExperimentsCreateSubjectTypeV2Request;
}

export interface ExperimentsApiDeleteBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
}

export interface ExperimentsApiDeleteExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiDeleteExperimentMetricGroupRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * The UUID of the metric group.
   * @type string
   */
  metricGroupId: string;
}

export interface ExperimentsApiDeleteExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
  /**
   * The updated_at value from the last read. Include the full timestamp, with fractional seconds. Returns 409 if another write changed the protocol. Omit to skip this check.
   * @type string
   */
  expectedUpdatedAt?: string;
}

export interface ExperimentsApiDeleteHoldoutRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
}

export interface ExperimentsApiDeleteMetricRequest {
  /**
   * The UUID of the metric.
   * @type string
   */
  metricId: string;
}

export interface ExperimentsApiDeleteMetricCollectionRequest {
  /**
   * The UUID of the metric collection.
   * @type string
   */
  metricCollectionId: string;
}

export interface ExperimentsApiDeleteSubjectTypeRequest {
  /**
   * The UUID of the subject type.
   * @type string
   */
  subjectTypeId: string;
}

export interface ExperimentsApiDetachExperimentHoldoutRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
}

export interface ExperimentsApiGetBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
}

export interface ExperimentsApiGetBanditResultsRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * Return only point estimates from refreshes saved at or after this RFC3339 timestamp. Inclusive.
   * @type Date
   */
  filterFrom?: Date;
  /**
   * Return only point estimates from refreshes saved before this RFC3339 timestamp. Exclusive.
   * @type Date
   */
  filterTo?: Date;
}

export interface ExperimentsApiGetBanditTrafficSummaryRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * Return only the UTC days that overlap the range starting at this RFC3339 timestamp. Inclusive.
   * @type Date
   */
  filterFrom?: Date;
  /**
   * Return only the UTC days that overlap the range ending at this RFC3339 timestamp. Exclusive.
   * @type Date
   */
  filterTo?: Date;
}

export interface ExperimentsApiGetExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiGetExperimentAnalysisPlanRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiGetExperimentDiagnosticsRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiGetExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
}

export interface ExperimentsApiGetExperimentResultsRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiGetExperimentTrafficSummaryRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiGetExposureSQLModelRequest {
  /**
   * The UUID of the exposure SQL model.
   * @type string
   */
  exposureSqlModelId: string;
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds
   * experiment_count.
   * @type Array<string>
   */
  include?: Array<string>;
}

export interface ExperimentsApiGetHoldoutRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Include writable configuration. Requires view access to the primary analysis and its configured metrics.
   * @type ExperimentsHoldoutInclude
   */
  include?: ExperimentsHoldoutInclude;
}

export interface ExperimentsApiGetHoldoutAnalysisPlanRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
}

export interface ExperimentsApiGetHoldoutResultsRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Holdout analysis phase (`preliminary` or `primary`). Specify exactly one value; there is no default.
   * @type ExperimentsHoldoutResultsPhase
   */
  phase: ExperimentsHoldoutResultsPhase;
}

export interface ExperimentsApiGetMetricRequest {
  /**
   * The UUID of the metric.
   * @type string
   */
  metricId: string;
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds
   * experiment_count: how many experiments currently reference this metric.
   * @type Array<string>
   */
  include?: Array<string>;
}

export interface ExperimentsApiGetMetricCollectionRequest {
  /**
   * The UUID of the metric collection.
   * @type string
   */
  metricCollectionId: string;
}

export interface ExperimentsApiGetMetricSQLModelRequest {
  /**
   * The UUID of the metric SQL model.
   * @type string
   */
  metricSqlModelId: string;
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds metric_count
   * and experiment_count.
   * @type Array<string>
   */
  include?: Array<string>;
}

export interface ExperimentsApiGetSubjectTypeRequest {
  /**
   * The UUID of the subject type.
   * @type string
   */
  subjectTypeId: string;
  /**
   * Set to `counts` to add experiment_count, exposure_source_count, metric_sql_model_count and protocol_count.
   * @type string
   */
  include?: string;
}

export interface ExperimentsApiListBanditPoliciesRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * Return only the policies in effect at or after this RFC 3339 time (inclusive), including the one already in effect at it.
   * @type Date
   */
  filterFrom?: Date;
  /**
   * Return only the policies applied before this RFC 3339 time (exclusive).
   * @type Date
   */
  filterTo?: Date;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * `applied_at` for oldest first, or `-applied_at` for newest first. Defaults to `-applied_at`.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListBanditsRequest {
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Find bandits whose names contain the search text, regardless of case.
   * @type string
   */
  filterQuery?: string;
  /**
   * Sort fields: `name`, `created_at`, or `updated_at`. Use a comma-separated list in priority order; for example, `name,-created_at`. Prefix each field with `-` for descending. Defaults to `created_at` descending.
   * @type string
   */
  sort?: string;
  /**
   * Filter by bandit status. Accepted values are `DRAFT`, `SCHEDULED`, `RUNNING`, `PAUSED`, `STOPPED`, and `COMPLETED`.
   * Repeat this parameter to select several statuses; for example,
   * `filter[status]=RUNNING&filter[status]=PAUSED`.
   * @type Array<string>
   */
  filterStatus?: Array<string>;
  /**
   * Filter by subject type UUID. Repeat this parameter to supply several IDs. A bandit matches if it uses any
   * listed subject type.
   * @type Array<string>
   */
  filterSubjectTypeId?: Array<string>;
  /**
   * Filter by tag name. Repeat this parameter to supply several tags. A bandit matches if it has at least one
   * listed tag. Use `team:<handle>` to filter by team. When both tags and teams are given, a bandit must match
   * one of each.
   * @type Array<string>
   */
  filterTags?: Array<string>;
}

export interface ExperimentsApiListExperimentHoldoutsRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiListExperimentMetricGroupsRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
}

export interface ExperimentsApiListExperimentProtocolsRequest {
  /**
   * Filter by protocol status. Repeat this parameter to select more than one status.
   * @type Array<ExperimentsPublicProtocolResponseDataAttributesStatus>
   */
  filterStatus?: Array<ExperimentsPublicProtocolResponseDataAttributesStatus>;
  /**
   * Filter by the UUID of the primary metric in the protocol template.
   * @type string
   */
  filterPrimaryMetricId?: string;
  /**
   * Find protocols whose names contain the search text, regardless of case. Leading and trailing spaces are
   * ignored. Blank values apply no filter. The maximum length is 1024 UTF-8 bytes.
   * @type string
   */
  filterQuery?: string;
  /**
   * Filter by the UUID of the subject type in the protocol template.
   * @type string
   */
  filterSubjectTypeId?: string;
  /**
   * Number of results per page. The default is 25. Values above 50 are reduced to 50.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip before returning this page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Sort by `name`, `subject_type_name`, `primary_metric_name`, or `updated_at`. Prefix with `-` for
   * descending order. The default is `-updated_at`.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListExperimentsRequest {
  /**
   * Return only experiments concluded at or after this RFC3339 timestamp. Inclusive, and excludes experiments that have not concluded.
   * @type Date
   */
  concludedSince?: Date;
  /**
   * Return only experiments created at or after this RFC3339 timestamp. Inclusive.
   * @type Date
   */
  createdSince?: Date;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Filter by protocol UUID. Repeat this parameter to supply several IDs. An experiment matches if it uses any
   * listed protocol.
   * @type Array<string>
   */
  protocolId?: Array<string>;
  /**
   * Return only experiments whose results_last_updated is before this RFC3339 timestamp. results_last_updated is the later of the latest successful run completion and the latest stored result refresh. Exclusive, and excludes experiments without successful results.
   * @type Date
   */
  resultsUpdatedBefore?: Date;
  /**
   * Return only experiments whose results_last_updated is at or after this RFC3339 timestamp. results_last_updated is the later of the latest successful run completion and the latest stored result refresh. Inclusive, and excludes experiments without successful results. This filter does not include all metadata edits or deletions.
   * @type Date
   */
  resultsUpdatedSince?: Date;
  /**
   * Find experiments whose names contain the search text, regardless of case.
   * @type string
   */
  search?: string;
  /**
   * Sort fields: name, created_at, or updated_at. Use a comma-separated list in priority order, for example name,-created_at. Prefix each field with `-` for descending. Defaults to created_at descending.
   * @type string
   */
  sort?: string;
  /**
   * Filter by experiment status. Accepted values are DRAFT, SCHEDULED, IN_PROGRESS, READY_FOR_DECISION,
   * DECISION_MADE, and CANCELLED. Repeat this parameter to select several statuses, for example
   * `status=IN_PROGRESS&status=READY_FOR_DECISION`.
   * @type Array<string>
   */
  status?: Array<string>;
  /**
   * Filter by tag name. Repeat this parameter to supply several tags. An experiment matches if it has at least
   * one listed tag.
   * @type Array<string>
   */
  tags?: Array<string>;
}

export interface ExperimentsApiListExposureSQLModelsRequest {
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds
   * experiment_count, which costs an extra aggregate query.
   * @type Array<string>
   */
  include?: Array<string>;
  /**
   * When `true`, archived models are included in the result. Defaults to `false`, so archived models are hidden.
   * @type boolean
   */
  includeArchived?: boolean;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Find exposure SQL models whose names contain the search text, regardless of case.
   * @type string
   */
  search?: string;
  /**
   * Sort field: `name`, `created_at`, or `updated_at`. Prefix with `-` for descending (for example, `-created_at`).
   * Defaults to `created_at` descending.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListHoldoutExperimentsRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Number of visible rows to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of visible rows to return. Defaults to 25 when omitted, and values greater than 50 are capped at 50.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
}

export interface ExperimentsApiListHoldoutsRequest {
  /**
   * Number of visible rows to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of visible rows to return. Defaults to 25 when omitted, and values greater than 50 are capped at 50. The response includes `meta.page` (with `total`) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Match a substring of the holdout name, ignoring case.
   * @type string
   */
  search?: string;
  /**
   * Filter by holdout lifecycle status. Repeat this parameter to match any supplied status.
   * @type Array<ExperimentsHoldoutFilterStatus>
   */
  status?: Array<ExperimentsHoldoutFilterStatus>;
  /**
   * Filter by whether Datadog serves the holdout through its feature flags (`true` for Datadog-served holdouts, `false` for holdouts served by your own flagging system).
   * @type boolean
   */
  usesDatadogFeatureFlags?: boolean;
  /**
   * Filter managed holdouts by coverage type (`GLOBAL` or `SELECTIVE`). Repeat this parameter to match any supplied type.
   * @type Array<ExperimentsHoldoutFilterType>
   */
  type?: Array<ExperimentsHoldoutFilterType>;
  /**
   * Filter by subject type UUID. Repeat this parameter to match any supplied subject type.
   * @type Array<string>
   */
  subjectTypeId?: Array<string>;
  /**
   * Return holdouts eligible for this experiment UUID. Requires view access to the experiment.
   * @type string
   */
  eligibleForExperimentId?: string;
  /**
   * Sort by one of `name`, `state`, `subject_type`, `timeframe`, `type`, or `traffic_allocation`. Prefix the field with `-` for descending order.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListMetricCollectionsRequest {
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds metric_count.
   * @type Array<string>
   */
  include?: Array<string>;
  /**
   * Number of results per page. The default is 25. Values above 50 are reduced to 50.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip before returning this page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Find collections whose names contain the search text, regardless of case. Leading and trailing spaces are
   * ignored. Blank values apply no filter. The maximum length is 1024 UTF-8 bytes.
   * @type string
   */
  search?: string;
  /**
   * Sort by one field: `name`, `created_at`, or `updated_at`. Prefix with `-` for descending order. The
   * default is `-created_at`.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListMetricsRequest {
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds
   * experiment_count on each metric, which costs an extra aggregate query.
   * @type Array<string>
   */
  include?: Array<string>;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Find metrics whose names contain the search text, regardless of case.
   * @type string
   */
  search?: string;
  /**
   * Sort field: name, created_at, or updated_at. Prefix with `-` for descending (for example, `-created_at`).
   * A single field only; a comma-separated list is rejected. Defaults to created_at descending.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListMetricSQLModelPropertyValuesRequest {
  /**
   * The UUID of the metric SQL model.
   * @type string
   */
  metricSqlModelId: string;
  /**
   * The UUID of a property of the metric SQL model.
   * @type string
   */
  propertyId: string;
}

export interface ExperimentsApiListMetricSQLModelsRequest {
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds metric_count
   * and experiment_count, which cost an extra aggregate query.
   * @type Array<string>
   */
  include?: Array<string>;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Sort field: name, created_at, updated_at, metric_count, or experiment_count. A single field only; a
   * comma-separated list is rejected. Prefix with `-` for descending (for example, `-created_at`). Defaults to
   * created_at descending.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiListSubjectTypesRequest {
  /**
   * Set to `counts` to add experiment_count, exposure_source_count, metric_sql_model_count and protocol_count to each subject type. Each costs an extra query, so they are omitted unless asked for.
   * @type string
   */
  include?: string;
  /**
   * Maximum number of results to return. Defaults to 25 when omitted, and is capped at 50 (larger values are clamped to 50). The response includes meta.page (with total) and pagination links.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of results to skip for pagination. Defaults to 0 when omitted.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Find subject types whose names contain the search text, regardless of case.
   * @type string
   */
  search?: string;
  /**
   * Sort fields: name, created_at, or updated_at. Use a comma-separated list in priority order, for example name,-created_at. Prefix each field with `-` for descending. Defaults to created_at descending.
   * @type string
   */
  sort?: string;
}

export interface ExperimentsApiPatchBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * @type ExperimentsPatchBanditV2Request
   */
  body: ExperimentsPatchBanditV2Request;
}

export interface ExperimentsApiPatchExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsPatchExperimentV2Request
   */
  body: ExperimentsPatchExperimentV2Request;
}

export interface ExperimentsApiPatchExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
  /**
   * @type ExperimentsPatchExperimentProtocolRequest
   */
  body: ExperimentsPatchExperimentProtocolRequest;
}

export interface ExperimentsApiPatchSubjectTypeRequest {
  /**
   * The UUID of the subject type.
   * @type string
   */
  subjectTypeId: string;
  /**
   * @type ExperimentsPatchSubjectTypeV2Request
   */
  body: ExperimentsPatchSubjectTypeV2Request;
}

export interface ExperimentsApiPauseBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
}

export interface ExperimentsApiPublishExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
}

export interface ExperimentsApiRefreshBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * Recompute the bandit's whole history instead of updating its latest refresh; for example, after its exposure or metric data was backfilled. Defaults to `false`.
   * @type boolean
   */
  fullRefresh?: boolean;
}

export interface ExperimentsApiRefreshExperimentResultsRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * Force a full warehouse rebuild. Defaults to false when omitted.
   * @type boolean
   */
  fullRefresh?: boolean;
}

export interface ExperimentsApiRefreshExperimentResultsForOrgRequest {
  /**
   * Force a full warehouse rebuild. Defaults to false when omitted.
   * @type boolean
   */
  fullRefresh?: boolean;
}

export interface ExperimentsApiRefreshHoldoutResultsRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Set to `true` to request a full rebuild. Otherwise request an incremental refresh.
   * @type boolean
   */
  fullRefresh?: boolean;
}

export interface ExperimentsApiReplaceExperimentProtocolRequest {
  /**
   * The UUID of the protocol.
   * @type string
   */
  protocolId: string;
  /**
   * @type ExperimentsReplaceExperimentProtocolRequest
   */
  body: ExperimentsReplaceExperimentProtocolRequest;
  /**
   * The updated_at value from the last read. Include the full timestamp, with fractional seconds. Returns 409 if another write changed the protocol. Omit to skip this check.
   * @type string
   */
  expectedUpdatedAt?: string;
}

export interface ExperimentsApiResumeBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
}

export interface ExperimentsApiSetDefaultSubjectTypeRequest {
  /**
   * The UUID of the subject type.
   * @type string
   */
  subjectTypeId: string;
}

export interface ExperimentsApiStartBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
}

export interface ExperimentsApiStartExperimentRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsStartExperimentV2Request
   */
  body?: ExperimentsStartExperimentV2Request;
}

export interface ExperimentsApiStopBanditRequest {
  /**
   * The UUID of the bandit.
   * @type string
   */
  banditId: string;
  /**
   * @type ExperimentsStopBanditV2Request
   */
  body: ExperimentsStopBanditV2Request;
}

export interface ExperimentsApiUnarchiveExposureSQLModelRequest {
  /**
   * The UUID of the exposure SQL model.
   * @type string
   */
  exposureSqlModelId: string;
}

export interface ExperimentsApiUpdateExperimentAnalysisPlanAttributesRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * @type ExperimentsAnalysisPlanWriteV2Request
   */
  body: ExperimentsAnalysisPlanWriteV2Request;
}

export interface ExperimentsApiUpdateExperimentHoldoutOrderRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * Ordered list of managed selective holdout UUIDs.
   * @type ExperimentsUpdateExperimentHoldoutOrderV2Request
   */
  body: ExperimentsUpdateExperimentHoldoutOrderV2Request;
}

export interface ExperimentsApiUpdateExperimentMetricGroupRequest {
  /**
   * The UUID of the experiment.
   * @type string
   */
  experimentId: string;
  /**
   * The UUID of the metric group.
   * @type string
   */
  metricGroupId: string;
  /**
   * @type ExperimentsPatchExperimentMetricGroupV2Request
   */
  body: ExperimentsPatchExperimentMetricGroupV2Request;
}

export interface ExperimentsApiUpdateExposureSQLModelRequest {
  /**
   * The UUID of the exposure SQL model.
   * @type string
   */
  exposureSqlModelId: string;
  /**
   * @type ExperimentsCreateExposureSQLModelV2Request
   */
  body: ExperimentsCreateExposureSQLModelV2Request;
  /**
   * Optional fields to include. Repeat this parameter to request several fields. `counts` adds
   * experiment_count to the updated model.
   * @type Array<string>
   */
  include?: Array<string>;
}

export interface ExperimentsApiUpdateHoldoutRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Holdout update payload.
   * @type ExperimentsUpdateHoldoutV2Request
   */
  body: ExperimentsUpdateHoldoutV2Request;
}

export interface ExperimentsApiUpdateHoldoutAnalysisPlanRequest {
  /**
   * The UUID of the holdout.
   * @type string
   */
  holdoutId: string;
  /**
   * Holdout analysis plan update payload.
   * @type ExperimentsHoldoutAnalysisPlanV2Request
   */
  body: ExperimentsHoldoutAnalysisPlanV2Request;
}

export interface ExperimentsApiUpdateMetricRequest {
  /**
   * The UUID of the metric.
   * @type string
   */
  metricId: string;
  /**
   * @type ExperimentsUpdateMetricV2Request
   */
  body: ExperimentsUpdateMetricV2Request;
}

export interface ExperimentsApiUpdateMetricCollectionRequest {
  /**
   * The UUID of the metric collection.
   * @type string
   */
  metricCollectionId: string;
  /**
   * @type ExperimentsPatchMetricCollectionV2Request
   */
  body: ExperimentsPatchMetricCollectionV2Request;
}

export interface ExperimentsApiUpdateMetricSQLModelRequest {
  /**
   * The UUID of the metric SQL model.
   * @type string
   */
  metricSqlModelId: string;
  /**
   * @type ExperimentsCreateMetricSQLModelV2Request
   */
  body: ExperimentsCreateMetricSQLModelV2Request;
}

export class ExperimentsApi {
  private requestFactory: ExperimentsApiRequestFactory;
  private responseProcessor: ExperimentsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ExperimentsApiRequestFactory,
    responseProcessor?: ExperimentsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ExperimentsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new ExperimentsApiResponseProcessor(configuration);
  }

  /**
   * Archive a draft or published protocol. Archived protocols cannot be edited or used to create new experiments. Existing experiments keep their settings. Archiving an already archived protocol returns 409.
   * @param param The request object
   */
  public archiveExperimentProtocol(
    param: ExperimentsApiArchiveExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.archiveExperimentProtocol(
      param.protocolId,
      param.expectedUpdatedAt,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.archiveExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Archive an exposure SQL model. Archived models are hidden from the default list and are no longer refreshed for new feature flags. Experiments already reading from the model keep working. Archiving is how a model that is in use by an experiment, and therefore cannot be deleted, is retired.
   * @param param The request object
   */
  public archiveExposureSQLModel(
    param: ExperimentsApiArchiveExposureSQLModelRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.archiveExposureSQLModel(
      param.exposureSqlModelId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.archiveExposureSQLModel(
            responseContext
          );
        });
    });
  }

  /**
   * Attach the eligible holdout identified by `data.id` to the experiment. Global coverage is computed, not explicitly attached.
   * @param param The request object
   */
  public attachExperimentHoldout(
    param: ExperimentsApiAttachExperimentHoldoutRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.attachExperimentHoldout(
      param.experimentId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.attachExperimentHoldout(
            responseContext
          );
        });
    });
  }

  /**
   * Cancel an experiment, ending it without a winning variant. The experiment moves to CANCELLED status, the
   * supplied reason is recorded in its conclusion as the decision reason, and the experiment is unlinked from the
   * feature flag allocations that exposed it, which stops its exposure. An experiment that has already completed
   * its rollout, had its code removed, or been canceled cannot be canceled again. Canceling is not reversible: an
   * experiment cannot be returned to a running state afterward. It is also not idempotent: canceling an
   * already-canceled experiment returns 409, so a retry after a timeout cannot be distinguished from a
   * cancellation made by someone else.
   * @param param The request object
   */
  public cancelExperiment(
    param: ExperimentsApiCancelExperimentRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.cancelExperiment(
      param.experimentId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelExperiment(responseContext);
        });
    });
  }

  /**
   * Cancel the latest analysis run for the holdout's current phase without changing traffic or membership. A temporary pipeline outage returns `503`. Read the current state before retrying: a later request can target a different run.
   * @param param The request object
   */
  public cancelHoldoutRun(
    param: ExperimentsApiCancelHoldoutRunRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.cancelHoldoutRun(
      param.holdoutId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelHoldoutRun(responseContext);
        });
    });
  }

  /**
   * Conclude an experiment on a winning variant. The experiment moves to DECISION_MADE status, the outcome is recorded in its conclusion, and for a flag-backed experiment the winning variant is rolled out to 100% of the linked feature flag allocation. `decision_variant_key` must match a variant in the experiment. Only an experiment that is currently running or ready for a decision can be concluded. Concluding is not reversible and is not idempotent: concluding an already-concluded experiment returns 409.
   * @param param The request object
   */
  public concludeExperiment(
    param: ExperimentsApiConcludeExperimentRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.concludeExperiment(
      param.experimentId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.concludeExperiment(responseContext);
        });
    });
  }

  /**
   * Create a draft bandit. `name` is required; you can set everything else now, or later with PATCH `/api/v2/experiments/bandits/{bandit_id}`. A draft on a flag holds a targeting rule that doesn't serve traffic until the bandit starts. `variants` lists the flag variants the bandit uses by `feature_flag_variant_id`: `is_active` makes a variant an arm (the default), and `is_fallback` marks the variant served after a scheduled end. The server fills in each variant's `key` and `name` from the flag. A scheduled end needs a fallback. Setting `datadog_flag_configuration` or `variants` needs feature flag and environment read permissions and edit access to the flag. Whether the draft is ready to run is checked when it starts. Validation can return several field errors at once. This endpoint is not idempotent. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public createBandit(
    param: ExperimentsApiCreateBanditRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditV2DTO> {
    const requestContextPromise = this.requestFactory.createBandit(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createBandit(responseContext);
        });
    });
  }

  /**
   * Create a draft experiment. `name` is required. `structured_metadata` identifies each metadata field by `field_key`; use `freetext_value` for free-text fields and `enum_values` for enum fields. When this attribute is present, the request must include a value for every required metadata field. When `protocol_id` is present, the published protocol supplies the subject type, decision metrics, analysis-plan defaults, and configuration and enforcement baselines. The request may also include hypothesis, tags, teams, related links, and assignment or event date overrides that satisfy the protocol's duration rules; omit subject_type_id, decision_metrics, variants, warehouse_exposure_configuration, datadog_flag_configuration, traffic_exposure, split_by_properties, and structured_metadata. The protocol association cannot be changed after creation. Without `protocol_id`, a complete Warehouse or Datadog configuration saves the experiment and its configuration in one transaction. For Datadog flag configuration, send `name`, `subject_type_id`, `decision_metrics`, `variants`, `traffic_exposure`, `assignments_start_date`, `assignments_end_date`, `events_start_date`, and `events_end_date`. The four date fields can be null. Inside `datadog_flag_configuration`, send `feature_flag_id`, `environment_id`, `targeting_rules`, and `entry_point`. Use `targeting_rules: []` and `entry_point: null` when unused. This creates one saved draft allocation that does not serve traffic. Omit all configuration fields to create an experiment without an allocation. This endpoint is not idempotent.
   * @param param The request object
   */
  public createExperiment(
    param: ExperimentsApiCreateExperimentRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentV2DTO> {
    const requestContextPromise = this.requestFactory.createExperiment(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createExperiment(responseContext);
        });
    });
  }

  /**
   * Create a non-decision metric group. The optional metrics array is ordered. Decision groups remain managed through decision_metrics on the experiment resource. This operation does not synchronously recompute results.
   * @param param The request object
   */
  public createExperimentMetricGroup(
    param: ExperimentsApiCreateExperimentMetricGroupRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const requestContextPromise =
      this.requestFactory.createExperimentMetricGroup(
        param.experimentId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createExperimentMetricGroup(
            responseContext
          );
        });
    });
  }

  /**
   * Copy a metric collection into a new non-decision metric group. The group is a request-time snapshot: later changes to the collection do not affect the experiment. Metric order is preserved. The operation is not idempotent, and incompatible or empty collections are rejected without creating a group.
   * @param param The request object
   */
  public createExperimentMetricGroupFromCollection(
    param: ExperimentsApiCreateExperimentMetricGroupFromCollectionRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const requestContextPromise =
      this.requestFactory.createExperimentMetricGroupFromCollection(
        param.experimentId,
        param.metricCollectionId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createExperimentMetricGroupFromCollection(
            responseContext
          );
        });
    });
  }

  /**
   * Create a draft protocol with a name and optional description and migration metadata. The organization's default subject type is selected. Use PATCH to configure the draft, then publish it before creating experiments from it.
   * @param param The request object
   */
  public createExperimentProtocol(
    param: ExperimentsApiCreateExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.createExperimentProtocol(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Create an exposure SQL model. Requires at least one subject type. The warehouse connection is resolved from the organization, which has exactly one.
   * @param param The request object
   */
  public createExposureSQLModel(
    param: ExperimentsApiCreateExposureSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsExposureSQLModelV2DTO> {
    const requestContextPromise = this.requestFactory.createExposureSQLModel(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createExposureSQLModel(responseContext);
        });
    });
  }

  /**
   * Create a holdout. `uses_datadog_feature_flags` defaults to `true`: Datadog serves the holdout through a
   * Datadog feature flag. Supply `holdout_type` (`GLOBAL` or `SELECTIVE`). The inclusion window cannot start in
   * the past. Set `uses_datadog_feature_flags` to `false` when your flagging system serves traffic and Datadog
   * only analyzes the exposures. Omit `holdout_type`; supply `key`, `exposure_sql_model_id`, and
   * `status_quo_weight` (greater than 0 and less than 1). An external holdout can describe a historical window.
   * Warehouse-backed analysis requires external analysis to be enabled for the organization.
   *
   * Supply `name`, `subject_type_id`, `traffic_allocation`, `experiment_inclusion_start`,
   * `experiment_inclusion_end`, `analysis_start`, and `analysis_end`. Inclusion must end at or before analysis
   * starts. Each window must have a positive duration. Use `covered_experiment_ids` to seed selective or
   * external holdouts. Global coverage is computed.
   *
   * Use `decision_metrics` entries with `metric_id` and `is_primary`; exactly one metric must be primary.
   * `split_by_properties` entries use `column_name`, optional `name`, and `column_type` when the column is unknown.
   * Omit split properties or supply an empty list for warehouse-backed holdouts.
   * Optional `analysis_plan` accepts the settings of the holdout analysis-plan resource. Creation is not idempotent.
   * @param param The request object
   */
  public createHoldout(
    param: ExperimentsApiCreateHoldoutRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutV2DTO> {
    const requestContextPromise = this.requestFactory.createHoldout(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createHoldout(responseContext);
        });
    });
  }

  /**
   * Create a metric. The metric's type is derived from the aggregation shape: a numerator alone is SIMPLE, a numerator with a denominator is RATIO, and a percentile aggregation is PERCENTILE. Warehouse aggregations reference measures by UUID. Property filters use property_id or measure_id UUIDs returned by the same metric SQL model; every reference must belong to the aggregation's data source. The is_certified attribute is rejected. Certification cannot be changed through this endpoint.
   * @param param The request object
   */
  public createMetric(
    param: ExperimentsApiCreateMetricRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricV2DTO> {
    const requestContextPromise = this.requestFactory.createMetric(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createMetric(responseContext);
        });
    });
  }

  /**
   * Create metric collection.
   * @param param The request object
   */
  public createMetricCollection(
    param: ExperimentsApiCreateMetricCollectionRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const requestContextPromise = this.requestFactory.createMetricCollection(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createMetricCollection(responseContext);
        });
    });
  }

  /**
   * Create a metric SQL model. Requires at least one subject type, whose subject_type_id must already exist for the organization (list them with GET /api/v2/experiments/subject-types). The model is created against the organization's warehouse connection, which is resolved server-side. Only customer-defined measures belong in measures. The response provides unique_subject_count_measure_id for each subject type and event_count_measure_id for use in metric aggregations. column_type is required for every measure and property. Certification is read-only and cannot be changed through this endpoint.
   * @param param The request object
   */
  public createMetricSQLModel(
    param: ExperimentsApiCreateMetricSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricSQLModelV2DTO> {
    const requestContextPromise = this.requestFactory.createMetricSQLModel(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createMetricSQLModel(responseContext);
        });
    });
  }

  /**
   * Create a subject type for the organization.
   * @param param The request object
   */
  public createSubjectType(
    param: ExperimentsApiCreateSubjectTypeRequest,
    options?: Configuration
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const requestContextPromise = this.requestFactory.createSubjectType(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSubjectType(responseContext);
        });
    });
  }

  /**
   * Delete a bandit in any status, with its targeting rule, in one transaction. As with deleting an experiment, a running bandit's rule stops serving and traffic falls through to the flag's other rules; the flag can then be used by another bandit or experiment. After deletion the API no longer returns the bandit. Deleting a bandit cannot be undone. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public deleteBandit(
    param: ExperimentsApiDeleteBanditRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteBandit(
      param.banditId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteBandit(responseContext);
        });
    });
  }

  /**
   * Delete an experiment and its linked feature flag allocations in one database transaction. After deletion, the experiment is no longer returned by the API. If the transaction fails, neither the experiment nor its allocations are deleted. Deleting an experiment cannot be undone.
   * @param param The request object
   */
  public deleteExperiment(
    param: ExperimentsApiDeleteExperimentRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteExperiment(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteExperiment(responseContext);
        });
    });
  }

  /**
   * Delete a non-decision metric group and its memberships. Decision groups remain managed through the experiment resource. This operation does not start a pipeline. Read experiment results after deletion to check stale metadata, then explicitly refresh results when required.
   * @param param The request object
   */
  public deleteExperimentMetricGroup(
    param: ExperimentsApiDeleteExperimentMetricGroupRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteExperimentMetricGroup(
        param.experimentId,
        param.metricGroupId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteExperimentMetricGroup(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a protocol with no linked experiments. Draft, published, and archived protocols can be deleted. Returns 204 with no response body.
   * @param param The request object
   */
  public deleteExperimentProtocol(
    param: ExperimentsApiDeleteExperimentProtocolRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteExperimentProtocol(
      param.protocolId,
      param.expectedUpdatedAt,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Delete the holdout and its analysis experiments, not the experiments it covered. Traffic and approval guards still apply.
   * @param param The request object
   */
  public deleteHoldout(
    param: ExperimentsApiDeleteHoldoutRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteHoldout(
      param.holdoutId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteHoldout(responseContext);
        });
    });
  }

  /**
   * Delete a metric. Certified metrics are read-only through this endpoint. The record is soft-deleted and stops appearing in reads. A metric still referenced by an experiment cannot be deleted; detach it from those experiments first.
   * @param param The request object
   */
  public deleteMetric(
    param: ExperimentsApiDeleteMetricRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteMetric(
      param.metricId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteMetric(responseContext);
        });
    });
  }

  /**
   * Delete metric collection.
   * @param param The request object
   */
  public deleteMetricCollection(
    param: ExperimentsApiDeleteMetricCollectionRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteMetricCollection(
      param.metricCollectionId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteMetricCollection(responseContext);
        });
    });
  }

  /**
   * Delete a subject type. The record is soft-deleted and stops appearing in reads. The call is idempotent: deleting the same subject type again also returns 204. The organization's default subject type cannot be deleted; make another one the default first. A subject type that experiments, exposure SQL models, metric SQL models or protocols still reference cannot be deleted either; the refusal names the blockers.
   * @param param The request object
   */
  public deleteSubjectType(
    param: ExperimentsApiDeleteSubjectTypeRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteSubjectType(
      param.subjectTypeId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSubjectType(responseContext);
        });
    });
  }

  /**
   * Remove the named membership, including a draft global opt-out. Does not delete the holdout.
   * @param param The request object
   */
  public detachExperimentHoldout(
    param: ExperimentsApiDetachExperimentHoldoutRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.detachExperimentHoldout(
      param.experimentId,
      param.holdoutId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.detachExperimentHoldout(
            responseContext
          );
        });
    });
  }

  /**
   * Get a bandit: its setup, the policy it serves, its latest refresh, and the arm most likely to be best. When the caller lacks feature flag or environment read permissions, the response omits `datadog_flag_configuration` and `meta.warnings` includes `datadog_flag_configuration_omitted`. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public getBandit(
    param: ExperimentsApiGetBanditRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditV2DTO> {
    const requestContextPromise = this.requestFactory.getBandit(
      param.banditId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getBandit(responseContext);
        });
    });
  }

  /**
   * Get what a bandit's refreshes have learned: each arm's estimate and probability of being best from the latest saved refresh, and each arm's point estimate over time. `filter[from]` and `filter[to]` narrow only `point_estimates`, not the latest estimates. For observation counts, use Get bandit traffic summary. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public getBanditResults(
    param: ExperimentsApiGetBanditResultsRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditResultsV2DTO> {
    const requestContextPromise = this.requestFactory.getBanditResults(
      param.banditId,
      param.filterFrom,
      param.filterTo,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getBanditResults(responseContext);
        });
    });
  }

  /**
   * Get what a bandit has observed, as of its latest saved refresh: observation counts, subjects, and each arm's valid observations and subjects in total and per UTC day. An observation is a subject's reward on the arm it was exposed to, counted on the UTC day of its anchor time. `filter[from]` and `filter[to]` narrow only `daily`, not the totals. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public getBanditTrafficSummary(
    param: ExperimentsApiGetBanditTrafficSummaryRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditTrafficSummaryV2DTO> {
    const requestContextPromise = this.requestFactory.getBanditTrafficSummary(
      param.banditId,
      param.filterFrom,
      param.filterTo,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getBanditTrafficSummary(
            responseContext
          );
        });
    });
  }

  /**
   * Get a complete experiment by ID. The response includes structured metadata, related links, and, when a complete setup exists, decision metrics, variants, `warehouse_exposure_configuration`, `datadog_flag_configuration`, STATIC or STEPS traffic exposure, and assignment and event dates. STEPS describes the configured plan rather than wall-clock history; Datadog step durations exclude pauses. The list endpoint omits these setup details.
   * @param param The request object
   */
  public getExperiment(
    param: ExperimentsApiGetExperimentRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentV2DTO> {
    const requestContextPromise = this.requestFactory.getExperiment(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperiment(responseContext);
        });
    });
  }

  /**
   * Get the effective public statistical analysis settings for an experiment. has_custom_analysis_settings compares only settings the caller can edit; protocol-required differences from company defaults do not make the plan custom.
   * @param param The request object
   */
  public getExperimentAnalysisPlan(
    param: ExperimentsApiGetExperimentAnalysisPlanRequest,
    options?: Configuration
  ): Promise<ExperimentsAnalysisPlanV2DTO> {
    const requestContextPromise = this.requestFactory.getExperimentAnalysisPlan(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperimentAnalysisPlan(
            responseContext
          );
        });
    });
  }

  /**
   * Get the diagnostics produced by an experiment's latest analysis run. Each diagnostic includes its category, and the response includes an overall diagnostic or pipeline lifecycle status.
   * @param param The request object
   */
  public getExperimentDiagnostics(
    param: ExperimentsApiGetExperimentDiagnosticsRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentDiagnosticsV2DTO> {
    const requestContextPromise = this.requestFactory.getExperimentDiagnostics(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperimentDiagnostics(
            responseContext
          );
        });
    });
  }

  /**
   * Get a draft, published, or archived experiment protocol by ID.
   * @param param The request object
   */
  public getExperimentProtocol(
    param: ExperimentsApiGetExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.getExperimentProtocol(
      param.protocolId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperimentProtocol(responseContext);
        });
    });
  }

  /**
   * Get an experiment's computed results: per-variant statistical analysis for the latest successful run. A historical run cannot be selected. Unavailable analysis statistics, including `p_value` and `confidence_interval`, are omitted. The `numerator`, `denominator`, and `variant_metric_value` fields can be null when their values are unavailable. Do not treat an omitted or null value as zero. The response includes the selected run ID and, when recorded, EVSI forecast context and unavailable reasons for Bayesian analyses.
   * @param param The request object
   */
  public getExperimentResults(
    param: ExperimentsApiGetExperimentResultsRequest,
    options?: Configuration
  ): Promise<ExperimentsVariantResultsV2DTOArray> {
    const requestContextPromise = this.requestFactory.getExperimentResults(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperimentResults(responseContext);
        });
    });
  }

  /**
   * Get an experiment's traffic summary: per-variant exposure counts and a sample-ratio-mismatch flag (is_traffic_imbalanced). SRM statistics live on the diagnostics endpoint.
   * @param param The request object
   */
  public getExperimentTrafficSummary(
    param: ExperimentsApiGetExperimentTrafficSummaryRequest,
    options?: Configuration
  ): Promise<ExperimentsTrafficSummaryV2DTO> {
    const requestContextPromise =
      this.requestFactory.getExperimentTrafficSummary(
        param.experimentId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExperimentTrafficSummary(
            responseContext
          );
        });
    });
  }

  /**
   * Get an exposure SQL model. Returns a single model by its ID for the organization, including its subject types and properties.
   * @param param The request object
   */
  public getExposureSQLModel(
    param: ExperimentsApiGetExposureSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsExposureSQLModelV2DTO> {
    const requestContextPromise = this.requestFactory.getExposureSQLModel(
      param.exposureSqlModelId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getExposureSQLModel(responseContext);
        });
    });
  }

  /**
   * Read the holdout identity, whether Datadog feature flags serve it, coverage type, current state, and inclusion
   * and analysis windows.
   * To read or change analysis settings and results, use the holdout analysis plan and phase results endpoints.
   * With `include=configuration`, send `data.attributes.configuration` unchanged as PATCH `data.attributes`.
   * It contains `decision_metrics` (omitted when none exist), `additional_metric_groups`, and `split_by_properties`.
   * It does not contain the analysis plan. For an external holdout only, the include also returns the create-only
   * `data.attributes.status_quo_weight` outside `configuration`. Without the include, both attributes are omitted.
   * @param param The request object
   */
  public getHoldout(
    param: ExperimentsApiGetHoldoutRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutV2DTO> {
    const requestContextPromise = this.requestFactory.getHoldout(
      param.holdoutId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHoldout(responseContext);
        });
    });
  }

  /**
   * Read effective analysis settings, including inherited defaults, from the primary phase. The `analysis-plans` resource ID is the holdout ID. Send its attributes to PATCH on this route, not to the holdout record. Writing inherited values back makes them explicit.
   * @param param The request object
   */
  public getHoldoutAnalysisPlan(
    param: ExperimentsApiGetHoldoutAnalysisPlanRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutAnalysisPlanV2Response> {
    const requestContextPromise = this.requestFactory.getHoldoutAnalysisPlan(
      param.holdoutId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHoldoutAnalysisPlan(responseContext);
        });
    });
  }

  /**
   * Return per-variant results from the latest successful run for the requested holdout phase, not necessarily the current phase. The metric result and freshness formats match experiments. Backing experiment IDs are omitted. The caller must be able to read the holdout, the selected phase, and the metrics in the results.
   * @param param The request object
   */
  public getHoldoutResults(
    param: ExperimentsApiGetHoldoutResultsRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutVariantResultsV2DTOArray> {
    const requestContextPromise = this.requestFactory.getHoldoutResults(
      param.holdoutId,
      param.phase,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHoldoutResults(responseContext);
        });
    });
  }

  /**
   * Get a metric. Returns a single experiment metric by its ID for the organization.
   * @param param The request object
   */
  public getMetric(
    param: ExperimentsApiGetMetricRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricV2DTO> {
    const requestContextPromise = this.requestFactory.getMetric(
      param.metricId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMetric(responseContext);
        });
    });
  }

  /**
   * Get metric collection.
   * @param param The request object
   */
  public getMetricCollection(
    param: ExperimentsApiGetMetricCollectionRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const requestContextPromise = this.requestFactory.getMetricCollection(
      param.metricCollectionId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMetricCollection(responseContext);
        });
    });
  }

  /**
   * Get a metric SQL model. Returns a single model by its ID for the organization, including its subject types, measures and properties.
   * @param param The request object
   */
  public getMetricSQLModel(
    param: ExperimentsApiGetMetricSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricSQLModelV2DTO> {
    const requestContextPromise = this.requestFactory.getMetricSQLModel(
      param.metricSqlModelId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMetricSQLModel(responseContext);
        });
    });
  }

  /**
   * Get a subject type. Returns a single subject type by its ID for the organization.
   * @param param The request object
   */
  public getSubjectType(
    param: ExperimentsApiGetSubjectTypeRequest,
    options?: Configuration
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const requestContextPromise = this.requestFactory.getSubjectType(
      param.subjectTypeId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSubjectType(responseContext);
        });
    });
  }

  /**
   * List the policies a bandit has served, newest first by default, including the policy it serves after it ends. Each policy is the traffic split SDKs served from when it was applied until the next one. Exposures log the policy's ID as `bandit.policy_id`, so the history tells you the split behind each exposure. Exposures logged after the bandit ends have no policy ID. `filter[from]` and `filter[to]` keep the policies in effect during the range, including the one already in effect at `filter[from]`. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public listBanditPolicies(
    param: ExperimentsApiListBanditPoliciesRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditPolicyHistoryV2DTOArray> {
    const requestContextPromise = this.requestFactory.listBanditPolicies(
      param.banditId,
      param.filterFrom,
      param.filterTo,
      param.pageOffset,
      param.pageLimit,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listBanditPolicies(responseContext);
        });
    });
  }

  /**
   * List the organization's bandits, newest first by default. Each item is a summary. For a bandit's setup, active policy, and latest refresh, use Get bandit. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public listBandits(
    param: ExperimentsApiListBanditsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsBanditV2ListDTOArray> {
    const requestContextPromise = this.requestFactory.listBandits(
      param.pageOffset,
      param.pageLimit,
      param.filterQuery,
      param.sort,
      param.filterStatus,
      param.filterSubjectTypeId,
      param.filterTags,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listBandits(responseContext);
        });
    });
  }

  /**
   * List the holdouts an experiment is attached to, in evaluation order: MANAGED holdouts first, starting with the GLOBAL holdout, followed by EXTERNAL holdouts. For a draft experiment, the response includes the GLOBAL holdout that the experiment would join if it started. The response excludes archived and deleted holdouts, and MANAGED holdouts past their analysis window. EXTERNAL holdouts are listed until they are archived. MANAGED holdouts are listed only for experiments that use a Datadog feature flag, because Datadog serves holdouts only through its flags. The order matches the experiment's `holdout_ids` attribute.
   * @param param The request object
   */
  public listExperimentHoldouts(
    param: ExperimentsApiListExperimentHoldoutsRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentHoldoutV2DTOArray> {
    const requestContextPromise = this.requestFactory.listExperimentHoldouts(
      param.experimentId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listExperimentHoldouts(responseContext);
        });
    });
  }

  /**
   * List every decision and non-decision metric group attached to an experiment. Metric references are returned in their stored order. An incomplete draft can have no decision group and returns only the groups that exist.
   * @param param The request object
   */
  public listExperimentMetricGroups(
    param: ExperimentsApiListExperimentMetricGroupsRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentMetricGroupV2DTOArray> {
    const requestContextPromise =
      this.requestFactory.listExperimentMetricGroups(
        param.experimentId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listExperimentMetricGroups(
            responseContext
          );
        });
    });
  }

  /**
   * List draft, published, and archived experiment protocols. Omit filter[status] to return all statuses. Only published protocols can be used to create experiments.
   * @param param The request object
   */
  public listExperimentProtocols(
    param: ExperimentsApiListExperimentProtocolsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolListResponseArray> {
    const requestContextPromise = this.requestFactory.listExperimentProtocols(
      param.filterStatus,
      param.filterPrimaryMetricId,
      param.filterQuery,
      param.filterSubjectTypeId,
      param.pageLimit,
      param.pageOffset,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listExperimentProtocols(
            responseContext
          );
        });
    });
  }

  /**
   * List experiments. Returns a paginated list of experiments and their structured metadata for the organization. Supports filtering and pagination. Use Get experiment for variants, decision metrics, traffic exposure, and assignment configuration.
   * @param param The request object
   */
  public listExperiments(
    param: ExperimentsApiListExperimentsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsExperimentV2ListDTOArray> {
    const requestContextPromise = this.requestFactory.listExperiments(
      param.concludedSince,
      param.createdSince,
      param.pageLimit,
      param.pageOffset,
      param.protocolId,
      param.resultsUpdatedBefore,
      param.resultsUpdatedSince,
      param.search,
      param.sort,
      param.status,
      param.tags,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listExperiments(responseContext);
        });
    });
  }

  /**
   * List exposure SQL models. Returns a paginated list of the SQL models that experiment exposures are read from for the organization. Models maintained by Datadog are not included: they cannot be modified and cannot be used as an experiment's assignment source.
   * @param param The request object
   */
  public listExposureSQLModels(
    param: ExperimentsApiListExposureSQLModelsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsExposureSQLModelV2DTOArray> {
    const requestContextPromise = this.requestFactory.listExposureSQLModels(
      param.include,
      param.includeArchived,
      param.pageLimit,
      param.pageOffset,
      param.search,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listExposureSQLModels(responseContext);
        });
    });
  }

  /**
   * List the IDs and names of visible covered experiments, without metric results. Access checks apply before pagination and totals. A known archived holdout or one with no visible coverage returns an empty page.
   * @param param The request object
   */
  public listHoldoutExperiments(
    param: ExperimentsApiListHoldoutExperimentsRequest,
    options?: Configuration
  ): Promise<ExperimentsCoveredExperimentV2DTOArray> {
    const requestContextPromise = this.requestFactory.listHoldoutExperiments(
      param.holdoutId,
      param.pageOffset,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listHoldoutExperiments(responseContext);
        });
    });
  }

  /**
   * List non-archived holdouts that the caller can view. Access checks apply before pagination, so `meta.page.total` counts only visible matches. Pass filters as top-level query parameters, not as `filter[...]` parameters. Repeat a multi-value filter to match any of its values.
   * @param param The request object
   */
  public listHoldouts(
    param: ExperimentsApiListHoldoutsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsHoldoutV2DTOArray> {
    const requestContextPromise = this.requestFactory.listHoldouts(
      param.pageOffset,
      param.pageLimit,
      param.search,
      param.status,
      param.usesDatadogFeatureFlags,
      param.type,
      param.subjectTypeId,
      param.eligibleForExperimentId,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listHoldouts(responseContext);
        });
    });
  }

  /**
   * List metric collections for the organization. Collections are reusable ordered metric sets; attaching one to an experiment creates an independent snapshot.
   * @param param The request object
   */
  public listMetricCollections(
    param: ExperimentsApiListMetricCollectionsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsMetricCollectionV2DTOArray> {
    const requestContextPromise = this.requestFactory.listMetricCollections(
      param.include,
      param.pageLimit,
      param.pageOffset,
      param.search,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricCollections(responseContext);
        });
    });
  }

  /**
   * List metrics. Returns a paginated list of the experiment metrics defined for the organization.
   * @param param The request object
   */
  public listMetrics(
    param: ExperimentsApiListMetricsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsMetricV2DTOArray> {
    const requestContextPromise = this.requestFactory.listMetrics(
      param.include,
      param.pageLimit,
      param.pageOffset,
      param.search,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetrics(responseContext);
        });
    });
  }

  /**
   * List the known values of a metric SQL model property, most common first. Each value includes the `pipeline_column_suffix` that names its property breakout column in the warehouse: `aggregation_<AGGREGATION_SUFFIX>_<PROPERTY_SUFFIX>_<VALUE_SUFFIX>`. Values come from the last value discovery for the property.
   * @param param The request object
   */
  public listMetricSQLModelPropertyValues(
    param: ExperimentsApiListMetricSQLModelPropertyValuesRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricSQLModelPropertyValueV2DTOArray> {
    const requestContextPromise =
      this.requestFactory.listMetricSQLModelPropertyValues(
        param.metricSqlModelId,
        param.propertyId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricSQLModelPropertyValues(
            responseContext
          );
        });
    });
  }

  /**
   * List metric SQL models. Returns a paginated list of the SQL models that metrics are defined on for the organization.
   * @param param The request object
   */
  public listMetricSQLModels(
    param: ExperimentsApiListMetricSQLModelsRequest = {},
    options?: Configuration
  ): Promise<ExperimentsMetricSQLModelV2DTOArray> {
    const requestContextPromise = this.requestFactory.listMetricSQLModels(
      param.include,
      param.pageLimit,
      param.pageOffset,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricSQLModels(responseContext);
        });
    });
  }

  /**
   * List subject types. Returns a paginated list of the subject types defined for the organization.
   * @param param The request object
   */
  public listSubjectTypes(
    param: ExperimentsApiListSubjectTypesRequest = {},
    options?: Configuration
  ): Promise<ExperimentsSubjectTypeV2DTOArray> {
    const requestContextPromise = this.requestFactory.listSubjectTypes(
      param.include,
      param.pageLimit,
      param.pageOffset,
      param.search,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSubjectTypes(responseContext);
        });
    });
  }

  /**
   * Update a bandit. Omitted attributes, including omitted fields of `datadog_flag_configuration` and `bayesian_prior`, are unchanged. `variants`, `tags`, and `teams` replace the stored lists. Setting a nullable attribute to `null` clears it; `datadog_flag_configuration: null` takes a draft off its flag. What can change depends on the status. A draft can change anything. A running or paused bandit can change its name, description, refresh schedule, scheduled end, prior, fallback (send the current arms in `variants` with a different `is_fallback`), tags, and teams. A stopped or completed bandit can change only its tags and teams. Values that don't change can be sent again in any status. Setting `datadog_flag_configuration` or `variants` needs feature flag and environment read permissions and edit access to the flag. Validation can return several field errors at once: HTTP 400 if any is about invalid input, or 409 if all are status conflicts. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public patchBandit(
    param: ExperimentsApiPatchBanditRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditV2DTO> {
    const requestContextPromise = this.requestFactory.patchBandit(
      param.banditId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.patchBandit(responseContext);
        });
    });
  }

  /**
   * Update mutable experiment fields. State and protocol restrictions apply.
   *
   * **PATCH behavior**
   *
   * - Omitted fields stay unchanged, including fields inside `datadog_flag_configuration`.
   * - Supplied `tags`, `teams`, `related_links`, `decision_metrics`, and `variants` replace their stored lists.
   * - Validation can return several field errors before saving any changes. The response is HTTP 400 if any error
   *   concerns invalid input. It is HTTP 409 if all errors concern state or protocol conflicts.
   *
   * **Result refreshes**
   *
   * This endpoint does not start a pipeline run. `meta.needs_pipeline_refresh` states whether the edit requires a
   * run. When true, POST to `meta.refresh_endpoint` after finishing your edits. Its `full_refresh` query parameter
   * selects the run type.
   *
   * Keep refresh requirements across edits. A later false value does not clear an earlier requirement. Any
   * `full_refresh=true` requirement takes priority.
   *
   * After start, STATIC and STEPS exposure changes for warehouse experiments without a Datadog flag attempt to
   * recalculate stored results. Changes to decision metrics or the control variant also attempt recalculation when
   * results exist. If stored data is insufficient or recalculation fails, the edit stays saved and
   * `meta.needs_pipeline_refresh` is true.
   *
   * **Exposure rules**
   *
   * - Draft experiments can replace the full STATIC or STEPS plan through `traffic_exposure`.
   * - Warehouse steps start at `assignments_start_date` and can have different durations.
   * - Running warehouse experiments can replace step fractions, durations, and exposure mode. Retained variant
   *   weights cannot change through this API. You can send unchanged values again.
   * - After a warehouse experiment ends, configuration replacement supports only STATIC fraction changes.
   * - New Datadog plans have at most five steps. The first fraction must be positive. All steps except the last
   *   have equal durations. Durations exclude pauses.
   * - The last step has a null duration. Its fraction stays in effect until assignment ends.
   * - After start, use the experiment UI to change traffic exposure for experiments linked to a Datadog flag.
   *
   * **Metadata**
   *
   * `structured_metadata` updates fields by `field_key`. Use `freetext_value: ""` or `enum_values: []` to clear an
   * optional field. Omitted fields stay unchanged. A null or empty `structured_metadata` attribute makes no
   * change.
   *
   * **Flag changes**
   *
   * Before start, a Datadog update creates or edits the saved draft allocation. To add or replace a flag, send
   * `variants` and `traffic_exposure`. Inside `datadog_flag_configuration`, send `feature_flag_id`,
   * `environment_id`, `targeting_rules`, and `entry_point`. Use `targeting_rules: []` and `entry_point: null` when
   * unused.
   *
   * To replace a flag, also set `reset_on_feature_flag_change: true` inside that object. The server deletes the
   * old draft and creates a new one in the same transaction. The response includes a
   * `datadog_flag_configuration_reset` warning in `meta.warnings`.
   *
   * Set `datadog_flag_configuration: null` to delete the draft allocation. This also clears the experiment's flag
   * association, variants, assignment sources, and entry point. The experiment remains.
   *
   * Flag replacement and removal require a draft experiment without warehouse exposure. These actions do not
   * convert hybrid experiments.
   * @param param The request object
   */
  public patchExperiment(
    param: ExperimentsApiPatchExperimentRequest,
    options?: Configuration
  ): Promise<ExperimentsPatchExperimentV2Response> {
    const requestContextPromise = this.requestFactory.patchExperiment(
      param.experimentId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.patchExperiment(responseContext);
        });
    });
  }

  /**
   * Update the supplied fields of a draft protocol. Published protocols accept only name, description, and migration_metadata changes through PATCH. Use PUT to replace their settings. Archived protocols cannot be edited.
   *
   * Omitted fields keep their current values, including fields inside analysis_plan, exposure_schedule, and enforcement. Arrays replace the stored arrays. Supported null values clear fields; see the request schema. Use primary_metric_id to select the primary metric and default_duration_days to set the experiment analysis duration. Nested metric is_primary and analysis_plan.target_duration_days fields are rejected.
   * @param param The request object
   */
  public patchExperimentProtocol(
    param: ExperimentsApiPatchExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.patchExperimentProtocol(
      param.protocolId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.patchExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Update mutable fields on a subject type. Only the fields present in the body are changed. Any subject type can be updated, including the organization's default one, but the is_default flag itself is read-only here: which subject type is the default cannot be changed through this endpoint.
   * @param param The request object
   */
  public patchSubjectType(
    param: ExperimentsApiPatchSubjectTypeRequest,
    options?: Configuration
  ): Promise<ExperimentsSubjectTypeV2DTO> {
    const requestContextPromise = this.requestFactory.patchSubjectType(
      param.subjectTypeId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.patchSubjectType(responseContext);
        });
    });
  }

  /**
   * Pause a running bandit. Its targeting rule keeps serving the current traffic split, and refreshes stop changing the split until the bandit is resumed. Pausing a bandit that isn't running returns 409. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public pauseBandit(
    param: ExperimentsApiPauseBanditRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.pauseBandit(
      param.banditId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.pauseBandit(responseContext);
        });
    });
  }

  /**
   * Publish a valid draft protocol. The protocol must have a name and subject type. Supplied references and settings must be valid. An exposure schedule or targeting rules require an environment. Enabled limits require their values. Configurable template fields must have a value before they can be locked.
   *
   * Independent configuration errors are returned together in the JSON:API errors array with source.pointer values that identify the fields. Earlier request and reference checks can stop on the first error. A failed request leaves the protocol unchanged.
   * @param param The request object
   */
  public publishExperimentProtocol(
    param: ExperimentsApiPublishExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.publishExperimentProtocol(
      param.protocolId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.publishExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Start a refresh of a running bandit now, instead of waiting for its schedule. The refresh reads the bandit's latest data and saves new results. Outside warmup it also serves the traffic split it proposes, so it can change traffic. HTTP 202 confirms the refresh started, not that it finished. The response returns the refresh ID, which the bandit then reports as `latest_refresh`. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public refreshBandit(
    param: ExperimentsApiRefreshBanditRequest,
    options?: Configuration
  ): Promise<ExperimentsBanditRefreshV2DTO> {
    const requestContextPromise = this.requestFactory.refreshBandit(
      param.banditId,
      param.fullRefresh,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.refreshBandit(responseContext);
        });
    });
  }

  /**
   * Request a results refresh for one experiment. HTTP 202 confirms acceptance, not completed results. The response identifies the experiment and does not include a job ID. Read experiment results to check freshness. A request while a refresh is queued or running returns 409. After completion, another request can start another refresh.
   * @param param The request object
   */
  public refreshExperimentResults(
    param: ExperimentsApiRefreshExperimentResultsRequest,
    options?: Configuration
  ): Promise<ExperimentsRefreshExperimentResultsV2DTO> {
    const requestContextPromise = this.requestFactory.refreshExperimentResults(
      param.experimentId,
      param.fullRefresh,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.refreshExperimentResults(
            responseContext
          );
        });
    });
  }

  /**
   * Trigger a results refresh across the organization's active experiments. Returns the count of experiments whose refresh was triggered (meta.experiments_updated) plus a per-experiment breakdown of what happened to each (meta.results).
   * @param param The request object
   */
  public refreshExperimentResultsForOrg(
    param: ExperimentsApiRefreshExperimentResultsForOrgRequest = {},
    options?: Configuration
  ): Promise<ExperimentsRefreshExperimentResultsV2DTOArray> {
    const requestContextPromise =
      this.requestFactory.refreshExperimentResultsForOrg(
        param.fullRefresh,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.refreshExperimentResultsForOrg(
            responseContext
          );
        });
    });
  }

  /**
   * Queue an analysis run for the holdout's current phase. Requires holdout edit access. Acceptance (`202`) does not mean results are ready. A duplicate run or state conflict returns `409`. The organization concurrency limit returns `429`. A temporary pipeline outage or workflow timeout returns `503`. An unexpected failure returns `500`.
   * @param param The request object
   */
  public refreshHoldoutResults(
    param: ExperimentsApiRefreshHoldoutResultsRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutResultsRefreshV2DTO> {
    const requestContextPromise = this.requestFactory.refreshHoldoutResults(
      param.holdoutId,
      param.fullRefresh,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.refreshHoldoutResults(responseContext);
        });
    });
  }

  /**
   * Replace the template of a published protocol. Draft and archived protocols return 409. Send subject_type_id, all four required boolean settings, and metric_groups. Omitted optional template fields are cleared. Omitted enforcement keeps the existing locks.
   *
   * Use primary_metric_id to select the primary metric. Use default_duration_days to set target_duration_days on experiments created from the protocol. The nested metric is_primary and analysis_plan.target_duration_days fields are rejected. An unchanged GET response can be sent as the request body. Response-only fields are ignored.
   *
   * Independent configuration errors are returned together in the JSON:API errors array. Each error identifies the field in source.pointer. Earlier request and reference checks can stop on the first error. A failed request leaves the protocol unchanged. Changes apply to future experiments; existing experiments keep their settings.
   * @param param The request object
   */
  public replaceExperimentProtocol(
    param: ExperimentsApiReplaceExperimentProtocolRequest,
    options?: Configuration
  ): Promise<ExperimentsPublicProtocolResponse> {
    const requestContextPromise = this.requestFactory.replaceExperimentProtocol(
      param.protocolId,
      param.body,
      param.expectedUpdatedAt,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.replaceExperimentProtocol(
            responseContext
          );
        });
    });
  }

  /**
   * Resume a paused bandit, so refreshes change its traffic split again. Resuming a bandit that isn't paused returns 409. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public resumeBandit(
    param: ExperimentsApiResumeBanditRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.resumeBandit(
      param.banditId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.resumeBandit(responseContext);
        });
    });
  }

  /**
   * Make this subject type the organization's default. Experiment creation uses the default when the request names no subject type. Promoting one subject type demotes the previous default in the same transaction, so the organization always has exactly one. The call is idempotent: promoting the current default succeeds and changes nothing. There is no matching demote, because an organization cannot have no default; promote a different subject type instead.
   * @param param The request object
   */
  public setDefaultSubjectType(
    param: ExperimentsApiSetDefaultSubjectTypeRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.setDefaultSubjectType(
      param.subjectTypeId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.setDefaultSubjectType(responseContext);
        });
    });
  }

  /**
   * Start a draft bandit. Its targeting rule is published serving every arm equally, and each refresh then shifts traffic toward the arms that do best. The bandit starts exactly as it is configured; set it up with PATCH `/api/v2/experiments/bandits/{bandit_id}` first. It needs a flag, at least two arms, a subject type, a metric, and an exposure SQL model. The request is idempotent: a bandit that is already running still returns 204, so a retry after a timeout is safe. Stop is not idempotent. A start is blocked when the flag environment requires an approval or a pending change request touches the flag's targeting rules; retrying alone does not resolve an approval requirement. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public startBandit(
    param: ExperimentsApiStartBanditRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.startBandit(
      param.banditId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.startBandit(responseContext);
        });
    });
  }

  /**
   * Start an experiment. The experiment is started exactly as it is configured; this endpoint accepts no attributes, and a request body carrying any is rejected rather than ignored. Set the run window, duration, or variants with PATCH /api/v2/experiments/{experiment_id} before starting. An unconfigured draft returns HTTP 409. Configure either warehouse_exposure_configuration or datadog_flag_configuration, plus the required experiment fields, before starting. Start validation errors can include meta.configuration_pointer to identify a field on the experiment to correct. For a flag-backed experiment this enables the linked feature flag's environment, clears any stored variant override on it, and starts the allocation's rollout. The request is idempotent: an experiment that is already running or ready for a decision still returns 204, so a retry after a timeout is safe. One exception: an experiment scheduled to start is accepted only when it is backed by your own feature flag; a Datadog-flag experiment in that state returns 409 because its stored state and flag allocation disagree. Cancel and conclude are not idempotent and return 409 when repeated.
   * @param param The request object
   */
  public startExperiment(
    param: ExperimentsApiStartExperimentRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.startExperiment(
      param.experimentId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.startExperiment(responseContext);
        });
    });
  }

  /**
   * Stop a running or paused bandit. From then on its targeting rule serves `served_variant_key` to everyone, overriding any configured fallback, and the bandit stops refreshing. `served_variant_key` can be any of the flag's variants. Stopping can't be reversed and is not idempotent: stopping a bandit that has already stopped or completed returns 409. Bandits must be enabled for the organization.
   * @param param The request object
   */
  public stopBandit(
    param: ExperimentsApiStopBanditRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.stopBandit(
      param.banditId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.stopBandit(responseContext);
        });
    });
  }

  /**
   * Unarchive an exposure SQL model. Restores an archived model to the default list.
   * @param param The request object
   */
  public unarchiveExposureSQLModel(
    param: ExperimentsApiUnarchiveExposureSQLModelRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.unarchiveExposureSQLModel(
      param.exposureSqlModelId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.unarchiveExposureSQLModel(
            responseContext
          );
        });
    });
  }

  /**
   * Update selected statistical analysis settings. Omitted attributes remain unchanged and nullable attributes can be cleared with null. Protocol-locked settings cannot be changed.
   * @param param The request object
   */
  public updateExperimentAnalysisPlanAttributes(
    param: ExperimentsApiUpdateExperimentAnalysisPlanAttributesRequest,
    options?: Configuration
  ): Promise<ExperimentsAnalysisPlanV2MutationResponse> {
    const requestContextPromise =
      this.requestFactory.updateExperimentAnalysisPlanAttributes(
        param.experimentId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateExperimentAnalysisPlanAttributes(
            responseContext
          );
        });
    });
  }

  /**
   * Set the holdout evaluation order on a draft experiment. Supply every active managed selective holdout once in `data.attributes.holdout_ids` on an `experiment-holdout-orders` resource without attaching or detaching holdouts. The caller needs view and edit access to the experiment and edit access to the affected holdouts. Returns visible memberships in their actual evaluation positions without renumbering after filtering.
   * @param param The request object
   */
  public updateExperimentHoldoutOrder(
    param: ExperimentsApiUpdateExperimentHoldoutOrderRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentHoldoutV2DTOArray> {
    const requestContextPromise =
      this.requestFactory.updateExperimentHoldoutOrder(
        param.experimentId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateExperimentHoldoutOrder(
            responseContext
          );
        });
    });
  }

  /**
   * Update a non-decision metric group. Omitted attributes are unchanged; a supplied metrics array is the complete ordered replacement. Decision groups remain managed through the experiment resource. This operation does not synchronously recompute results.
   * @param param The request object
   */
  public updateExperimentMetricGroup(
    param: ExperimentsApiUpdateExperimentMetricGroupRequest,
    options?: Configuration
  ): Promise<ExperimentsExperimentMetricGroupMutationV2> {
    const requestContextPromise =
      this.requestFactory.updateExperimentMetricGroup(
        param.experimentId,
        param.metricGroupId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateExperimentMetricGroup(
            responseContext
          );
        });
    });
  }

  /**
   * Replace an exposure SQL model. This is a full replacement and is destructive: any subject type or property not present in the body is deleted, and properties are matched on name, column_name and column_type together, so changing one of those replaces the property rather than editing it. Send the complete set you want to keep. Anything removed is listed under meta.removed_subject_type_ids and meta.removed_property_names in the response. The warehouse connection is not settable and is left as stored.
   * @param param The request object
   */
  public updateExposureSQLModel(
    param: ExperimentsApiUpdateExposureSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsUpdateExposureSQLModelV2Response> {
    const requestContextPromise = this.requestFactory.updateExposureSQLModel(
      param.exposureSqlModelId,
      param.body,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateExposureSQLModel(responseContext);
        });
    });
  }

  /**
   * Change `name`, `decision_metrics`, `additional_metric_groups`, or `split_by_properties` atomically.
   * Omitted values do not change. A supplied list replaces its contents. Metrics and split properties use the
   * same entries as create. `data.id` must match `holdout_id`. Use the analysis-plan resource
   * to change statistical settings.
   *
   * A successful `200` includes `meta.needs_pipeline_refresh`. If true, POST to `meta.refresh_endpoint`
   * after the edits. PATCH does not start a run. A name-only change neither requests a run nor clears a refresh
   * needed by an earlier edit. A server error can mean the change was saved. Use GET before you retry the write.
   * @param param The request object
   */
  public updateHoldout(
    param: ExperimentsApiUpdateHoldoutRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutV2MutationResponse> {
    const requestContextPromise = this.requestFactory.updateHoldout(
      param.holdoutId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateHoldout(responseContext);
        });
    });
  }

  /**
   * Update both phases in one transaction. Send at least one setting as `data.attributes` of an `analysis-plans`
   * resource. Omitted settings do not change. The same settings are accepted in `analysis_plan` on holdout creation:
   *
   * - `confidence_interval_method`: `Sequential`, `FixedSample`, `Bayesian`, or `SequentialFixedHybrid`.
   * - `confidence_level`: greater than 0.5 and less than 1.
   * - `is_cuped_enabled` and `is_multiple_testing_correction_enabled`: set to `true` or `false`.
   * - `preferential_bonferroni_primary_metric_weight`: greater than 0 and less than 1.
   * - `bayesian_prior`: an object with positive `standard_deviation`. Omit `degrees_of_freedom` or set it to null
   *   for a normal prior; supply a value from 3 through 50 for a Student's t prior.
   *
   * Neither `futility_config` nor `count_distinct_strategy` is exposed by the holdout plan.
   * On `200`, `meta.needs_pipeline_refresh` indicates whether this edit needs a pipeline run.
   * If true, POST to `meta.refresh_endpoint` after the edits. The operation does not start the run.
   * A server error can mean the change was saved. Use GET before you retry the write.
   * @param param The request object
   */
  public updateHoldoutAnalysisPlan(
    param: ExperimentsApiUpdateHoldoutAnalysisPlanRequest,
    options?: Configuration
  ): Promise<ExperimentsHoldoutAnalysisPlanV2MutationResponse> {
    const requestContextPromise = this.requestFactory.updateHoldoutAnalysisPlan(
      param.holdoutId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateHoldoutAnalysisPlan(
            responseContext
          );
        });
    });
  }

  /**
   * Update a metric. Certified metrics are read-only through this endpoint. This is a partial update: every attribute is optional and an omitted attribute keeps its stored value, so a body carrying only the fields being changed is enough. `guardrail_cutoff_threshold` is nullable -- send null to clear it, omit it to leave it alone. Omitting the aggregation leaves the metric's definition untouched; supplying one replaces it wholesale, and the metric's type is re-derived from the shape supplied. Property filters use property_id or measure_id UUIDs from the aggregation's data source. Attributes that are computed rather than stored (short_id, metric_type, certified_at, experiment_count, created_at, updated_at) are rejected rather than ignored, so a body copied from GET must have them removed. The is_certified attribute is rejected. Certification cannot be changed through this endpoint.
   * @param param The request object
   */
  public updateMetric(
    param: ExperimentsApiUpdateMetricRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricV2DTO> {
    const requestContextPromise = this.requestFactory.updateMetric(
      param.metricId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateMetric(responseContext);
        });
    });
  }

  /**
   * Update metric collection.
   * @param param The request object
   */
  public updateMetricCollection(
    param: ExperimentsApiUpdateMetricCollectionRequest,
    options?: Configuration
  ): Promise<ExperimentsMetricCollectionV2DTO> {
    const requestContextPromise = this.requestFactory.updateMetricCollection(
      param.metricCollectionId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateMetricCollection(responseContext);
        });
    });
  }

  /**
   * Replace a metric SQL model. This is a destructive full replace: subject types, customer-defined measures, and properties absent from the body are deleted, so send the complete set. Properties are matched by name; changing a property's column, type, or description preserves its ID. column_type is required for every measure and property. Removing a measure or property that an active metric references returns 409 Conflict. Server-generated IDs returned by GET are read-only and can be left in a replayed body. The response reports removals in meta.deleted_subject_types, meta.deleted_measures, and meta.deleted_properties. Certification is read-only. Certified models cannot be replaced through this endpoint.
   * @param param The request object
   */
  public updateMetricSQLModel(
    param: ExperimentsApiUpdateMetricSQLModelRequest,
    options?: Configuration
  ): Promise<ExperimentsUpdateMetricSQLModelV2Response> {
    const requestContextPromise = this.requestFactory.updateMetricSQLModel(
      param.metricSqlModelId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateMetricSQLModel(responseContext);
        });
    });
  }
}
