interface Responses {
  response: {
    status: number;
    message: string;
    error: boolean;
    data: object;
  };
}

interface GenericSuccess {
  status?: number;
  error?: boolean;
  message: string;
  data: object;
}
interface GenericError {
  message?: string;
  error?: Array<object> | object | string;
  field?: string;
  errorMessage?: string;
}

interface GenericRequestPusher {
  userId: string;
  email: string;
}

interface GetCommonResponse {
  message: string;
  data: object | Array<object>;
}

export {
  Responses,
  GenericSuccess,
  GenericError,
  GenericRequestPusher,
  GetCommonResponse,
};
