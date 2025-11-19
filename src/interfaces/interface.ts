interface FieldValidationError {
  type: string;
  location: string;
  path: string;
  value: string;
  msg: string;
}

interface EnvironmentVariables {
  PORT: string;
  CLUSTER: string;
  REDIS_HOSTNAME: string;
  REDIS_PORT: string;
  REDIS_AUTH: string;
  REDIS_USER: string;
  HOST_NAME: string;
  DBNAME: string;
  USER_NAME: string;
  PASSWORD: string;
  JWTSECRET: string;
  JWTADMINSECRET: string;
  RABITMQ_CON_URL: string;
  OTP_EXPIRE_TIME: string;
  BUCKET_NAME: string;
  AWS_USER_KEY: string;
  AWS_USER_SECRET: string;
  AWS_USER_REGION: string;
  AWS_S3_ENDPOINT: string;
  MAX_IMAGE_SIZE: string;
  MAX_VIDEO_SIZE: string;
}

interface MailOptions {
  to: string;
  subject: string;
  htmlPlaceholders: {
    [key: string]: any;
  };
  templatePath: string;
  attachments?: any;
}

export { FieldValidationError, EnvironmentVariables, MailOptions };
