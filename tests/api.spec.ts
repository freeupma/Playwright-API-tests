import { test, expect } from '@playwright/test';

test.describe('DummyJSON users API', () => {
	test('retrieves user 1', async ({ request }) => {
		const response = await request.get('https://dummyjson.com/users/1');

		expect(response.status()).toBe(200);

		const user = await response.json();
		expect(user).toMatchObject({
			id: 1,
			firstName: 'Emily',
		});
	});

	test('returns 404 for a user that does not exist', async ({ request }) => {
		const response = await request.get('https://dummyjson.com/users/9999');

		expect(response.status()).toBe(404);
        console.log(await response.json());
	});

    test('POST create user', async ({ request }) => {
  const response = await request.post(
    'https://dummyjson.com/users/add',
    {
      data: {
        firstName: 'JanetC',
        lastName: 'Tester',
        age: 25
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.firstName).toBe('JanetC');
  expect(body.lastName).toBe('Tester');
  expect(body).toHaveProperty('id');
});

test('PUT update user', async ({ request }) => {
  const response = await request.put(
    'https://dummyjson.com/users/2',
    {
      data: {
        lastName: 'UpdatedQATester'
      }
    }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(2);
  expect(body.lastName).toBe('UpdatedQATester');
});

test('DELETE user', async ({ request }) => {
  const response = await request.delete(
    'https://dummyjson.com/users/1'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(1);
  expect(body.isDeleted).toBe(true);
});
});


