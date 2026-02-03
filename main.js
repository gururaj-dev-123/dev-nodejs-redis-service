import { createClient } from 'redis';

// createClient() connects to localhost:6379 by default
const client = createClient(); // if you have remote/cloud redis connection pass connection url as parameter

client.on('error', (err) => console.error('Redis Client Error', err));

async function storeString() {
  try {
    await client.connect();

    // 1. Set a key-value pair
    await client.set('username', 'JohnDoe');
    console.log('Data stored in Redis: key "username" with value "JohnDoe"');

    // 2. Retrieve the value to verify
    const value = await client.get('username');
    console.log('Retrieved value:', value); // Output: Retrieved value: JohnDoe

    // 3. Disconnect from the server
    await client.quit();
  } catch (error) {
    console.error('An error occurred:', error);
  }
}

storeString();
