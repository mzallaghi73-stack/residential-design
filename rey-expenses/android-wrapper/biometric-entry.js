import { BiometricAuth, AndroidBiometryStrength } from '@aparajita/capacitor-biometric-auth';
import { Preferences } from '@capacitor/preferences';

let storageWriteQueue = Promise.resolve();
window.ZaalStorage = {
  async get() {
    const { value } = await Preferences.get({ key: 'zaal-finance-data-v1' });
    return value;
  },
  set(value) {
    storageWriteQueue = storageWriteQueue.catch(() => {}).then(() =>
      Preferences.set({ key: 'zaal-finance-data-v1', value })
    );
    return storageWriteQueue;
  }
};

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
