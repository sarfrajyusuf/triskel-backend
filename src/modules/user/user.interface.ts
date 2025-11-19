interface SEND_OTP_REQUEST_PAYLOAD {
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  saveOtpPayload: SAVE_OTP_PAYLOAD;
  otp: string;
}

interface SAVE_OTP_PAYLOAD {
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
}

interface FIND_USER_ROW_PAYLOAD {
  userId: string;
  email: string;
  phoneNumber: string;
  isDeleted: false;
}

interface OTP_ROW_PAYLOAD {
  otp: string;
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  status: boolean;
}

interface UPDATE_OTP_PAYLOAD {
  otp?: string;
  status?: boolean;
}

interface CREATE_OTP_PAYLOAD {
  otp: string;
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  status: boolean;
}

interface VERIFY_OTP_REQUEST_PAYLOAD {
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  otp: string;
  verifyOtpPayload: VERIFY_OTP_PAYLOAD;
}

interface VERIFY_OTP_PAYLOAD {
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  otp: string;
}

interface REGISTRATION_REQUEST_PAYLOAD {
  fullName: string;
  email: string;
  password: string;
  countryCode: string;
  phoneNumber: string;
}

interface CREATE_USER_PAYLOAD {
  fullName: string;
  email: string;
  password: string;
  countryCode: string;
  phoneNumber: string;
}

interface DESTROY_OTP_PAYLOAD {
  email: string;
  method: string;
  service: string;
  userId: string;
  phoneNumber: string;
}

interface RESET_PASSWORD_REQUEST_PAYLOAD {
  email: string;
  newPassword: string;
}

interface UPDATE_USER_ROW_PAYLOAD {
  userId: string;
  email: string;
  isDeleted: boolean;
}

interface UPDATE_USER_PAYLOAD {
  password?: string;
  profilePic?: string;
  viewExclusiveProperty?: boolean;
}

interface LOGIN_REQUEST_PAYLOAD {
  email: string;
  password: string;
}

interface CHANGE_PASSWORD_REQUEST_PAYLOAD {
  email: string;
  oldPassword: string;
  newPassword: string;
}

export {
  SEND_OTP_REQUEST_PAYLOAD,
  SAVE_OTP_PAYLOAD,
  FIND_USER_ROW_PAYLOAD,
  OTP_ROW_PAYLOAD,
  UPDATE_OTP_PAYLOAD,
  CREATE_OTP_PAYLOAD,
  VERIFY_OTP_REQUEST_PAYLOAD,
  VERIFY_OTP_PAYLOAD,
  REGISTRATION_REQUEST_PAYLOAD,
  CREATE_USER_PAYLOAD,
  DESTROY_OTP_PAYLOAD,
  RESET_PASSWORD_REQUEST_PAYLOAD,
  UPDATE_USER_ROW_PAYLOAD,
  UPDATE_USER_PAYLOAD,
  LOGIN_REQUEST_PAYLOAD,
  CHANGE_PASSWORD_REQUEST_PAYLOAD,
};
