import { describe, expect, it } from 'vitest'
import { add } from './math'

describe('add', () => {
  it('1 + 2 は 3', () => {
    expect(add(1, 2)).toBe(3)
  })
})
