import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, DollarSign, Target, CheckCircle2, AlertCircle } from 'lucide-react'
import { GlassCard, Button, Input, Toggle, Slider } from './ui'

/**
 * Trading Panel Component
 * Main interface for placing orders
 */
export default function TradingPanel({ onSubmitOrder }) {
  const [symbol, setSymbol] = useState('BTCUSDT')
  const [side, setSide] = useState('BUY')
  const [orderType, setOrderType] = useState('MARKET')
  const [quantity, setQuantity] = useState(0.001)
  const [price, setPrice] = useState('')
  const [stopPrice, setStopPrice] = useState('')
  const [loading, setLoading] = useState(false)
  const [orderResult, setOrderResult] = useState(null)
  
  // Popular trading pairs
  const popularSymbols = [
    'BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'ADAUSDT', 'SOLUSDT',
    'XRPUSDT', 'DOTUSDT', 'DOGEUSDT', 'MATICUSDT', 'AVAXUSDT'
  ]
  
  const handleSubmit = async () => {
    setLoading(true)
    setOrderResult(null)
    
    try {
      // Call real Binance API through backend
      const orderData = {
        symbol: symbol,
        side: side,
        type: orderType,
        quantity: parseFloat(quantity)
      }
      
      if (orderType === 'LIMIT' || orderType === 'STOP_LIMIT') {
        orderData.price = parseFloat(price)
      }
      
      if (orderType === 'STOP_LIMIT') {
        orderData.stop_price = parseFloat(stopPrice)
      }
      
      const response = await fetch('http://localhost:8000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.detail || 'Order failed')
      }
      
      // Call parent handler
      if (onSubmitOrder) {
        onSubmitOrder({
          ...orderData,
          orderId: result.orderId,
          status: result.status
        })
      }
      
      // Show success
      setOrderResult({
        status: 'success',
        orderId: result.orderId,
        message: 'Order placed successfully on Binance'
      })
      
    } catch (error) {
      setOrderResult({
        status: 'error',
        message: error.message || 'Order failed'
      })
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <GlassCard className="max-w-2xl w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold gradient-text mb-1">Place Order</h2>
          <p className="text-sm text-white/60">Binance Futures Testnet - Multi-Asset Support</p>
        </div>
        <motion.div
          className="px-4 py-2 glass-dark rounded-xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-neon-cyan font-mono text-sm">{symbol.replace('USDT', '/USDT')}</span>
        </motion.div>
      </div>
      
      {/* Symbol Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-white/70 mb-3">
          Trading Pair
        </label>
        <select
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="w-full px-4 py-3 glass-dark rounded-xl text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all"
        >
          {popularSymbols.map((sym) => (
            <option key={sym} value={sym} className="bg-void-light">
              {sym.replace('USDT', '/USDT')}
            </option>
          ))}
        </select>
      </div>
      
      {/* BUY/SELL Toggle */}
      <div className="mb-6">
        <Toggle value={side} onChange={setSide} options={['BUY', 'SELL']} />
      </div>
      
      {/* Order Type Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-white/70 mb-3">
          Order Type
        </label>
        <div className="grid grid-cols-3 gap-2">
          {['MARKET', 'LIMIT', 'STOP_LIMIT'].map((type) => (
            <motion.button
              key={type}
              onClick={() => setOrderType(type)}
              className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                orderType === type
                  ? 'glass border border-neon-cyan/50 text-neon-cyan'
                  : 'glass-light text-white/60 hover:text-white hover:border-white/20'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {type.replace('_', '-')}
            </motion.button>
          ))}
        </div>
      </div>
      
      {/* Quantity Slider */}
      <div className="mb-6">
        <Slider
          label="Quantity (BTC)"
          value={quantity}
          onChange={setQuantity}
          min={0.001}
          max={1}
          step={0.001}
        />
      </div>
      
      {/* Conditional Price Inputs */}
      <AnimatePresence mode="wait">
        {orderType === 'LIMIT' && (
          <motion.div
            key="limit-price"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <Input
              label="Limit Price (USDT)"
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter limit price"
              icon={DollarSign}
            />
          </motion.div>
        )}
        
        {orderType === 'STOP_LIMIT' && (
          <motion.div
            key="stop-limit-prices"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 space-y-4"
          >
            <Input
              label="Stop Price (Trigger)"
              type="number"
              step="0.01"
              value={stopPrice}
              onChange={(e) => setStopPrice(e.target.value)}
              placeholder="Enter stop price"
              icon={Target}
            />
            <Input
              label="Limit Price"
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter limit price"
              icon={DollarSign}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Order Summary */}
      <motion.div
        className="mb-6 glass-dark rounded-xl p-4 space-y-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Order Type</span>
          <span className="font-mono text-neon-cyan">{orderType}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Side</span>
          <span className={`font-mono ${side === 'BUY' ? 'text-success' : 'text-error'}`}>
            {side}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Quantity</span>
          <span className="font-mono">{quantity.toFixed(4)} BTC</span>
        </div>
        {price && orderType !== 'MARKET' && (
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Price</span>
            <span className="font-mono">${price}</span>
          </div>
        )}
        <div className="border-t border-white/10 pt-2 mt-2">
          <div className="flex justify-between font-medium">
            <span>Estimated Total</span>
            <span className="text-neon-cyan">
              {orderType === 'MARKET' ? '~' : ''}{price ? (parseFloat(price) * quantity).toFixed(2) : '--'} USDT
            </span>
          </div>
        </div>
      </motion.div>
      
      {/* Submit Button */}
      <Button
        variant="primary"
        onClick={handleSubmit}
        loading={loading}
        className="w-full py-4 text-lg font-semibold"
        icon={TrendingUp}
      >
        {loading ? 'Placing Order...' : `Place ${side} Order`}
      </Button>
      
      {/* Order Result */}
      <AnimatePresence>
        {orderResult && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`mt-6 p-4 rounded-xl border ${
              orderResult.status === 'success'
                ? 'bg-success/10 border-success/30'
                : 'bg-error/10 border-error/30'
            }`}
          >
            <div className="flex items-start gap-3">
              {orderResult.status === 'success' ? (
                <CheckCircle2 className="text-success flex-shrink-0" size={24} />
              ) : (
                <AlertCircle className="text-error flex-shrink-0" size={24} />
              )}
              <div className="flex-1">
                <p className={`font-medium ${
                  orderResult.status === 'success' ? 'text-success' : 'text-error'
                }`}>
                  {orderResult.status === 'success' ? 'Order Placed!' : 'Order Failed'}
                </p>
                <p className="text-sm text-white/70 mt-1">{orderResult.message}</p>
                {orderResult.orderId && (
                  <p className="text-xs font-mono text-white/50 mt-2">
                    Order ID: #{orderResult.orderId}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
