import { describe, it, expect } from 'vitest'
import { 
  getCurrentVersion, 
  compareVersions, 
  shouldShowChangelog,
  getChangeTypeIcon,
  getChangeTypeColor 
} from '@/lib/version'

describe('Version utilities', () => {
  describe('getCurrentVersion', () => {
    it('should return the current version from changelog', () => {
      const version = getCurrentVersion()
      expect(version).toBeDefined()
      expect(typeof version).toBe('string')
      expect(version).toMatch(/^\d+\.\d+\.\d+$/)
    })
  })

  describe('compareVersions', () => {
    it('should return 1 when first version is greater', () => {
      expect(compareVersions('2.0.0', '1.0.0')).toBe(1)
      expect(compareVersions('1.1.0', '1.0.0')).toBe(1)
      expect(compareVersions('1.0.1', '1.0.0')).toBe(1)
    })

    it('should return -1 when first version is less', () => {
      expect(compareVersions('1.0.0', '2.0.0')).toBe(-1)
      expect(compareVersions('1.0.0', '1.1.0')).toBe(-1)
      expect(compareVersions('1.0.0', '1.0.1')).toBe(-1)
    })

    it('should return 0 when versions are equal', () => {
      expect(compareVersions('1.0.0', '1.0.0')).toBe(0)
      expect(compareVersions('2.1.3', '2.1.3')).toBe(0)
    })

    it('should handle missing version parts', () => {
      expect(compareVersions('1.0', '1.0.0')).toBe(0)
      expect(compareVersions('1', '1.0.0')).toBe(0)
    })
  })

  describe('shouldShowChangelog', () => {
    it('should return true when no last seen version', () => {
      expect(shouldShowChangelog(null)).toBe(true)
    })

    it('should return true when current version is greater than last seen', () => {
      expect(shouldShowChangelog('1.0.0')).toBe(true) // Assuming current version is 2.0.0
    })

    it('should return false when current version equals last seen', () => {
      const currentVersion = getCurrentVersion()
      expect(shouldShowChangelog(currentVersion)).toBe(false)
    })

    it('should return false when current version is less than last seen', () => {
      expect(shouldShowChangelog('3.0.0')).toBe(false) // Assuming current version is 2.0.0
    })
  })

  describe('getChangeTypeIcon', () => {
    it('should return correct icons for each change type', () => {
      expect(getChangeTypeIcon('feature')).toBe('✨')
      expect(getChangeTypeIcon('improvement')).toBe('🔧')
      expect(getChangeTypeIcon('bugfix')).toBe('🐛')
      expect(getChangeTypeIcon('breaking')).toBe('⚠️')
    })

    it('should return default icon for unknown type', () => {
      expect(getChangeTypeIcon('unknown' as any)).toBe('📝')
    })
  })

  describe('getChangeTypeColor', () => {
    it('should return correct colors for each change type', () => {
      expect(getChangeTypeColor('feature')).toBe('text-blue-600 dark:text-blue-400')
      expect(getChangeTypeColor('improvement')).toBe('text-green-600 dark:text-green-400')
      expect(getChangeTypeColor('bugfix')).toBe('text-orange-600 dark:text-orange-400')
      expect(getChangeTypeColor('breaking')).toBe('text-red-600 dark:text-red-400')
    })

    it('should return default color for unknown type', () => {
      expect(getChangeTypeColor('unknown' as any)).toBe('text-gray-600 dark:text-gray-400')
    })
  })
}) 