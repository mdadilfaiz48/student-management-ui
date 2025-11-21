export enum BackendMessageType {
  /////////////////////////////EMAIL INIT MESSAGE //////////////////////////////
  EMAIL_ALREADY_VERIFIED_MSG_PREFIX = 'Email verification initiated. please check your email and valid for ',
  EMAIL_VERIFIED_SUCCESS_MSG = 'Email verified successfully.',
  EMAIL_IS_ALREADY_VERIFIED = 'Email is already verified.',
  OTP_ALREADY_SENT_TO_THIS_EMAIL = 'OTP already sent to this email and valid till :',
  NEW_OTP_SENT_AND_VALID_TILL = 'New OTP sent and valid for 5 minutes till :',
  ////////////////////////////EMAIL OTP CONFIRM MESSAGE ////////////////////////////
  WRONG_OTP = 'Wrong OTP',
  EMAIL_VARIFICATION_AGAIN = 'OTP expired. Please initiate email verification again.',
  //////////////////////////MOBILE INIT MESSAGE //////////////////////////////////

  //////////////////////////MOBILE OTP CONFIRM MESSAGE ///////////////////////////
}
