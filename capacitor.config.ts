import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.espresso.stepcounter',
  appName: 'Espresso Step Counter',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https'
  }
};

export default config;
