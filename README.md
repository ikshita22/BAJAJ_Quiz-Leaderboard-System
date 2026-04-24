# SRM Quiz Task - Backend Integration

This repository contains a Node.js implementation of the SRM quiz validator integration task.

## Objective

The application polls quiz events from the validator API, deduplicates repeated records, computes participant totals, generates a leaderboard, and submits the final result.

## Assignment Requirements Covered

- Executes exactly 10 polls using poll values 0 through 9
- Maintains a 5-second delay between consecutive poll requests
- Deduplicates events by the composite key: roundId + participant
- Aggregates total score per participant
- Produces leaderboard sorted by totalScore (descending)
- Computes total score across all users
- Submits leaderboard once per run

## Tech Stack

- Node.js (CommonJS)
- Axios (HTTP client)
- dotenv (environment configuration)

## Project Structure

.
|- .env.example
|- .gitignore
|- package.json
|- package-lock.json
|- README.md
|- src/
   |- config.js
   |- index.js
   |- processor.js
   |- quizClient.js

## Configuration

Create a .env file in the project root:

REG_NO=<YOUR_REG_NO>
BASE_URL=https://devapigw.vidalhealthtpa.com/srm-quiz-task
POLL_COUNT=10
POLL_DELAY_MS=5000

Note: `.env` is intentionally ignored via `.gitignore` and should not be pushed to GitHub.

## Installation

Run:

npm install

## Execution

Run:

npm start

## Processing Logic

1. Poll /quiz/messages for poll=0 to poll=9
2. Merge all received events
3. Build unique event key as roundId::participant
4. Skip duplicate keys already processed
5. Add score to participant total
6. Sort participants by totalScore descending
7. Submit leaderboard to /quiz/submit

## Example Submission Payload

{
  "regNo": "<YOUR_REG_NO>",
  "leaderboard": [
    { "participant": "Bob", "totalScore": 295 },
    { "participant": "Alice", "totalScore": 280 },
    { "participant": "Charlie", "totalScore": 260 }
  ]
}

## Sample Result From Run

Leaderboard:
- Bob: 295
- Alice: 280
- Charlie: 260
- Total: 835

Submission response observed:

{
  "regNo": "<YOUR_REG_NO>",
  "totalPollsMade": 20,
  "submittedTotal": 835,
  "attemptCount": 2
}

## Notes

- The assignment sample may show additional fields such as isCorrect and expectedTotal.
- In this environment, the live response returned attemptCount and omitted those fields.
- Endpoint and payload format are valid, and submissions are accepted.
