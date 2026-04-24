const eventKey = ({ roundId, participant }) => `${roundId}::${participant}`;

const isUsableEvent = (event) => {
  if (!event) {
    return false;
  }

  return (
    typeof event.roundId === 'string' &&
    typeof event.participant === 'string' &&
    Number.isFinite(event.score)
  );
};

const processEvents = (responses) => {
  const seenEventKeys = new Set();
  const participantTotals = new Map();

  for (const response of responses) {
    const events = Array.isArray(response.events) ? response.events : [];

    for (const event of events) {
      if (!isUsableEvent(event)) {
        continue;
      }

      const key = eventKey(event);

      if (seenEventKeys.has(key)) {
        continue;
      }

      seenEventKeys.add(key);

      const currentTotal = participantTotals.get(event.participant) || 0;
      participantTotals.set(event.participant, currentTotal + Number(event.score));
    }
  }

  const leaderboard = [...participantTotals.entries()]
    .map(([participant, totalScore]) => ({ participant, totalScore }))
    .sort((a, b) => {
      if (b.totalScore !== a.totalScore) {
        return b.totalScore - a.totalScore;
      }
      return a.participant.localeCompare(b.participant);
    });

  const totalScoreAllUsers = leaderboard.reduce((acc, entry) => acc + entry.totalScore, 0);

  return {
    leaderboard,
    totalScoreAllUsers,
    uniqueEventCount: seenEventKeys.size,
  };
};

module.exports = {
  processEvents,
};
