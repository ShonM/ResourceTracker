import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { WhatsNewModal } from '@/app/components/WhatsNewModal'

// Mock the version utilities
vi.mock('@/lib/version', () => ({
  getCurrentVersion: vi.fn(() => '2.0.0'),
  getReleasesSince: vi.fn(() => [
    {
      version: '2.0.0',
      date: '2025-01-04',
      title: 'Test Release',
      type: 'major',
      changes: [
        {
          type: 'feature',
          description: 'Test feature'
        }
      ]
    }
  ]),
  shouldShowChangelog: vi.fn(() => false),
  getChangeTypeIcon: vi.fn((type: string) => {
    const icons: Record<string, string> = {
      feature: '✨',
      improvement: '🔧',
      bugfix: '🐛',
      breaking: '⚠️'
    }
    return icons[type] || '📝'
  }),
  getChangeTypeColor: vi.fn((type: string) => {
    const colors: Record<string, string> = {
      feature: 'text-blue-600 dark:text-blue-400',
      improvement: 'text-green-600 dark:text-green-400',
      bugfix: 'text-orange-600 dark:text-orange-400',
      breaking: 'text-red-600 dark:text-red-400'
    }
    return colors[type] || 'text-gray-600 dark:text-gray-400'
  })
}))

// Mock next-auth
vi.mock('next-auth/react', () => ({
  useSession: vi.fn(() => ({
    data: { user: { name: 'Test User' } },
    status: 'authenticated'
  }))
}))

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

describe('WhatsNewModal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  it('should not render when not externally controlled', () => {
    render(<WhatsNewModal />)
    expect(screen.queryByText('What\'s New')).not.toBeInTheDocument()
  })

  it('should render when externally controlled and open', () => {
    render(<WhatsNewModal isOpen={true} />)
    expect(screen.getByText('What\'s New')).toBeInTheDocument()
  })

  it('should show release information when open', () => {
    render(<WhatsNewModal isOpen={true} />)
    
    expect(screen.getByText('Test Release')).toBeInTheDocument()
    expect(screen.getByText('v2.0.0')).toBeInTheDocument()
    expect(screen.getByText('Released 2025-01-04')).toBeInTheDocument()
    expect(screen.getByText('Test feature')).toBeInTheDocument()
  })

  it('should call onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<WhatsNewModal isOpen={true} onClose={onClose} />)
    
    const closeButton = screen.getByRole('button', { name: /close/i })
    fireEvent.click(closeButton)
    
    expect(onClose).toHaveBeenCalled()
  })

  it('should call onClose when X button is clicked', () => {
    const onClose = vi.fn()
    render(<WhatsNewModal isOpen={true} onClose={onClose} />)
    
    const xButton = screen.getByRole('button', { name: '' })
    fireEvent.click(xButton)
    
    expect(onClose).toHaveBeenCalled()
  })

  it('should show "Got It!" and "Remind Me Later" buttons when not force shown', () => {
    render(<WhatsNewModal isOpen={true} />)
    
    expect(screen.getByText('Got It!')).toBeInTheDocument()
    expect(screen.getByText('Remind Me Later')).toBeInTheDocument()
  })

  it('should show only "Close" button when force shown', () => {
    render(<WhatsNewModal isOpen={true} forceShow={true} />)
    
    expect(screen.getByText('Close')).toBeInTheDocument()
    expect(screen.queryByText('Got It!')).not.toBeInTheDocument()
    expect(screen.queryByText('Remind Me Later')).not.toBeInTheDocument()
  })

  it('should set localStorage when "Got It!" is clicked', () => {
    render(<WhatsNewModal isOpen={true} />)
    
    const gotItButton = screen.getByText('Got It!')
    fireEvent.click(gotItButton)
    
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'silverportal_last_seen_version',
      '2.0.0'
    )
  })

  it('should not set localStorage when "Remind Me Later" is clicked', () => {
    render(<WhatsNewModal isOpen={true} />)
    
    const remindButton = screen.getByText('Remind Me Later')
    fireEvent.click(remindButton)
    
    expect(localStorageMock.setItem).not.toHaveBeenCalled()
  })
}) 