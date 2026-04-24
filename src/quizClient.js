const axios = require('axios');

const createQuizClient = (baseUrl) => {
  const http = axios.create({
    baseURL: baseUrl,
    timeout: 20000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  async function fetchMessages(regNo, poll) {
    const response = await http.get('/quiz/messages', {
      params: {
        regNo,
        poll,
      },
    });

    return response.data;
  }

  async function submitLeaderboard(payload) {
    const response = await http.post('/quiz/submit', payload);
    return response.data;
  }

  return {
    fetchMessages,
    submitLeaderboard,
  };
};

module.exports = {
  createQuizClient,
};
