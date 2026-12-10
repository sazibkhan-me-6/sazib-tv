import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sazib.tv',
  appName: 'Sazib TV',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true,
    allowNavigation: ['*']
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#070a14',
    captureInput: true,
    webContentsDebuggingEnabled: false
  }
};

export default config;
