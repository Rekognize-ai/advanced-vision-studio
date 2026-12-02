export const canUseImageTools = (hasRequiredConsent: boolean, isVerifyPage: boolean): boolean =>
  hasRequiredConsent && isVerifyPage;