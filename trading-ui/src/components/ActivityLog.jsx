import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { GlassCard } from './ui'

/**
 * Activity Log Component
 * Terminal-style activity feed with auto-scroll
 */
export default function ActivityLog({ activities = [] }) {
  const [logs, setLogs] = useState(activities)
  const logEndRef = useRef(null)
  
  // Auto-scroll to bottom
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])
  
  // Update logs when activities prop changes
  useEffect(() => {
    setLogs(activities)
  }, [activities])
  
  const getLogIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="text-success" size={16} />
      case 'error':
        return <AlertCircle className="text-error" size={16} />
      default:
        return <Info className="text-neon-cyan" size={16} />
    }
  }
  
  const getLogColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success'
      case 'error':
        return 'text-error'
      case 'warning':
        return 'text-warning'
      default:
        return 'text-neon-cyan'
    }
  }
  
  return (
    <GlassCard className="h-[400px] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
        <Terminal className="text-neon-cyan" size={20} />
        <h3 className="text-lg font-semibold">Activity Log</h3>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-white/60">Live</span>
        </div>
      </div>
      
      {/* Log Container */}
      <div className="flex-1 overflow-y-auto space-y-2 font-mono text-sm">
        <AnimatePresence initial={false}>
          {logs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-white/40"
            >
              <Terminal size={48} className="mb-4" />
              <p>No activity yet</p>
            </motion.div>
          ) : (
            logs.map((log, index) => (
              <motion.div
                key={log.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getLogIcon(log.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-white/40">
                      {log.timestamp || new Date().toLocaleTimeString()}
                    </span>
                    <span className={`text-xs font-semibold ${getLogColor(log.type)}`}>
                      [{log.type?.toUpperCase() || 'INFO'}]
                    </span>
                  </div>
                  <p className="text-white/90 break-words">{log.message}</p>
                  {log.details && (
                    <p className="text-xs text-white/50 mt-1">{log.details}</p>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
        <div ref={logEndRef} />
      </div>
    </GlassCard>
  )
}
