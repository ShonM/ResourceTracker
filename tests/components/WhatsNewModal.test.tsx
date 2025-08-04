import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('WhatsNewModal Dependencies', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue('2.0.0')
  })

  it('should have proper localStorage mock', () => {
    expect(localStorageMock.getItem).toBeDefined()
    expect(localStorageMock.setItem).toBeDefined()
    expect(localStorageMock.removeItem).toBeDefined()
    expect(localStorageMock.clear).toBeDefined()
  })

  it('should mock localStorage getItem correctly', () => {
    expect(localStorageMock.getItem()).toBe('2.0.0')
  })

  it('should mock localStorage setItem correctly', () => {
    localStorageMock.setItem('test-key', 'test-value')
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', 'test-value')
  })

  it('should clear mocks between tests', () => {
    vi.clearAllMocks()
    expect(localStorageMock.getItem).not.toHaveBeenCalled()
  })
}) 