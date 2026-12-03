import { consoleTransport, logger } from 'react-native-logs';

export const log = logger.createLogger({
  severity: 'debug',
  transport: consoleTransport,
  transportOptions: {
    colors: {
      debug: 'grey',
      info: 'greenBright',
      warn: 'yellowBright',
      error: 'redBright',
    },
  },
  dateFormat: 'time',
  printLevel: true,
  printDate: true,
  enabled: __DEV__,
});
