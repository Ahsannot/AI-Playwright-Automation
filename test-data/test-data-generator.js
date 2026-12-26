import { randomUUID } from 'node:crypto';

// Build a prefixed identifier; callers can pass a fixed seed for repeatable values.
export function createUniqueTestId(prefix = 'test', seed = randomUUID()) {
  return `${prefix}-${seed}`;
}

// Create synthetic user data; all fields derive from one seed to stay related.
export function createSyntheticUser(seed = randomUUID()) {
  // Reuse the seed for the ID, name, and email so the generated data is consistent.
  const id = createUniqueTestId('user', seed);

  return {
    // Returned fields are consumed by registration and data-table test setup.
    id,
    name: `Test User ${seed}`,
    email: `${id}@example.test`,
  };
}
