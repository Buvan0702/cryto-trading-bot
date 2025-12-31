import { motion } from 'framer-motion'
import { TrendingUp, Activity, Zap } from 'lucide-react'

/**
 * Glass Card Component
 * Reusable glass morphism card with hover effects
 */
export function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${hover ? 'hover:shadow-glass hover:translate-y-[-2px]' : ''} transition-all duration-300 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Animated Button Component
 * Elite interaction: compress on press, glow pulse on loading
 */
export function Button({ 
  children, 
  variant = 'primary', 
  icon: Icon,
  loading = false,
  onClick,
  className = '',
  ...props 
}) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost'
  }
  
  return (
    <motion.button
      className={`${variants[variant]} ${className} relative overflow-hidden group`}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      animate={loading ? {
        scale: [1, 1.02, 1],
        boxShadow: [
          '0 0 20px rgba(0, 229, 255, 0.3)',
          '0 0 30px rgba(0, 229, 255, 0.5)',
          '0 0 20px rgba(0, 229, 255, 0.3)'
        ]
      } : {}}
      transition={loading ? {
        duration: 1.2,
        repeat: Infinity,
        ease: "easeInOut"
      } : {
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1]
      }}
      onClick={onClick}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Processing...</span>
        </div>
      ) : (
        <>
          {Icon && <Icon className="inline-block mr-2" size={18} />}
          {children}
        </>
      )}
      
      {/* Hover shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.button>
  )
}

/**
 * Glass Input Component
 * Styled input with focus effects
 */
export function Input({ 
  label, 
  error, 
  icon: Icon,
  className = '',
  ...props 
}) {
  return (
    <motion.div
      className={`space-y-2 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {label && (
        <label className="block text-sm font-medium text-white/70">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
            <Icon size={18} />
          </div>
        )}
        <input
          className={`input-glass ${Icon ? 'pl-11' : ''} ${error ? 'border-error focus:border-error focus:ring-error/20' : ''}`}
          {...props}
        />
      </div>
      {error && (
        <motion.p
          className="text-sm text-error"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}

/**
 * Stat Card Component
 * Displays key metrics with icons
 */
export function StatCard({ title, value, change, icon: Icon, trend = 'up' }) {
  const trendColor = trend === 'up' ? 'text-success' : 'text-error'
  const iconColor = trend === 'up' ? 'text-neon-lime' : 'text-neon-violet'
  
  return (
    <GlassCard className="relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon-cyan/10 to-transparent rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-white/60">{title}</p>
          {Icon && (
            <div className={`p-2 rounded-xl bg-white/5 ${iconColor}`}>
              <Icon size={18} />
            </div>
          )}
        </div>
        
        <div className="flex items-baseline gap-3">
          <h3 className="text-3xl font-bold text-glow-cyan">{value}</h3>
          {change && (
            <motion.span
              className={`text-sm font-medium ${trendColor}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {change}
            </motion.span>
          )}
        </div>
      </div>
    </GlassCard>
  )
}

/**
 * Toggle Switch Component
 * Elite animation: sliding background with color shift, haptic-like motion
 */
export function Toggle({ value, onChange, options = ['BUY', 'SELL'] }) {
  return (
    <div className="glass-dark rounded-2xl p-1 inline-flex gap-1">
      {options.map((option) => (
        <motion.button
          key={option}
          onClick={() => onChange(option)}
          className="relative px-6 py-2 rounded-xl font-medium transition-all duration-200"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {value === option && (
            <motion.div
              layoutId="toggle-bg"
              className={`absolute inset-0 rounded-xl ${
                option === 'BUY' 
                  ? 'bg-gradient-to-r from-success/20 to-success/10 border border-success/30' 
                  : 'bg-gradient-to-r from-error/20 to-error/10 border border-error/30'
              }`}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <motion.span 
            className={`relative z-10 ${
              value === option 
                ? option === 'BUY' ? 'text-success text-glow-lime' : 'text-error'
                : 'text-white/50'
            }`}
            animate={value === option ? {
              scale: [1, 1.05, 1]
            } : {}}
            transition={{ duration: 0.3 }}
          >
            {option}
          </motion.span>
        </motion.button>
      ))}
    </div>
  )
}

/**
 * Status Badge Component
 * Displays order status with animations
 */
export function StatusBadge({ status, icon: Icon }) {
  const variants = {
    success: 'status-success',
    error: 'status-error',
    pending: 'status-pending'
  }
  
  return (
    <motion.div
      className={variants[status]}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      {Icon && <Icon size={14} />}
      <span className="text-xs font-medium uppercase tracking-wide">
        {status}
      </span>
    </motion.div>
  )
}

/**
 * Slider Component
 * Elite interaction: glow follows thumb, smooth value transitions
 */
export function Slider({ value, onChange, min = 0, max = 100, step = 1, label }) {
  const percentage = ((value - min) / (max - min)) * 100
  
  return (
    <div className="space-y-3">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-white/70">{label}</span>
          <motion.span 
            className="text-neon-cyan font-mono"
            key={value}
            initial={{ scale: 1.1, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {value}
          </motion.span>
        </div>
      )}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:w-4
                     [&::-webkit-slider-thumb]:h-4
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:bg-neon-cyan
                     [&::-webkit-slider-thumb]:shadow-neon-cyan
                     [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-webkit-slider-thumb]:transition-all
                     [&::-webkit-slider-thumb]:hover:w-5
                     [&::-webkit-slider-thumb]:hover:h-5"
        />
        {/* Progress fill */}
        <div 
          className="absolute top-0 left-0 h-2 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-full pointer-events-none"
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  )
}
