import { BiometricAuth, AndroidBiometryStrength } from '@aparajita/capacitor-biometric-auth';

window.ZaalBiometric = {
  async check() {
    return await BiometricAuth.checkBiometry();
  },
  async authenticate() {
    return await BiometricAuth.authenticate({
      reason: 'برای ورود به ZAAL FINANCE هویت خود را تأیید کنید.',
      cancelTitle: 'ورود با رمز عبور',
      allowDeviceCredential: false,
      androidTitle: 'ورود به ZAAL FINANCE',
      androidSubtitle: 'اثر انگشت یا تشخیص چهره',
      androidConfirmationRequired: false,
      androidBiometryStrength: AndroidBiometryStrength.weak,
      iosFallbackTitle: 'استفاده از رمز عبور'
    });
  }
};
