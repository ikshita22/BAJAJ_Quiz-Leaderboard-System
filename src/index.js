const config = require('./config');
const { createQuizClient } = require('./quizClient');
const { processEvents } = require('./processor');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function pollAllMessages(quizClient, { regNo, pollCount, pollDelayMs }) {
  const snapshots = [];

  for (let poll = 0; poll < pollCount; poll += 1) {
    console.log(`Poll ${poll}/${pollCount - 1}: fetching...`);

    const snapshot = await quizClient.fetchMessages(regNo, poll);
    snapshots.push(snapshot);

    const eventCount = Array.isArray(snapshot.events) ? snapshot.events.length : 0;
    console.log(`Poll ${poll}: got ${eventCount} events`);

    if (poll < pollCount - 1) {
      console.log(`Waiting ${pollDelayMs}ms before next request...`);
      await sleep(pollDelayMs);
    }
  }

  return snapshots;
}

const main = async () => {
  const quizClient = createQuizClient(config.baseUrl);

  console.log('Starting validator polling...');
  const responses = await pollAllMessages(quizClient, config);

  const { leaderboard, totalScoreAllUsers, uniqueEventCount } = processEvents(responses);

  console.log('\nLeaderboard after de-duplication:');
  console.table(leaderboard);
  console.log(`Unique round+participant entries processed: ${uniqueEventCount}`);
  console.log(`Total score across all users: ${totalScoreAllUsers}`);

  const payload = {
    regNo: config.regNo,
    leaderboard,
  };

  console.log('\nSubmitting final leaderboard once...');
  const submitResponse = await quizClient.submitLeaderboard(payload);

  const hasValidationFields =
    Object.prototype.hasOwnProperty.call(submitResponse, 'isCorrect') &&
    Object.prototype.hasOwnProperty.call(submitResponse, 'expectedTotal');

  console.log('Submission response:');
  console.log(JSON.stringify(submitResponse, null, 2));

  if (!hasValidationFields) {
    console.log(
      '\nNote: submit response does not include isCorrect/expectedTotal in this environment. This can happen when live API response schema differs from assignment examples.'
    );
  }
};

main().catch((error) => {
  const message =
    error.response?.data ? JSON.stringify(error.response.data) : error.message;

  console.error('Execution failed:', message);
  process.exit(1);
});
