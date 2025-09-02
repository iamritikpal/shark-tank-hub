'use client'

import { useState } from 'react'
import { Save, RefreshCw, Settings, Globe, Shield, Database, FileText } from 'lucide-react'

export function AdminSettings() {
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    siteName: 'Shark Tank India Affiliate Hub',
    siteDescription: 'Discover and shop the best products from Shark Tank India',
    affiliateDisclosure: 'This website contains affiliate links. We may earn a commission when you make a purchase through these links at no additional cost to you.',
    trademarkDisclaimer: '"Shark Tank India" is a registered trademark of Sony Pictures Networks India Pvt. Ltd. This website is not affiliated with, endorsed by, or sponsored by Sony Pictures Networks India or the Shark Tank India show.',
    contentIngestionEnabled: true,
    autoApprovePosts: false,
    maxPostsPerDay: 50,
    llmProvider: 'fake',
    analyticsProvider: 'none'
  })

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Handle actual save logic here
      console.log('Settings saved:', settings)
    } catch (error) {
      console.error('Failed to save settings:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleIngestionRun = async () => {
    try {
      const response = await fetch('/api/ingest/run', { method: 'POST' })
      if (response.ok) {
        alert('Content ingestion started successfully!')
      } else {
        alert('Failed to start content ingestion')
      }
    } catch (error) {
      console.error('Error starting ingestion:', error)
      alert('Error starting content ingestion')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">Configure system settings and preferences</p>
      </div>

      {/* General Settings */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Globe className="w-5 h-5 mr-2" />
          General Settings
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Site Description</label>
            <textarea
              rows={3}
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Legal & Compliance */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Legal & Compliance
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Affiliate Disclosure</label>
            <textarea
              rows={4}
              value={settings.affiliateDisclosure}
              onChange={(e) => setSettings({ ...settings, affiliateDisclosure: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-muted-foreground mt-1">
              This text will appear on all pages to comply with affiliate marketing regulations.
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Trademark Disclaimer</label>
            <textarea
              rows={4}
              value={settings.trademarkDisclaimer}
              onChange={(e) => setSettings({ ...settings, trademarkDisclaimer: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Disclaimer text to avoid trademark infringement issues.
            </p>
          </div>
        </div>
      </div>

      {/* Content Management */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2" />
          Content Management
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium">Enable Content Ingestion</label>
              <p className="text-xs text-muted-foreground">Automatically fetch content from RSS feeds and other sources</p>
            </div>
            <input
              type="checkbox"
              checked={settings.contentIngestionEnabled}
              onChange={(e) => setSettings({ ...settings, contentIngestionEnabled: e.target.checked })}
              className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium">Auto-approve Posts</label>
              <p className="text-xs text-muted-foreground">Automatically publish posts without manual review</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoApprovePosts}
              onChange={(e) => setSettings({ ...settings, autoApprovePosts: e.target.checked })}
              className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Maximum Posts Per Day</label>
            <input
              type="number"
              min="1"
              max="1000"
              value={settings.maxPostsPerDay}
              onChange={(e) => setSettings({ ...settings, maxPostsPerDay: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* AI & Analytics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Database className="w-5 h-5 mr-2" />
          AI & Analytics
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">LLM Provider</label>
            <select
              value={settings.llmProvider}
              onChange={(e) => setSettings({ ...settings, llmProvider: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="fake">Fake (Development)</option>
              <option value="openai">OpenAI GPT</option>
              <option value="groq">Groq</option>
            </select>
            <p className="text-xs text-muted-foreground mt-1">
              AI provider for content summarization and analysis
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Analytics Provider</label>
            <select
              value={settings.analyticsProvider}
              onChange={(e) => setSettings({ ...settings, analyticsProvider: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="none">None</option>
              <option value="plausible">Plausible</option>
              <option value="ga">Google Analytics</option>
            </select>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Actions</h3>
        
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
          </button>
          
          <button
            onClick={handleIngestionRun}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Run Content Ingestion</span>
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="border border-muted text-muted-foreground px-6 py-3 rounded-md hover:bg-muted transition-colors flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset to Defaults</span>
          </button>
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">System Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium">Environment:</span> {process.env.NODE_ENV || 'development'}
          </div>
          <div>
            <span className="font-medium">Database:</span> SQLite (Development)
          </div>
          <div>
            <span className="font-medium">Last Ingestion:</span> {new Date().toLocaleString()}
          </div>
          <div>
            <span className="font-medium">Version:</span> 1.0.0
          </div>
        </div>
      </div>
    </div>
  )
}
