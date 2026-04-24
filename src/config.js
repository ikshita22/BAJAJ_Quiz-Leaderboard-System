const dotenv = require('dotenv');

dotenv.config();

const toInt = (rawValue, fallback) => {
  const parsed = Number.parseInt(rawValue, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const config = {
  regNo: process.env.REG_NO,
  baseUrl: process.env.BASE_URL || 'https://devapigw.vidalhealthtpa.com/srm-quiz-task',
  pollCount: toInt(process.env.POLL_COUNT, 10),
  pollDelayMs: toInt(process.env.POLL_DELAY_MS, 5000),
};

if (!config.regNo) {
  throw new Error('Missing REG_NO. Add it to your .env file.');
}

if (!Number.isInteger(config.pollCount) || config.pollCount <= 0) {
  throw new Error('POLL_COUNT must be a positive integer.');
}

if (!Number.isInteger(config.pollDelayMs) || config.pollDelayMs < 0) {
  throw new Error('POLL_DELAY_MS must be a non-negative integer.');
}

module.exports = config;
