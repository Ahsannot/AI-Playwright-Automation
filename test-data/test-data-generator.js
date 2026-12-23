import { randomUUID } from 'node:crypto';

export function createUniqueTestId(prefix = 'test', seed = randomUUID()) {
  return `${prefix}-${seed}`;
}

export function createSyntheticUser(seed = randomUUID()) {
  const id = createUniqueTestId('user', seed);

  return {
    id,
    name: `Test User ${seed}`,
    email: `${id}@example.test`,
  };
}
