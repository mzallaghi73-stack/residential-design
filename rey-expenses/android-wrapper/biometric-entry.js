import { BiometricAuth, AndroidBiometryStrength } from '@aparajita/capacitor-biometric-auth';
import { Preferences } from '@capacitor/preferences';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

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


window.ZaalNativeShare = {
  async ensureExportRoot() {
    await Filesystem.mkdir({
      path: 'ZAAL FINANCE',
      directory: Directory.Documents,
      recursive: true
    });
    return true;
  },
  async saveTextFile({ path, text }) {
    const safePath = String(path || '').replace(/\\\\/g, '/').replace(/^\\/+/, '');
    if (!safePath.startsWith('ZAAL FINANCE/شهرری/')) {
      throw new Error('مسیر ذخیره‌سازی بستهٔ خروجی معتبر نیست.');
    }
    const saved = await Filesystem.writeFile({
      path: safePath,
      data: String(text || ''),
      directory: Directory.Documents,
      encoding: Encoding.UTF8,
      recursive: true
    });
    if (!saved || !saved.uri) throw new Error('ذخیرهٔ فایل در پوشهٔ اسناد ناموفق بود.');
    return saved;
  },
  async shareTextFile({ filename, text, title, message }) {
    const safeName = String(filename || 'ZAAL-FINANCE-export.json').replace(/[\\/:*?"<>|]/g, '-');
    const saved = await Filesystem.writeFile({
      path: safeName,
      data: String(text || ''),
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
      recursive: true
    });
    if (!saved || !saved.uri) throw new Error('ساخت مسیر فایل موقت برای اشتراک‌گذاری ناموفق بود.');
    return await Share.share({
      title: title || 'بستهٔ همگام‌سازی ZAAL FINANCE',
      text: message || 'فایل خروجی ZAAL FINANCE',
      files: [saved.uri],
      dialogTitle: 'اشتراک‌گذاری بستهٔ تغییرات'
    });
  }
};

// Create the app's export root on first launch; mkdir is idempotent.
window.ZaalNativeShare.ensureExportRoot().catch(error => {
  console.error('Could not initialize ZAAL FINANCE export folder', error);
});
