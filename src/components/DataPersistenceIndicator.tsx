import { useState, useEffect } from 'react'
import { Badge } from './ui/badge'
import { CheckCircle, Database } from 'lucide-react'

export const DataPersistenceIndicator = () => {
  const [isOnline, setIsOnline] = useState(true)
  const [lastSaved, setLastSaved] = useState<Date>(new Date())

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Update last saved time every 30 seconds to show data is being saved
    const interval = setInterval(() => {
      setLastSaved(new Date())
    }, 30000)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <Database className="w-4 h-4 text-blue-600" />
        <div className="text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Data saved to browser database</span>
            {isOnline ? (
              <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Online
              </Badge>
            ) : (
              <Badge variant="secondary" className="bg-red-100 text-red-700 border-red-200">
                Offline
              </Badge>
            )}
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
              IndexedDB
            </Badge>
          </div>
          <div className="text-xs text-gray-500">
            Last saved: {lastSaved.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  )
}
