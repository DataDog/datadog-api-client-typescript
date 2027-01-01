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
  HttpFile,
} from "../../datadog-api-client-common/http/http";

import FormData from "form-data";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";
import { Int64Input } from "../../datadog-api-client-common/util";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { GpuBenchmarkConnectionTestRequest } from "../models/GpuBenchmarkConnectionTestRequest";
import { GpuBenchmarkConnectionTestResponse } from "../models/GpuBenchmarkConnectionTestResponse";
import { GpuBenchmarkCreateRequest } from "../models/GpuBenchmarkCreateRequest";
import { GpuBenchmarkDatasetCompleteRequest } from "../models/GpuBenchmarkDatasetCompleteRequest";
import { GpuBenchmarkDatasetCreateRequest } from "../models/GpuBenchmarkDatasetCreateRequest";
import { GpuBenchmarkDatasetPartResponse } from "../models/GpuBenchmarkDatasetPartResponse";
import { GpuBenchmarkDatasetResponse } from "../models/GpuBenchmarkDatasetResponse";
import { GpuBenchmarkDatasetsResponse } from "../models/GpuBenchmarkDatasetsResponse";
import { GpuBenchmarkDeploymentSource } from "../models/GpuBenchmarkDeploymentSource";
import { GpuBenchmarkDeploymentTagKey } from "../models/GpuBenchmarkDeploymentTagKey";
import { GpuBenchmarkEndpointConfigRequest } from "../models/GpuBenchmarkEndpointConfigRequest";
import { GpuBenchmarkResponse } from "../models/GpuBenchmarkResponse";
import { GpuBenchmarkRunComparisonResponse } from "../models/GpuBenchmarkRunComparisonResponse";
import { GpuBenchmarkRunResponse } from "../models/GpuBenchmarkRunResponse";
import { GpuBenchmarkRunsResponse } from "../models/GpuBenchmarkRunsResponse";
import { GpuBenchmarksResponse } from "../models/GpuBenchmarksResponse";
import { GpuBenchmarkSweepComparisonResponse } from "../models/GpuBenchmarkSweepComparisonResponse";
import { GpuBenchmarkSweepCreateRequest } from "../models/GpuBenchmarkSweepCreateRequest";
import { GpuBenchmarkSweepResponse } from "../models/GpuBenchmarkSweepResponse";
import { GpuBenchmarkSweepsResponse } from "../models/GpuBenchmarkSweepsResponse";
import { GpuBenchmarkUpdateRequest } from "../models/GpuBenchmarkUpdateRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class GPUBenchmarksApiRequestFactory extends BaseAPIRequestFactory {
  public async cancelGPUBenchmarkRun(
    runId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'cancelGPUBenchmarkRun'");
    if (!_config.unstableOperations["v2.cancelGPUBenchmarkRun"]) {
      throw new Error("Unstable operation 'cancelGPUBenchmarkRun' is disabled");
    }

    // verify required parameter 'runId' is not null or undefined
    if (runId === null || runId === undefined) {
      throw new RequiredError("runId", "cancelGPUBenchmarkRun");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/runs/{run_id}/cancel".replace(
      "{run_id}",
      encodeURIComponent(String(runId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.cancelGPUBenchmarkRun")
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

  public async cancelGPUBenchmarkSweep(
    sweepId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'cancelGPUBenchmarkSweep'");
    if (!_config.unstableOperations["v2.cancelGPUBenchmarkSweep"]) {
      throw new Error(
        "Unstable operation 'cancelGPUBenchmarkSweep' is disabled"
      );
    }

    // verify required parameter 'sweepId' is not null or undefined
    if (sweepId === null || sweepId === undefined) {
      throw new RequiredError("sweepId", "cancelGPUBenchmarkSweep");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/sweeps/{sweep_id}/cancel".replace(
        "{sweep_id}",
        encodeURIComponent(String(sweepId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.cancelGPUBenchmarkSweep")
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

  public async compareGPUBenchmarkRun(
    runId: string,
    _with?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'compareGPUBenchmarkRun'");
    if (!_config.unstableOperations["v2.compareGPUBenchmarkRun"]) {
      throw new Error(
        "Unstable operation 'compareGPUBenchmarkRun' is disabled"
      );
    }

    // verify required parameter 'runId' is not null or undefined
    if (runId === null || runId === undefined) {
      throw new RequiredError("runId", "compareGPUBenchmarkRun");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/runs/{run_id}/compare".replace(
      "{run_id}",
      encodeURIComponent(String(runId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.compareGPUBenchmarkRun")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (_with !== undefined) {
      requestContext.setQueryParam(
        "with",
        ObjectSerializer.serialize(_with, "string", "uuid"),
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

  public async compareGPUBenchmarkSweep(
    sweepId: string,
    _with?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'compareGPUBenchmarkSweep'");
    if (!_config.unstableOperations["v2.compareGPUBenchmarkSweep"]) {
      throw new Error(
        "Unstable operation 'compareGPUBenchmarkSweep' is disabled"
      );
    }

    // verify required parameter 'sweepId' is not null or undefined
    if (sweepId === null || sweepId === undefined) {
      throw new RequiredError("sweepId", "compareGPUBenchmarkSweep");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/sweeps/{sweep_id}/compare".replace(
        "{sweep_id}",
        encodeURIComponent(String(sweepId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.compareGPUBenchmarkSweep")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (_with !== undefined) {
      requestContext.setQueryParam(
        "with",
        ObjectSerializer.serialize(_with, "string", "uuid"),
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

  public async completeGPUBenchmarkDataset(
    datasetId: string,
    body: GpuBenchmarkDatasetCompleteRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'completeGPUBenchmarkDataset'");
    if (!_config.unstableOperations["v2.completeGPUBenchmarkDataset"]) {
      throw new Error(
        "Unstable operation 'completeGPUBenchmarkDataset' is disabled"
      );
    }

    // verify required parameter 'datasetId' is not null or undefined
    if (datasetId === null || datasetId === undefined) {
      throw new RequiredError("datasetId", "completeGPUBenchmarkDataset");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "completeGPUBenchmarkDataset");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/datasets/{dataset_id}/complete".replace(
        "{dataset_id}",
        encodeURIComponent(String(datasetId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.completeGPUBenchmarkDataset")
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
        "GpuBenchmarkDatasetCompleteRequest",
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

  public async createGPUBenchmark(
    body: GpuBenchmarkCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createGPUBenchmark'");
    if (!_config.unstableOperations["v2.createGPUBenchmark"]) {
      throw new Error("Unstable operation 'createGPUBenchmark' is disabled");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createGPUBenchmark");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.createGPUBenchmark")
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
      ObjectSerializer.serialize(body, "GpuBenchmarkCreateRequest", ""),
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

  public async createGPUBenchmarkDataset(
    body: GpuBenchmarkDatasetCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createGPUBenchmarkDataset'");
    if (!_config.unstableOperations["v2.createGPUBenchmarkDataset"]) {
      throw new Error(
        "Unstable operation 'createGPUBenchmarkDataset' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createGPUBenchmarkDataset");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/datasets";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.createGPUBenchmarkDataset")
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
      ObjectSerializer.serialize(body, "GpuBenchmarkDatasetCreateRequest", ""),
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

  public async createGPUBenchmarkRun(
    benchmarkId: string,
    idempotencyKey?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createGPUBenchmarkRun'");
    if (!_config.unstableOperations["v2.createGPUBenchmarkRun"]) {
      throw new Error("Unstable operation 'createGPUBenchmarkRun' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "createGPUBenchmarkRun");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}/runs".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.createGPUBenchmarkRun")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Header Params
    if (idempotencyKey !== undefined) {
      requestContext.setHeaderParam(
        "Idempotency-Key",
        ObjectSerializer.serialize(idempotencyKey, "string", "")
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

  public async createGPUBenchmarkSweep(
    benchmarkId: string,
    body: GpuBenchmarkSweepCreateRequest,
    idempotencyKey?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createGPUBenchmarkSweep'");
    if (!_config.unstableOperations["v2.createGPUBenchmarkSweep"]) {
      throw new Error(
        "Unstable operation 'createGPUBenchmarkSweep' is disabled"
      );
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "createGPUBenchmarkSweep");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createGPUBenchmarkSweep");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}/sweeps".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.createGPUBenchmarkSweep")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Header Params
    if (idempotencyKey !== undefined) {
      requestContext.setHeaderParam(
        "Idempotency-Key",
        ObjectSerializer.serialize(idempotencyKey, "string", "")
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "GpuBenchmarkSweepCreateRequest", ""),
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

  public async declareGPUBenchmarkRunEndpointConfig(
    runId: string,
    body: GpuBenchmarkEndpointConfigRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'declareGPUBenchmarkRunEndpointConfig'"
    );
    if (
      !_config.unstableOperations["v2.declareGPUBenchmarkRunEndpointConfig"]
    ) {
      throw new Error(
        "Unstable operation 'declareGPUBenchmarkRunEndpointConfig' is disabled"
      );
    }

    // verify required parameter 'runId' is not null or undefined
    if (runId === null || runId === undefined) {
      throw new RequiredError("runId", "declareGPUBenchmarkRunEndpointConfig");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "declareGPUBenchmarkRunEndpointConfig");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/runs/{run_id}/endpoint_config".replace(
        "{run_id}",
        encodeURIComponent(String(runId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.declareGPUBenchmarkRunEndpointConfig")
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
      ObjectSerializer.serialize(body, "GpuBenchmarkEndpointConfigRequest", ""),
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

  public async deleteGPUBenchmark(
    benchmarkId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteGPUBenchmark'");
    if (!_config.unstableOperations["v2.deleteGPUBenchmark"]) {
      throw new Error("Unstable operation 'deleteGPUBenchmark' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "deleteGPUBenchmark");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.deleteGPUBenchmark")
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

  public async deleteGPUBenchmarkDataset(
    datasetId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteGPUBenchmarkDataset'");
    if (!_config.unstableOperations["v2.deleteGPUBenchmarkDataset"]) {
      throw new Error(
        "Unstable operation 'deleteGPUBenchmarkDataset' is disabled"
      );
    }

    // verify required parameter 'datasetId' is not null or undefined
    if (datasetId === null || datasetId === undefined) {
      throw new RequiredError("datasetId", "deleteGPUBenchmarkDataset");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/datasets/{dataset_id}".replace(
      "{dataset_id}",
      encodeURIComponent(String(datasetId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.deleteGPUBenchmarkDataset")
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

  public async getGPUBenchmark(
    benchmarkId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getGPUBenchmark'");
    if (!_config.unstableOperations["v2.getGPUBenchmark"]) {
      throw new Error("Unstable operation 'getGPUBenchmark' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "getGPUBenchmark");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.getGPUBenchmark")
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

  public async getGPUBenchmarkDataset(
    datasetId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getGPUBenchmarkDataset'");
    if (!_config.unstableOperations["v2.getGPUBenchmarkDataset"]) {
      throw new Error(
        "Unstable operation 'getGPUBenchmarkDataset' is disabled"
      );
    }

    // verify required parameter 'datasetId' is not null or undefined
    if (datasetId === null || datasetId === undefined) {
      throw new RequiredError("datasetId", "getGPUBenchmarkDataset");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/datasets/{dataset_id}".replace(
      "{dataset_id}",
      encodeURIComponent(String(datasetId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.getGPUBenchmarkDataset")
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

  public async getGPUBenchmarkRun(
    runId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getGPUBenchmarkRun'");
    if (!_config.unstableOperations["v2.getGPUBenchmarkRun"]) {
      throw new Error("Unstable operation 'getGPUBenchmarkRun' is disabled");
    }

    // verify required parameter 'runId' is not null or undefined
    if (runId === null || runId === undefined) {
      throw new RequiredError("runId", "getGPUBenchmarkRun");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/runs/{run_id}".replace(
      "{run_id}",
      encodeURIComponent(String(runId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.getGPUBenchmarkRun")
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

  public async getGPUBenchmarkSweep(
    sweepId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getGPUBenchmarkSweep'");
    if (!_config.unstableOperations["v2.getGPUBenchmarkSweep"]) {
      throw new Error("Unstable operation 'getGPUBenchmarkSweep' is disabled");
    }

    // verify required parameter 'sweepId' is not null or undefined
    if (sweepId === null || sweepId === undefined) {
      throw new RequiredError("sweepId", "getGPUBenchmarkSweep");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/sweeps/{sweep_id}".replace(
      "{sweep_id}",
      encodeURIComponent(String(sweepId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.getGPUBenchmarkSweep")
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

  public async importGPUBenchmarkRun(
    benchmarkId: string,
    file?: HttpFile,
    utcOffset?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'importGPUBenchmarkRun'");
    if (!_config.unstableOperations["v2.importGPUBenchmarkRun"]) {
      throw new Error("Unstable operation 'importGPUBenchmarkRun' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "importGPUBenchmarkRun");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/{benchmark_id}/runs/import".replace(
        "{benchmark_id}",
        encodeURIComponent(String(benchmarkId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.importGPUBenchmarkRun")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Form Params
    const localVarFormParams = new FormData();
    if (file !== undefined) {
      // TODO: replace .append with .set
      localVarFormParams.append("file", file.data, file.name);
    }
    if (utcOffset !== undefined) {
      // TODO: replace .append with .set
      localVarFormParams.append("utc_offset", utcOffset as any);
    }
    requestContext.setBody(localVarFormParams);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listGPUBenchmarkDatasets(
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listGPUBenchmarkDatasets'");
    if (!_config.unstableOperations["v2.listGPUBenchmarkDatasets"]) {
      throw new Error(
        "Unstable operation 'listGPUBenchmarkDatasets' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/datasets";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.listGPUBenchmarkDatasets")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listGPUBenchmarkRuns(
    benchmarkId: string,
    filterSweepId?: string,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listGPUBenchmarkRuns'");
    if (!_config.unstableOperations["v2.listGPUBenchmarkRuns"]) {
      throw new Error("Unstable operation 'listGPUBenchmarkRuns' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "listGPUBenchmarkRuns");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}/runs".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.listGPUBenchmarkRuns")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterSweepId !== undefined) {
      requestContext.setQueryParam(
        "filter[sweep_id]",
        ObjectSerializer.serialize(filterSweepId, "string", "uuid"),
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listGPUBenchmarks(
    filterName?: string,
    filterDeploymentSource?: GpuBenchmarkDeploymentSource,
    filterDeploymentTagKey?: GpuBenchmarkDeploymentTagKey,
    filterDeploymentName?: string,
    filterDeploymentEnv?: string,
    filterDeploymentNamespace?: string,
    filterDeploymentDatacenter?: string,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listGPUBenchmarks'");
    if (!_config.unstableOperations["v2.listGPUBenchmarks"]) {
      throw new Error("Unstable operation 'listGPUBenchmarks' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.listGPUBenchmarks")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterName !== undefined) {
      requestContext.setQueryParam(
        "filter[name]",
        ObjectSerializer.serialize(filterName, "string", ""),
        ""
      );
    }
    if (filterDeploymentSource !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.source]",
        ObjectSerializer.serialize(
          filterDeploymentSource,
          "GpuBenchmarkDeploymentSource",
          ""
        ),
        ""
      );
    }
    if (filterDeploymentTagKey !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.tag_key]",
        ObjectSerializer.serialize(
          filterDeploymentTagKey,
          "GpuBenchmarkDeploymentTagKey",
          ""
        ),
        ""
      );
    }
    if (filterDeploymentName !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.name]",
        ObjectSerializer.serialize(filterDeploymentName, "string", ""),
        ""
      );
    }
    if (filterDeploymentEnv !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.env]",
        ObjectSerializer.serialize(filterDeploymentEnv, "string", ""),
        ""
      );
    }
    if (filterDeploymentNamespace !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.namespace]",
        ObjectSerializer.serialize(filterDeploymentNamespace, "string", ""),
        ""
      );
    }
    if (filterDeploymentDatacenter !== undefined) {
      requestContext.setQueryParam(
        "filter[deployment.datacenter]",
        ObjectSerializer.serialize(filterDeploymentDatacenter, "string", ""),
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listGPUBenchmarkSweeps(
    benchmarkId: string,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listGPUBenchmarkSweeps'");
    if (!_config.unstableOperations["v2.listGPUBenchmarkSweeps"]) {
      throw new Error(
        "Unstable operation 'listGPUBenchmarkSweeps' is disabled"
      );
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "listGPUBenchmarkSweeps");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}/sweeps".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.listGPUBenchmarkSweeps")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async testGPUBenchmarkConnection(
    body: GpuBenchmarkConnectionTestRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'testGPUBenchmarkConnection'");
    if (!_config.unstableOperations["v2.testGPUBenchmarkConnection"]) {
      throw new Error(
        "Unstable operation 'testGPUBenchmarkConnection' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "testGPUBenchmarkConnection");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/test-connection";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.testGPUBenchmarkConnection")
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
      ObjectSerializer.serialize(body, "GpuBenchmarkConnectionTestRequest", ""),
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

  public async updateGPUBenchmark(
    benchmarkId: string,
    body: GpuBenchmarkUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateGPUBenchmark'");
    if (!_config.unstableOperations["v2.updateGPUBenchmark"]) {
      throw new Error("Unstable operation 'updateGPUBenchmark' is disabled");
    }

    // verify required parameter 'benchmarkId' is not null or undefined
    if (benchmarkId === null || benchmarkId === undefined) {
      throw new RequiredError("benchmarkId", "updateGPUBenchmark");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateGPUBenchmark");
    }

    // Path Params
    const localVarPath = "/api/v2/gpu/benchmarks/{benchmark_id}".replace(
      "{benchmark_id}",
      encodeURIComponent(String(benchmarkId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.updateGPUBenchmark")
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
      ObjectSerializer.serialize(body, "GpuBenchmarkUpdateRequest", ""),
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

  public async uploadGPUBenchmarkDatasetPart(
    datasetId: string,
    part: Int64Input,
    file: HttpFile,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'uploadGPUBenchmarkDatasetPart'");
    if (!_config.unstableOperations["v2.uploadGPUBenchmarkDatasetPart"]) {
      throw new Error(
        "Unstable operation 'uploadGPUBenchmarkDatasetPart' is disabled"
      );
    }

    // verify required parameter 'datasetId' is not null or undefined
    if (datasetId === null || datasetId === undefined) {
      throw new RequiredError("datasetId", "uploadGPUBenchmarkDatasetPart");
    }

    // verify required parameter 'part' is not null or undefined
    if (part === null || part === undefined) {
      throw new RequiredError("part", "uploadGPUBenchmarkDatasetPart");
    }

    // verify required parameter 'file' is not null or undefined
    if (file === null || file === undefined) {
      throw new RequiredError("file", "uploadGPUBenchmarkDatasetPart");
    }

    // Path Params
    const localVarPath =
      "/api/v2/gpu/benchmarks/datasets/{dataset_id}/parts/{part}"
        .replace("{dataset_id}", encodeURIComponent(String(datasetId)))
        .replace("{part}", encodeURIComponent(String(part)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.GPUBenchmarksApi.uploadGPUBenchmarkDatasetPart")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Form Params
    const localVarFormParams = new FormData();
    if (file !== undefined) {
      // TODO: replace .append with .set
      localVarFormParams.append("file", file.data, file.name);
    }
    requestContext.setBody(localVarFormParams);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class GPUBenchmarksApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to cancelGPUBenchmarkRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelGPUBenchmarkRun(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (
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
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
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
   * @params response Response returned by the server for a request to cancelGPUBenchmarkSweep
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelGPUBenchmarkSweep(
    response: ResponseContext
  ): Promise<GpuBenchmarkSweepResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (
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
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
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
   * @params response Response returned by the server for a request to compareGPUBenchmarkRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async compareGPUBenchmarkRun(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunComparisonResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkRunComparisonResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkRunComparisonResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkRunComparisonResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkRunComparisonResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkRunComparisonResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkRunComparisonResponse;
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
   * @params response Response returned by the server for a request to compareGPUBenchmarkSweep
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async compareGPUBenchmarkSweep(
    response: ResponseContext
  ): Promise<GpuBenchmarkSweepComparisonResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkSweepComparisonResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkSweepComparisonResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkSweepComparisonResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkSweepComparisonResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkSweepComparisonResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkSweepComparisonResponse;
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
   * @params response Response returned by the server for a request to completeGPUBenchmarkDataset
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async completeGPUBenchmarkDataset(
    response: ResponseContext
  ): Promise<GpuBenchmarkDatasetResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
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
   * @params response Response returned by the server for a request to createGPUBenchmark
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createGPUBenchmark(
    response: ResponseContext
  ): Promise<GpuBenchmarkResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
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
   * @params response Response returned by the server for a request to createGPUBenchmarkDataset
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createGPUBenchmarkDataset(
    response: ResponseContext
  ): Promise<GpuBenchmarkDatasetResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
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
   * @params response Response returned by the server for a request to createGPUBenchmarkRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createGPUBenchmarkRun(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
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
   * @params response Response returned by the server for a request to createGPUBenchmarkSweep
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createGPUBenchmarkSweep(
    response: ResponseContext
  ): Promise<GpuBenchmarkSweepResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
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
   * @params response Response returned by the server for a request to declareGPUBenchmarkRunEndpointConfig
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async declareGPUBenchmarkRunEndpointConfig(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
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
   * @params response Response returned by the server for a request to deleteGPUBenchmark
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteGPUBenchmark(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (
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
   * @params response Response returned by the server for a request to deleteGPUBenchmarkDataset
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteGPUBenchmarkDataset(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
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
   * @params response Response returned by the server for a request to getGPUBenchmark
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getGPUBenchmark(
    response: ResponseContext
  ): Promise<GpuBenchmarkResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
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
   * @params response Response returned by the server for a request to getGPUBenchmarkDataset
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getGPUBenchmarkDataset(
    response: ResponseContext
  ): Promise<GpuBenchmarkDatasetResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
      return body;
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkDatasetResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetResponse;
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
   * @params response Response returned by the server for a request to getGPUBenchmarkRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getGPUBenchmarkRun(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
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
   * @params response Response returned by the server for a request to getGPUBenchmarkSweep
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getGPUBenchmarkSweep(
    response: ResponseContext
  ): Promise<GpuBenchmarkSweepResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkSweepResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepResponse;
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
   * @params response Response returned by the server for a request to importGPUBenchmarkRun
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async importGPUBenchmarkRun(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 413 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkRunResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunResponse;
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
   * @params response Response returned by the server for a request to listGPUBenchmarkDatasets
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listGPUBenchmarkDatasets(
    response: ResponseContext
  ): Promise<GpuBenchmarkDatasetsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkDatasetsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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
      const body: GpuBenchmarkDatasetsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkDatasetsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkDatasetsResponse;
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
   * @params response Response returned by the server for a request to listGPUBenchmarkRuns
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listGPUBenchmarkRuns(
    response: ResponseContext
  ): Promise<GpuBenchmarkRunsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkRunsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkRunsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkRunsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkRunsResponse;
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
   * @params response Response returned by the server for a request to listGPUBenchmarks
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listGPUBenchmarks(
    response: ResponseContext
  ): Promise<GpuBenchmarksResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarksResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarksResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarksResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarksResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarksResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarksResponse;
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
   * @params response Response returned by the server for a request to listGPUBenchmarkSweeps
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listGPUBenchmarkSweeps(
    response: ResponseContext
  ): Promise<GpuBenchmarkSweepsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkSweepsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkSweepsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkSweepsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkSweepsResponse;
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
   * @params response Response returned by the server for a request to testGPUBenchmarkConnection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async testGPUBenchmarkConnection(
    response: ResponseContext
  ): Promise<GpuBenchmarkConnectionTestResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkConnectionTestResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkConnectionTestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkConnectionTestResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkConnectionTestResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkConnectionTestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkConnectionTestResponse;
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
   * @params response Response returned by the server for a request to updateGPUBenchmark
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateGPUBenchmark(
    response: ResponseContext
  ): Promise<GpuBenchmarkResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GpuBenchmarkResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GpuBenchmarkResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GpuBenchmarkResponse;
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
   * @params response Response returned by the server for a request to uploadGPUBenchmarkDatasetPart
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async uploadGPUBenchmarkDatasetPart(
    response: ResponseContext
  ): Promise<GpuBenchmarkDatasetPartResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GpuBenchmarkDatasetPartResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkDatasetPartResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkDatasetPartResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 413 ||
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
      const body: GpuBenchmarkDatasetPartResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "GpuBenchmarkDatasetPartResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as GpuBenchmarkDatasetPartResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface GPUBenchmarksApiCancelGPUBenchmarkRunRequest {
  /**
   * ID of the run.
   * @type string
   */
  runId: string;
}

export interface GPUBenchmarksApiCancelGPUBenchmarkSweepRequest {
  /**
   * ID of the sweep.
   * @type string
   */
  sweepId: string;
}

export interface GPUBenchmarksApiCompareGPUBenchmarkRunRequest {
  /**
   * ID of the run.
   * @type string
   */
  runId: string;
  /**
   * The run to compare with.
   * @type string
   */
  _with?: string;
}

export interface GPUBenchmarksApiCompareGPUBenchmarkSweepRequest {
  /**
   * ID of the sweep.
   * @type string
   */
  sweepId: string;
  /**
   * The sweep to compare with.
   * @type string
   */
  _with?: string;
}

export interface GPUBenchmarksApiCompleteGPUBenchmarkDatasetRequest {
  /**
   * The dataset ID.
   * @type string
   */
  datasetId: string;
  /**
   * @type GpuBenchmarkDatasetCompleteRequest
   */
  body: GpuBenchmarkDatasetCompleteRequest;
}

export interface GPUBenchmarksApiCreateGPUBenchmarkRequest {
  /**
   * @type GpuBenchmarkCreateRequest
   */
  body: GpuBenchmarkCreateRequest;
}

export interface GPUBenchmarksApiCreateGPUBenchmarkDatasetRequest {
  /**
   * @type GpuBenchmarkDatasetCreateRequest
   */
  body: GpuBenchmarkDatasetCreateRequest;
}

export interface GPUBenchmarksApiCreateGPUBenchmarkRunRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * A request with the same key as an earlier one for this benchmark returns the outcome of that request instead of starting another.
   * @type string
   */
  idempotencyKey?: string;
}

export interface GPUBenchmarksApiCreateGPUBenchmarkSweepRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * @type GpuBenchmarkSweepCreateRequest
   */
  body: GpuBenchmarkSweepCreateRequest;
  /**
   * A request with the same key as an earlier one for this benchmark returns the outcome of that request instead of starting another.
   * @type string
   */
  idempotencyKey?: string;
}

export interface GPUBenchmarksApiDeclareGPUBenchmarkRunEndpointConfigRequest {
  /**
   * ID of the run.
   * @type string
   */
  runId: string;
  /**
   * @type GpuBenchmarkEndpointConfigRequest
   */
  body: GpuBenchmarkEndpointConfigRequest;
}

export interface GPUBenchmarksApiDeleteGPUBenchmarkRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
}

export interface GPUBenchmarksApiDeleteGPUBenchmarkDatasetRequest {
  /**
   * The dataset ID.
   * @type string
   */
  datasetId: string;
}

export interface GPUBenchmarksApiGetGPUBenchmarkRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
}

export interface GPUBenchmarksApiGetGPUBenchmarkDatasetRequest {
  /**
   * The dataset ID.
   * @type string
   */
  datasetId: string;
}

export interface GPUBenchmarksApiGetGPUBenchmarkRunRequest {
  /**
   * ID of the run.
   * @type string
   */
  runId: string;
}

export interface GPUBenchmarksApiGetGPUBenchmarkSweepRequest {
  /**
   * ID of the sweep.
   * @type string
   */
  sweepId: string;
}

export interface GPUBenchmarksApiImportGPUBenchmarkRunRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * The run's AIPerf summary file, `profile_export_aiperf.json`, from AIPerf 0.13 or later. Required.
   * @type HttpFile
   */
  file?: HttpFile;
  /**
   * The UTC offset of the file's `start_time` and `end_time` when they have none, from `-12:00` to
   * `+14:00`. Times with an offset keep it. Defaults to UTC.
   * @type string
   */
  utcOffset?: string;
}

export interface GPUBenchmarksApiListGPUBenchmarkDatasetsRequest {
  /**
   * Maximum number of datasets to return, up to 200.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of datasets to skip.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
}

export interface GPUBenchmarksApiListGPUBenchmarkRunsRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * Only return the runs of this sweep.
   * @type string
   */
  filterSweepId?: string;
  /**
   * Maximum number of runs to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of runs to skip.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
}

export interface GPUBenchmarksApiListGPUBenchmarksRequest {
  /**
   * Only return benchmarks whose name contains this value, case-insensitive.
   * @type string
   */
  filterName?: string;
  /**
   * Only return benchmarks linked to a model deployment read from this source (`dynamo`, `vllm` or `sglang`).
   * @type GpuBenchmarkDeploymentSource
   */
  filterDeploymentSource?: GpuBenchmarkDeploymentSource;
  /**
   * Only return benchmarks linked to a model deployment named by this tag (`dynamo_graph_deployment`, `app` or `service`).
   * @type GpuBenchmarkDeploymentTagKey
   */
  filterDeploymentTagKey?: GpuBenchmarkDeploymentTagKey;
  /**
   * Only return benchmarks linked to a model deployment with this name, the value of its tag.
   * @type string
   */
  filterDeploymentName?: string;
  /**
   * Only return benchmarks linked to a model deployment in this env.
   * @type string
   */
  filterDeploymentEnv?: string;
  /**
   * Only return benchmarks linked to a model deployment in this Kubernetes namespace.
   * @type string
   */
  filterDeploymentNamespace?: string;
  /**
   * Only return benchmarks linked to a model deployment in this datacenter.
   * @type string
   */
  filterDeploymentDatacenter?: string;
  /**
   * Maximum number of benchmarks to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of benchmarks to skip.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
}

export interface GPUBenchmarksApiListGPUBenchmarkSweepsRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * Maximum number of sweeps to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Number of sweeps to skip.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
}

export interface GPUBenchmarksApiTestGPUBenchmarkConnectionRequest {
  /**
   * @type GpuBenchmarkConnectionTestRequest
   */
  body: GpuBenchmarkConnectionTestRequest;
}

export interface GPUBenchmarksApiUpdateGPUBenchmarkRequest {
  /**
   * ID of the benchmark.
   * @type string
   */
  benchmarkId: string;
  /**
   * @type GpuBenchmarkUpdateRequest
   */
  body: GpuBenchmarkUpdateRequest;
}

export interface GPUBenchmarksApiUploadGPUBenchmarkDatasetPartRequest {
  /**
   * The dataset ID.
   * @type string
   */
  datasetId: string;
  /**
   * The part number, from 1 to 16.
   * @type Int64Input
   */
  part: Int64Input;
  /**
   * The part, as JSONL records, optionally gzipped, ending with a newline.
   * @type HttpFile
   */
  file: HttpFile;
}

export class GPUBenchmarksApi {
  private requestFactory: GPUBenchmarksApiRequestFactory;
  private responseProcessor: GPUBenchmarksApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: GPUBenchmarksApiRequestFactory,
    responseProcessor?: GPUBenchmarksApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new GPUBenchmarksApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new GPUBenchmarksApiResponseProcessor(configuration);
  }

  /**
   * Cancel a GPU inference benchmark run. The run stops asynchronously: its status becomes `cancelled` once traffic has stopped.
   * @param param The request object
   */
  public cancelGPUBenchmarkRun(
    param: GPUBenchmarksApiCancelGPUBenchmarkRunRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunResponse> {
    const requestContextPromise = this.requestFactory.cancelGPUBenchmarkRun(
      param.runId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelGPUBenchmarkRun(responseContext);
        });
    });
  }

  /**
   * Cancel a load sweep. The step in progress stops asynchronously; the sweep's status becomes `cancelled` once it has.
   * @param param The request object
   */
  public cancelGPUBenchmarkSweep(
    param: GPUBenchmarksApiCancelGPUBenchmarkSweepRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkSweepResponse> {
    const requestContextPromise = this.requestFactory.cancelGPUBenchmarkSweep(
      param.sweepId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelGPUBenchmarkSweep(
            responseContext
          );
        });
    });
  }

  /**
   * Compare a GPU inference benchmark run with another run: the settings that differ, whether they are comparable, the deltas of the headline numbers with noise markers, and a verdict. Without `with`, the run is compared with its benchmark's baseline run, or the previous completed run of the benchmark with the same definition. The other run may belong to another benchmark of the organization, for example a hosted API: their endpoints then differ by design.
   * @param param The request object
   */
  public compareGPUBenchmarkRun(
    param: GPUBenchmarksApiCompareGPUBenchmarkRunRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunComparisonResponse> {
    const requestContextPromise = this.requestFactory.compareGPUBenchmarkRun(
      param.runId,
      param._with,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.compareGPUBenchmarkRun(responseContext);
        });
    });
  }

  /**
   * Compare each completed step of a GPU inference benchmark sweep with the step of another sweep at the same concurrency. Without `with`, each step is compared with its benchmark's baseline (or the baseline sweep's step at the same concurrency) or its previous completed run.
   * @param param The request object
   */
  public compareGPUBenchmarkSweep(
    param: GPUBenchmarksApiCompareGPUBenchmarkSweepRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkSweepComparisonResponse> {
    const requestContextPromise = this.requestFactory.compareGPUBenchmarkSweep(
      param.sweepId,
      param._with,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.compareGPUBenchmarkSweep(
            responseContext
          );
        });
    });
  }

  /**
   * Complete a dataset's upload: every part from 1 to `part_count` must be uploaded.
   * The dataset becomes ready and can no longer change. A dataset in a cluster has nothing
   * to complete, so the request returns 409 for it.
   * @param param The request object
   */
  public completeGPUBenchmarkDataset(
    param: GPUBenchmarksApiCompleteGPUBenchmarkDatasetRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkDatasetResponse> {
    const requestContextPromise =
      this.requestFactory.completeGPUBenchmarkDataset(
        param.datasetId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.completeGPUBenchmarkDataset(
            responseContext
          );
        });
    });
  }

  /**
   * Create a GPU inference benchmark. Runs execute from Datadog against a public endpoint, or, with the `cluster` location, in your Kubernetes cluster against any endpoint it can reach. Header values are write-only: responses only include header names.
   * @param param The request object
   */
  public createGPUBenchmark(
    param: GPUBenchmarksApiCreateGPUBenchmarkRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkResponse> {
    const requestContextPromise = this.requestFactory.createGPUBenchmark(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createGPUBenchmark(responseContext);
        });
    });
  }

  /**
   * Create a dataset, for benchmarks that replay the organization's own traffic (Mooncake
   * or Weka traces). By default the dataset is uploaded: upload its parts, then complete it.
   * With a `cluster` location, the dataset stays on a volume of that cluster, which only
   * benchmarks that run there can replay: it is ready once created and has no parts.
   * An organization can have at most 20 datasets.
   * @param param The request object
   */
  public createGPUBenchmarkDataset(
    param: GPUBenchmarksApiCreateGPUBenchmarkDatasetRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkDatasetResponse> {
    const requestContextPromise = this.requestFactory.createGPUBenchmarkDataset(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createGPUBenchmarkDataset(
            responseContext
          );
        });
    });
  }

  /**
   * Start a run of a GPU inference benchmark on its current definition. The run executes asynchronously: poll it until its status is final. A benchmark runs one run or sweep at a time.
   * @param param The request object
   */
  public createGPUBenchmarkRun(
    param: GPUBenchmarksApiCreateGPUBenchmarkRunRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunResponse> {
    const requestContextPromise = this.requestFactory.createGPUBenchmarkRun(
      param.benchmarkId,
      param.idempotencyKey,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createGPUBenchmarkRun(responseContext);
        });
    });
  }

  /**
   * Start a load sweep of a GPU inference benchmark: runs at several concurrency levels, one after another, on the benchmark's current definition and targets. A `search` finds the highest concurrency whose share of requests within the targets reaches `goodput_threshold`, and needs targets; a `curve` runs every level of `concurrency_levels`. A benchmark runs one run or sweep at a time.
   * @param param The request object
   */
  public createGPUBenchmarkSweep(
    param: GPUBenchmarksApiCreateGPUBenchmarkSweepRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkSweepResponse> {
    const requestContextPromise = this.requestFactory.createGPUBenchmarkSweep(
      param.benchmarkId,
      param.body,
      param.idempotencyKey,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createGPUBenchmarkSweep(
            responseContext
          );
        });
    });
  }

  /**
   * Declare how a hosted endpoint was configured during a run, for endpoints whose configuration Datadog can't capture from the organization's data, such as a model provider's API. It is stored as the run's `start` deployment configuration, each setting with the declared `source`; sending it again replaces it. Runs of a benchmark linked to a deployment are refused: their configuration is captured.
   * @param param The request object
   */
  public declareGPUBenchmarkRunEndpointConfig(
    param: GPUBenchmarksApiDeclareGPUBenchmarkRunEndpointConfigRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunResponse> {
    const requestContextPromise =
      this.requestFactory.declareGPUBenchmarkRunEndpointConfig(
        param.runId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.declareGPUBenchmarkRunEndpointConfig(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a GPU inference benchmark and its runs. A benchmark with a run in progress cannot be deleted.
   * @param param The request object
   */
  public deleteGPUBenchmark(
    param: GPUBenchmarksApiDeleteGPUBenchmarkRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteGPUBenchmark(
      param.benchmarkId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteGPUBenchmark(responseContext);
        });
    });
  }

  /**
   * Delete a benchmark dataset and its content. A dataset that a benchmark or a run
   * in progress uses cannot be deleted.
   * @param param The request object
   */
  public deleteGPUBenchmarkDataset(
    param: GPUBenchmarksApiDeleteGPUBenchmarkDatasetRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteGPUBenchmarkDataset(
      param.datasetId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteGPUBenchmarkDataset(
            responseContext
          );
        });
    });
  }

  /**
   * Get a GPU inference benchmark.
   * @param param The request object
   */
  public getGPUBenchmark(
    param: GPUBenchmarksApiGetGPUBenchmarkRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkResponse> {
    const requestContextPromise = this.requestFactory.getGPUBenchmark(
      param.benchmarkId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getGPUBenchmark(responseContext);
        });
    });
  }

  /**
   * Get a benchmark dataset. Its content is never returned.
   * @param param The request object
   */
  public getGPUBenchmarkDataset(
    param: GPUBenchmarksApiGetGPUBenchmarkDatasetRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkDatasetResponse> {
    const requestContextPromise = this.requestFactory.getGPUBenchmarkDataset(
      param.datasetId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getGPUBenchmarkDataset(responseContext);
        });
    });
  }

  /**
   * Get a GPU inference benchmark run, with its results and the deployment's configuration.
   * @param param The request object
   */
  public getGPUBenchmarkRun(
    param: GPUBenchmarksApiGetGPUBenchmarkRunRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunResponse> {
    const requestContextPromise = this.requestFactory.getGPUBenchmarkRun(
      param.runId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getGPUBenchmarkRun(responseContext);
        });
    });
  }

  /**
   * Get a load sweep with its steps: each step's run, status, results and whether it met the targets.
   * @param param The request object
   */
  public getGPUBenchmarkSweep(
    param: GPUBenchmarksApiGetGPUBenchmarkSweepRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkSweepResponse> {
    const requestContextPromise = this.requestFactory.getGPUBenchmarkSweep(
      param.sweepId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getGPUBenchmarkSweep(responseContext);
        });
    });
  }

  /**
   * Import a GPU inference benchmark that you ran yourself with NVIDIA AIPerf 0.13 or later.
   * Send its summary file, `profile_export_aiperf.json`, as the multipart field `file`. It can be
   * at most 16 MiB. The run is recorded as `completed` on the benchmark's current definition, with
   * `source` set to `imported`. Its `created_at` and `finished_at` are the file's `start_time` and
   * `end_time`. Imported runs have the summary's numbers only: no metrics during the run, request
   * distributions or captured deployment configuration. When the run settings match, comparing an
   * imported run with a run that was not imported reports `source_changed`, because they were
   * measured from different networks.
   *
   * AIPerf writes `start_time` and `end_time` in the time zone of the machine that ran it, without an
   * offset. Send that time zone's offset, like `+02:00`, as the multipart field `utc_offset`, or the
   * times are read as UTC.
   *
   * The file is refused if it is not an AIPerf summary, comes from a cancelled run, has no successful
   * request, has a negative or out-of-range value, starts before 2025, or ends in the future. An
   * organization can import the same file only once: importing it again returns 409.
   * @param param The request object
   */
  public importGPUBenchmarkRun(
    param: GPUBenchmarksApiImportGPUBenchmarkRunRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunResponse> {
    const requestContextPromise = this.requestFactory.importGPUBenchmarkRun(
      param.benchmarkId,
      param.file,
      param.utcOffset,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.importGPUBenchmarkRun(responseContext);
        });
    });
  }

  /**
   * List the organization's benchmark datasets, newest first.
   * @param param The request object
   */
  public listGPUBenchmarkDatasets(
    param: GPUBenchmarksApiListGPUBenchmarkDatasetsRequest = {},
    options?: Configuration
  ): Promise<GpuBenchmarkDatasetsResponse> {
    const requestContextPromise = this.requestFactory.listGPUBenchmarkDatasets(
      param.pageLimit,
      param.pageOffset,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listGPUBenchmarkDatasets(
            responseContext
          );
        });
    });
  }

  /**
   * List the runs of a GPU inference benchmark, newest first.
   * @param param The request object
   */
  public listGPUBenchmarkRuns(
    param: GPUBenchmarksApiListGPUBenchmarkRunsRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkRunsResponse> {
    const requestContextPromise = this.requestFactory.listGPUBenchmarkRuns(
      param.benchmarkId,
      param.filterSweepId,
      param.pageLimit,
      param.pageOffset,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listGPUBenchmarkRuns(responseContext);
        });
    });
  }

  /**
   * List the GPU inference benchmarks of your organization, most recently updated first.
   * @param param The request object
   */
  public listGPUBenchmarks(
    param: GPUBenchmarksApiListGPUBenchmarksRequest = {},
    options?: Configuration
  ): Promise<GpuBenchmarksResponse> {
    const requestContextPromise = this.requestFactory.listGPUBenchmarks(
      param.filterName,
      param.filterDeploymentSource,
      param.filterDeploymentTagKey,
      param.filterDeploymentName,
      param.filterDeploymentEnv,
      param.filterDeploymentNamespace,
      param.filterDeploymentDatacenter,
      param.pageLimit,
      param.pageOffset,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listGPUBenchmarks(responseContext);
        });
    });
  }

  /**
   * List the load sweeps of a GPU inference benchmark, newest first, without their steps.
   * @param param The request object
   */
  public listGPUBenchmarkSweeps(
    param: GPUBenchmarksApiListGPUBenchmarkSweepsRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkSweepsResponse> {
    const requestContextPromise = this.requestFactory.listGPUBenchmarkSweeps(
      param.benchmarkId,
      param.pageLimit,
      param.pageOffset,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listGPUBenchmarkSweeps(responseContext);
        });
    });
  }

  /**
   * Send one short chat completion to an endpoint, as a benchmark would define it, and report what came back: status, latency, output tokens and whether `/v1/models` lists the model. A failed request is a 200 with `ok` false. The test is sent from Datadog, whatever the location.
   * @param param The request object
   */
  public testGPUBenchmarkConnection(
    param: GPUBenchmarksApiTestGPUBenchmarkConnectionRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkConnectionTestResponse> {
    const requestContextPromise =
      this.requestFactory.testGPUBenchmarkConnection(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.testGPUBenchmarkConnection(
            responseContext
          );
        });
    });
  }

  /**
   * Update a GPU inference benchmark. Omitted fields are left unchanged. Changing the endpoint, the location or the workload increments `definition_version`.
   * @param param The request object
   */
  public updateGPUBenchmark(
    param: GPUBenchmarksApiUpdateGPUBenchmarkRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkResponse> {
    const requestContextPromise = this.requestFactory.updateGPUBenchmark(
      param.benchmarkId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateGPUBenchmark(responseContext);
        });
    });
  }

  /**
   * Upload one part of a dataset whose status is `uploading`, as the multipart field `file`.
   * The part holds JSONL records, optionally gzipped, and ends with a newline. It can be at most
   * 64 MiB as sent and 512 MiB decompressed. Datadog checks every record against the dataset's
   * format. Sending a part again replaces it. A dataset in a cluster has no parts, so the request
   * returns 409 for it.
   * @param param The request object
   */
  public uploadGPUBenchmarkDatasetPart(
    param: GPUBenchmarksApiUploadGPUBenchmarkDatasetPartRequest,
    options?: Configuration
  ): Promise<GpuBenchmarkDatasetPartResponse> {
    const requestContextPromise =
      this.requestFactory.uploadGPUBenchmarkDatasetPart(
        param.datasetId,
        param.part,
        param.file,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.uploadGPUBenchmarkDatasetPart(
            responseContext
          );
        });
    });
  }
}
