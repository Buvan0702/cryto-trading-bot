"""
Configuration constants for Binance Futures Trading Bot.
Contains API URLs, order types, and trading parameters.
"""

# Binance Futures Testnet Configuration
TESTNET_BASE_URL = "https://testnet.binancefuture.com"
TESTNET_API_URL = "https://testnet.binancefuture.com"

# Order Types
ORDER_TYPE_MARKET = "MARKET"
ORDER_TYPE_LIMIT = "LIMIT"
ORDER_TYPE_STOP = "STOP"  # Stop-Limit order type
ORDER_TYPE_STOP_MARKET = "STOP_MARKET"

# Order Sides
SIDE_BUY = "BUY"
SIDE_SELL = "SELL"

# Time in Force
TIME_IN_FORCE_GTC = "GTC"  # Good Till Cancel
TIME_IN_FORCE_IOC = "IOC"  # Immediate or Cancel
TIME_IN_FORCE_FOK = "FOK"  # Fill or Kill

# Default Parameters
DEFAULT_SYMBOL = "BTCUSDT"
MIN_QUANTITY = 0.001
REQUEST_TIMEOUT = 30

# Popular trading symbols on Binance Futures (USDT-M)
POPULAR_SYMBOLS = [
    "BTCUSDT",   # Bitcoin
    "ETHUSDT",   # Ethereum
    "BNBUSDT",   # Binance Coin
    "ADAUSDT",   # Cardano
    "SOLUSDT",   # Solana
    "XRPUSDT",   # Ripple
    "DOTUSDT",   # Polkadot
    "DOGEUSDT",  # Dogecoin
    "MATICUSDT", # Polygon
    "AVAXUSDT",  # Avalanche
    "LINKUSDT",  # Chainlink
    "ATOMUSDT",  # Cosmos
    "LTCUSDT",   # Litecoin
    "UNIUSDT",   # Uniswap
    "TRXUSDT",   # Tron
]

# Valid order types for CLI
VALID_ORDER_TYPES = ["MARKET", "LIMIT", "STOP_LIMIT"]
VALID_SIDES = ["BUY", "SELL"]

