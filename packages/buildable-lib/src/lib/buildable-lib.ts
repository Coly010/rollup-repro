import { myTest } from '@rollup-repro/my-test';

export function buildableLib(): string {
  return `buildable-lib uses: ${myTest()}`;
}
