const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

export async function fetchPatients() {
  const credentials = btoa(`${USERNAME}:${PASSWORD}`);

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${credentials}`,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export function findJessicaTaylor(patients) {
  return patients.find((patient) => patient.name === 'Jessica Taylor');
}
