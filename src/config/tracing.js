const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { ParentBasedSampler, TraceIdRatioBasedSampler } = require('@opentelemetry/sdk-trace-base');
const { resourceFromAttributes } = require('@opentelemetry/resources');
const {
  SEMRESATTRS_DEPLOYMENT_ENVIRONMENT,
  SEMRESATTRS_SERVICE_NAME,
  SEMRESATTRS_SERVICE_VERSION,
} = require('@opentelemetry/semantic-conventions');
const config = require('./env');
const logger = require('./logger');

let tracingInitialized = false;
let tracingShutdownStarted = false;
let tracingSdk;

const isTracingEnabled = () => config.otel.enabled;

const initTracing = async () => {
  if (tracingInitialized || !isTracingEnabled()) {
    tracingInitialized = true;
    return;
  }

  const exporterOptions = {};
  if (config.otel.exporterUrl) {
    exporterOptions.url = config.otel.exporterUrl;
  }

  if (Object.keys(config.otel.exporterHeaders).length) {
    exporterOptions.headers = config.otel.exporterHeaders;
  }

  tracingSdk = new NodeSDK({
    traceExporter: new OTLPTraceExporter(exporterOptions),
    instrumentations: [getNodeAutoInstrumentations()],
    sampler: new ParentBasedSampler({
      root: new TraceIdRatioBasedSampler(config.otel.tracesSampleRatio),
    }),
    resource: resourceFromAttributes({
      [SEMRESATTRS_SERVICE_NAME]: config.otel.serviceName,
      [SEMRESATTRS_SERVICE_VERSION]: config.sentry.release,
      [SEMRESATTRS_DEPLOYMENT_ENVIRONMENT]: config.env,
    }),
  });

  await Promise.resolve(tracingSdk.start());
  tracingInitialized = true;

  logger.info('OpenTelemetry tracing initialized.', {
    serviceName: config.otel.serviceName,
  });
};

const shutdownTracing = async () => {
  if (!tracingSdk || tracingShutdownStarted) {
    return;
  }

  tracingShutdownStarted = true;
  await tracingSdk.shutdown();
};

const getTracingStatus = () => ({
  enabled: isTracingEnabled(),
  serviceName: config.otel.serviceName,
  exporterConfigured: Boolean(config.otel.exporterUrl),
  sampleRatio: config.otel.tracesSampleRatio,
});

module.exports = {
  getTracingStatus,
  initTracing,
  isTracingEnabled,
  shutdownTracing,
};
