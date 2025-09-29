import axios from 'axios';

// Using reqres.in fake auth API
// Successful login requires: { email: 'eve.holt@reqres.in', password: 'cityslicka' }

const client = axios.create({
  baseURL: 'https://reqres.in/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'reqres-free-v1',
  },
});

export type LoginPayload = { email: string; password: string };
export type LoginResponse = { token: string };

export async function login(payload: LoginPayload): Promise<string> {
  console.log('hello 12');
  const { data } = await client.post<LoginResponse>('/login', payload);
  console.log('hello 1' + data);
  return data.token; // e.g., 'QpwL5tke4Pnpja7X4'
}
