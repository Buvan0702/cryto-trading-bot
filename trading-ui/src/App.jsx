import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Activity, Zap } from 'lucide-react'
import ThreeBackground from './components/three/ThreeBackground'
import TradingPanel from './components/TradingPanel'
import ActivityLog from './components/ActivityLog'
import { StatCard, Button, Input } from './components/ui'
import { smoothIn, staggerContainer } from './utils/animations'
import './styles/globals.css'

function App() {
  const [botInitialized, setBotInitialized] = useState(false)
  const [showInitDialog, setShowInitDialog] = useState(true)
  const [apiKey, setApiKey] = useState('')
  const [apiSecret, setApiSecret] = useState('')
  const [accountBalance, setAccountBalance] = useState('0.00')
  const [btcPrice, setBtcPrice] = useState('0.00')
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'info',
      message: 'Waiting for API credentials...',
      timestamp: new Date().toLocaleTimeString(),
      details: 'Enter your Binance Testnet credentials to start'
    }
  ])
  
  // Check for reduced motion preference
  const prefersReducedMotion = useMemo(() => 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  )
  
  // Initialize bot with API credentials
  const handleInitBot = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: apiKey,
          api_secret: apiSecret
        })
      })
      
      const result = await response.json()
      
      if (response.ok) {
        setBotInitialized(true)
        setShowInitDialog(false)
        setActivities(prev => [...prev, {
          id: Date.now(),
          type: 'success',
          message: 'Connected to Binance Futures Testnet',
          timestamp: new Date().toLocaleTimeString(),
          details: result.message
        }])
        
        // Fetch account data
        fetchAccountData()
        fetchPrice()
      } else {
        throw new Error(result.detail || 'Failed to initialize')
      }
    } catch (error) {
      setActivities(prev => [...prev, {
        id: Date.now(),
        type: 'error',
        message: 'Connection failed',
        timestamp: new Date().toLocaleTimeString(),
        details: error.message
      }])
    }
  }
  
  // Fetch account balance
  const fetchAccountData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/account')
      const data = await response.json()
      if (data.balance) {
        setAccountBalance(parseFloat(data.balance).toFixed(2))
      }
    } catch (error) {
      console.error('Failed to fetch account data:', error)
    }
  }
  
  // Fetch BTC price
  const fetchPrice = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/price/BTCUSDT')
      const data = await response.json()
      if (data.price) {
        setBtcPrice(parseFloat(data.price).toFixed(2))
      }
    } catch (error) {
      console.error('Failed to fetch price:', error)
    }
  }
  
  // Fetch price every 5 seconds
  useEffect(() => {
    if (botInitialized) {
      const interval = setInterval(() => {
        fetchPrice()
        fetchAccountData()
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [botInitialized])
  
  const handleOrderSubmit = (order) => {
    // Add order to activity log
    const newActivity = {
      id: Date.now(),
      type: 'success',
      message: `${order.side} order placed: ${order.quantity} BTC @ ${order.type}`,
      timestamp: new Date().toLocaleTimeString(),
      details: order.orderId ? `Order ID: ${order.orderId}` : 'Processing...'
    }
    
    setActivities(prev => [...prev, newActivity])
    
    // Refresh account data after order
    setTimeout(() => {
      fetchAccountData()
    }, 2000)
  }
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Three.js Background - disabled if user prefers reduced motion */}
      {!prefersReducedMotion && <ThreeBackground />}
      
      {/* API Initialization Dialog */}
      {showInitDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/90 backdrop-blur-sm">
          <motion.div
            className="glass p-8 rounded-2xl max-w-md w-full mx-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-2xl font-bold gradient-text mb-2">Connect to Binance</h2>
            <p className="text-sm text-white/60 mb-6">Enter your Testnet API credentials</p>
            
            <div className="space-y-4">
              <Input
                label="API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter API Key"
              />
              <Input
                label="API Secret"
                type="password"
                value={apiSecret}
                onChange={(e) => setApiSecret(e.target.value)}
                placeholder="Enter API Secret"
              />
              
              <Button
                onClick={handleInitBot}
                className="w-full mt-4"
                disabled={!apiKey || !apiSecret}
              >
                Connect
              </Button>
              
              <p className="text-xs text-white/40 text-center mt-4">
                Get testnet credentials at <br />
                <a href="https://testnet.binancefuture.com" target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">
                  testnet.binancefuture.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <motion.header
          className="py-6 px-8"
          variants={smoothIn}
          initial="hidden"
          animate="show"
        >
          <div className="max-w-[1800px] mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Zap size={20} className="text-white" />
                </motion.div>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">Quantum Trader</h1>
                  <p className="text-xs text-white/60">Institutional Trading Platform</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="glass-dark px-4 py-2 rounded-xl">
                  <span className="text-xs text-white/60 mr-2">Status:</span>
                  <span className={`text-sm font-medium ${botInitialized ? 'text-success' : 'text-warning'}`}>
                    {botInitialized ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.header>
        
        {/* Stats Row */}
        <div className="px-8 mb-8">
          <div className="max-w-[1800px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard
                title="Account Balance"
                value={`$${accountBalance}`}
                change="+0.0%"
                icon={DollarSign}
                trend="up"
              />
              <StatCard
                title="BTC Price"
                value={`$${btcPrice}`}
                change="Live"
                icon={TrendingUp}
                trend="up"
              />
              <StatCard
                title="24h Volume"
                value="$2.4M"
                change="+12.3%"
                icon={Activity}
                trend="up"
              />
              <StatCard
                title="Open Orders"
                value="3"
                icon={Zap}
              />
            </div>
          </div>
        </div>
        
        {/* Main Trading Interface */}
        <div className="px-8 pb-12">
          <div className="max-w-[1800px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Trading Panel */}
              <div className="lg:col-span-2">
                <TradingPanel onSubmitOrder={handleOrderSubmit} />
              </div>
              
              {/* Activity Log */}
              <div>
                <ActivityLog activities={activities} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <motion.footer
          className="py-6 px-8 glass-dark border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="max-w-[1800px] mx-auto">
            <div className="flex items-center justify-between text-sm text-white/60">
              <p>Built with React + Three.js + Framer Motion</p>
              <p>Binance Futures Testnet • For demonstration purposes only</p>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  )
}

export default App
