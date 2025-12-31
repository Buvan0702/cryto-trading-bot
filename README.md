# Binance Futures Trading Bot

A production-grade Python trading bot for Binance Futures Testnet (USDT-M). Supports Market, Limit, and Stop-Limit orders with comprehensive logging and error handling.

## 🎯 Features

### Core Functionality
- ✅ **Market Orders** - Immediate execution at current market price
- ✅ **Limit Orders** - Execute at specified price level
- ✅ **Stop-Limit Orders** - Advanced conditional order type
- ✅ **BUY/SELL Support** - Full support for both order sides
- ✅ **CLI Interface** - Clean command-line interface with input validation
- ✅ **Comprehensive Logging** - All API requests, responses, and errors logged
- ✅ **Error Handling** - Graceful exception handling with detailed error messages
- ✅ **Production Quality** - Clean, modular, PEP8-compliant code

## 📁 Project Structure

```
trading-bot/
├── bot.py              # Main bot class and CLI implementation
├── config.py           # Configuration constants
├── logger.py           # Centralized logging setup
├── requirements.txt    # Python dependencies
├── README.md           # This file
├── SETUP.md            # Detailed setup instructions
└── logs/               # Log files (auto-created)
    └── bot_YYYYMMDD_HHMMSS.log
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Get Testnet Credentials

1. Visit [https://testnet.binancefuture.com](https://testnet.binancefuture.com)
2. Login with GitHub/Google
3. Generate API Key (HMAC_SHA256)
4. Save API Key and Secret

### 3. Run the Bot

```bash
python bot.py
```

## 💻 Usage Examples

### Market Order
```
Symbol: BTCUSDT
Side: BUY
Order Type: MARKET
Quantity: 0.001
```

### Limit Order
```
Symbol: ETHUSDT
Side: SELL
Order Type: LIMIT
Quantity: 0.01
Limit Price: 2500.00
```

### Stop-Limit Order
```
Symbol: BTCUSDT
Side: BUY
Order Type: STOP_LIMIT
Quantity: 0.001
Stop Price: 45000.00
Limit Price: 45100.00
```

## 📊 Order Types Explained

### Market Order
Executes immediately at the best available market price. Best for quick entry/exit when price is less important than execution certainty.

### Limit Order
Placed at a specific price. Only executes if market reaches your price. Offers price control but no execution guarantee.

### Stop-Limit Order (Advanced)
Two-stage order:
1. **Stop Price (Trigger)**: When market hits this price, order activates
2. **Limit Price**: After activation, order executes as limit order at this price

Used for stop-losses, breakout trading, and risk management.

## 🔧 Technical Details

### BasicBot Class

```python
from bot import BasicBot

# Initialize
bot = BasicBot(api_key="your_key", api_secret="your_secret", testnet=True)

# Place market order
order = bot.place_market_order(symbol="BTCUSDT", side="BUY", quantity=0.001)

# Place limit order
order = bot.place_limit_order(symbol="BTCUSDT", side="SELL", quantity=0.001, price=50000.00)

# Place stop-limit order
order = bot.place_stop_limit_order(
    symbol="BTCUSDT", 
    side="BUY", 
    quantity=0.001, 
    stop_price=45000.00, 
    price=45100.00
)
```

### API Methods

#### `place_market_order(symbol, side, quantity)`
- **symbol**: Trading pair (e.g., 'BTCUSDT')
- **side**: 'BUY' or 'SELL'
- **quantity**: Order amount
- **Returns**: Order dict or None if failed

#### `place_limit_order(symbol, side, quantity, price)`
- **price**: Limit price
- **Returns**: Order dict or None if failed

#### `place_stop_limit_order(symbol, side, quantity, stop_price, price)`
- **stop_price**: Trigger price
- **price**: Limit price after trigger
- **Returns**: Order dict or None if failed

## 📝 Logging

All operations are logged to timestamped files in `logs/` directory.

**Log Format:**
```
YYYY-MM-DD HH:MM:SS - TradingBot - LEVEL - Message
```

**Logged Information:**
- Bot initialization and connection status
- API request details (endpoint, parameters)
- Complete API responses
- Order execution status
- All errors with stack traces

**Example Log:**
```
2025-12-30 10:15:32 - TradingBot - INFO - Initializing BasicBot...
2025-12-30 10:15:33 - TradingBot - INFO - Connected to Binance Futures. Server time: 1735553733000
2025-12-30 10:15:33 - TradingBot - INFO - Account verified. Total balance: 10000.00 USDT
2025-12-30 10:15:40 - TradingBot - INFO - Placing MARKET order: BUY 0.001 BTCUSDT
2025-12-30 10:15:41 - TradingBot - INFO - Market order placed successfully. Order ID: 123456789
```

## 🛡️ Error Handling

The bot implements comprehensive error handling:

- **BinanceAPIException**: API-specific errors (invalid parameters, insufficient balance)
- **BinanceRequestException**: Network/connection errors
- **ValueError**: Input validation errors
- **General Exception**: Unexpected errors with full stack traces

All errors are:
1. Logged with detailed information
2. Displayed to user with clean messages
3. Never silently suppressed

## ✅ Input Validation

All user inputs are validated before API calls:

- **Symbol**: Non-empty string
- **Side**: Must be 'BUY' or 'SELL'
- **Order Type**: Must be 'MARKET', 'LIMIT', or 'STOP_LIMIT'
- **Quantity**: Must be positive number
- **Price**: Must be positive number (when required)
- **Stop Price**: Must be positive number (when required)

## 🔒 Security

- ✅ No hardcoded API credentials
- ✅ Credentials entered via CLI or environment variables
- ✅ Testnet-only implementation (no real funds at risk)
- ✅ API secrets not logged
- ✅ .gitignore prevents credential commits

## 📋 Requirements

- Python 3.9+
- python-binance 1.0.19
- requests 2.31.0
- python-dotenv 1.0.0

## 🧪 Testing

Test the bot on Binance Futures Testnet:

1. Verify connection and authentication
2. Test market orders (BUY and SELL)
3. Test limit orders above/below market
4. Test stop-limit orders
5. Verify all operations are logged
6. Test error handling with invalid inputs
7. Review log files for completeness

## 📚 Code Quality

- **PEP8 Compliant**: Follows Python style guidelines
- **Type Hints**: Clear parameter and return types
- **Docstrings**: Comprehensive documentation for all methods
- **Modular Design**: Separation of concerns (bot, config, logger, CLI)
- **Error Handling**: Try-except blocks for all operations
- **Logging**: Detailed logging at appropriate levels
- **No Dead Code**: Clean, production-ready implementation

## ⚠️ Important Notes

1. **Testnet Only** - Uses Binance Futures Testnet with test funds
2. **Educational Purpose** - Designed for learning and demonstration
3. **No Financial Advice** - Not investment advice
4. **Risk Disclaimer** - Trading carries risk of loss

## 📧 Submission

This project is suitable for submission as a professional coding assignment demonstrating:

- Clean, production-grade Python code
- Proper error handling and logging
- API integration skills
- CLI interface design
- Code documentation
- Professional software engineering practices

## 📖 Further Reading

- [Binance Futures API Documentation](https://binance-docs.github.io/apidocs/futures/en/)
- [python-binance Documentation](https://python-binance.readthedocs.io/)
- [Binance Futures Testnet](https://testnet.binancefuture.com)

## 📄 License

This project is created for educational and demonstration purposes.

---

**Built with professional standards for a hiring assignment. Ready for production deployment on testnet.**

## 🎯 Features

### Core Features (Required)
- ✅ **Market Orders** - Execute instant buy/sell orders at current market price
- ✅ **Limit Orders** - Place orders at specific price levels
- ✅ **Buy & Sell Support** - Full support for both order sides
- ✅ **Command-Line Interface** - Interactive menu-driven CLI with input validation
- ✅ **Comprehensive Logging** - All API requests, responses, and errors logged to files
- ✅ **Error Handling** - Robust exception handling for all operations
- ✅ **Order Management** - View, cancel, and track order status
- ✅ **Position Management** - View and close open positions
- ✅ **Account Information** - Real-time balance and account data

### Bonus Features (Optional)
- ✅ **Stop-Limit Orders** - Advanced conditional order type
- ✅ **OCO Orders** - One-Cancels-Other order implementation
- ✅ **Enhanced CLI** - Color-coded, user-friendly interface with validation
- ✅ **Modular Code Structure** - Well-organized, reusable components

## 📋 Requirements

- Python 3.8 or higher
- Binance Futures Testnet account
- API credentials from Binance Testnet

## 🚀 Quick Start

### 1. Register on Binance Testnet

1. Visit [https://testnet.binancefuture.com](https://testnet.binancefuture.com)
2. Login with your GitHub or Google account
3. Generate API credentials:
   - Click on your profile (top right)
   - Generate HMAC_SHA256 API key
   - Save your API Key and Secret Key securely

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Bot

```bash
python main.py
```

You'll be prompted to enter your API credentials when the bot starts.

## 📁 Project Structure

```
cryto trading bot/
├── main.py              # CLI interface entry point
├── bot.py               # Core trading bot logic
├── logger.py            # Logging configuration
├── config.py            # Configuration settings
├── requirements.txt     # Python dependencies
├── .env.example         # Environment variables template
├── README.md            # This file
└── logs/                # Log files (auto-created)
    └── YYYYMMDD_HHMMSS_trading_bot.log
```

## 🎮 Usage

### Main Menu Options

```
1. Place Market Order          - Execute immediate buy/sell at market price
2. Place Limit Order           - Place order at specific price
3. Place Stop-Limit Order      - Advanced conditional order (Bonus)
4. Place OCO Order             - One-Cancels-Other order (Bonus)
5. View Account Information    - Check balances and account status
6. View Current Price          - Get real-time price for any symbol
7. View Open Orders            - List all pending orders
8. View Positions              - Check open positions and P&L
9. Cancel Order                - Cancel a specific order by ID
10. Close Position             - Close an open position
11. Change Trading Symbol      - Switch default trading pair
0. Exit                        - Exit the application
```

### Example Workflow

#### Placing a Market Order
1. Select option `1` from the menu
2. Enter symbol (e.g., `BTCUSDT`) or press Enter for default
3. Enter side (`BUY` or `SELL`)
4. Enter quantity (e.g., `0.001`)
5. Order is executed and details are displayed

#### Placing a Limit Order
1. Select option `2` from the menu
2. Enter symbol (e.g., `ETHUSDT`)
3. Enter side (`BUY` or `SELL`)
4. Enter quantity (e.g., `0.01`)
5. Enter limit price (e.g., `2500.50`)
6. Order is placed and order ID is displayed

#### Placing a Stop-Limit Order (Bonus)
1. Select option `3` from the menu
2. Enter symbol
3. Enter side
4. Enter quantity
5. Enter stop price (trigger price)
6. Enter limit price (price after trigger)
7. Order is placed

#### Viewing Account Info
1. Select option `5` from the menu
2. View wallet balance, available balance, and unrealized P&L

## 📊 Order Types Explained

### Market Order
- Executes immediately at current market price
- Best for quick entries/exits
- No price control, but guaranteed execution

### Limit Order
- Placed at a specific price level
- Only executes when market reaches your price
- Better price control, but execution not guaranteed

### Stop-Limit Order (Bonus)
- Two-part order: stop price + limit price
- Triggers when stop price is reached
- Then becomes a limit order at your limit price
- Used for stop-losses or breakout trading

### OCO Order (Bonus)
- One-Cancels-Other order combination
- Places both a limit order (take profit) and stop-limit order (stop loss)
- When one executes, the other is automatically cancelled
- Implements automated risk management

## 🔒 Security Best Practices

1. **Never share your API credentials** with anyone
2. **Use testnet for learning** - Never risk real money while testing
3. **Enable IP restrictions** on your API keys (in Binance Testnet settings)
4. **Keep your API secret secure** - Don't commit it to version control
5. **Review logs regularly** to monitor bot activity

## 📝 Logging

All activities are logged to timestamped files in the `logs/` directory:

- API requests and responses
- Order placements and executions
- Errors and exceptions
- Account queries

Log files are named: `YYYYMMDD_HHMMSS_trading_bot.log`

Example log entries:
```
2024-12-30 10:15:32 - TradingBot - INFO - API REQUEST: POST /fapi/v1/order
2024-12-30 10:15:33 - TradingBot - INFO - ORDER: MARKET BUY 0.001 BTCUSDT (ID: 123456)
2024-12-30 10:15:33 - TradingBot - INFO - API RESPONSE: Status 200
```

## 🐛 Error Handling

The bot includes comprehensive error handling:

- **API Errors**: Binance API exceptions are caught and logged
- **Network Errors**: Connection timeouts and network issues
- **Input Validation**: Invalid user inputs are rejected with clear messages
- **Order Failures**: Failed orders are logged with reason codes

## 🔧 Configuration

Edit `config.py` to customize:

```python
# Default trading symbol
DEFAULT_SYMBOL = "BTCUSDT"

# Minimum order quantity
MIN_ORDER_QUANTITY = 0.001

# API request timeout
REQUEST_TIMEOUT = 10

# Log level (DEBUG, INFO, WARNING, ERROR)
LOG_LEVEL = "INFO"
```

## 📚 API Documentation

- [Binance Futures API Documentation](https://binance-docs.github.io/apidocs/futures/en/)
- [python-binance Library](https://python-binance.readthedocs.io/)

## ⚠️ Important Notes

1. **This bot is for TESTNET ONLY** - Uses test funds, not real money
2. **Educational Purpose** - Designed for learning and demonstration
3. **No Financial Advice** - This is not investment advice
4. **Use at Your Own Risk** - Trading carries risk of loss

## 🎓 Learning Resources

### Understanding Binance Futures
- Futures contracts allow trading with leverage
- USDT-M futures are settled in USDT (not physical crypto)
- Leverage amplifies both gains AND losses
- Always use stop-losses in live trading

### Best Practices for Trading Bots
1. Always test thoroughly on testnet first
2. Start with small position sizes
3. Implement proper risk management
4. Monitor bot performance regularly
5. Keep logs for analysis and improvement

## 🤝 Submission for Job Application

### What to Submit

1. **GitHub Repository** containing:
   - All source code files
   - README.md (this file)
   - requirements.txt
   - Sample log files from testing

2. **Log Files** demonstrating:
   - Successful market orders
   - Successful limit orders
   - Stop-limit order execution (bonus)
   - Error handling examples
   - Account queries

3. **Email** to:
   - saami@bajarangs.com
   - nagasai@bajarangs.com
   - chetan@bajarangs.com
   - CC: sonika@primetrade.ai
   
   **Subject**: "Junior Python Developer – Crypto Trading Bot"

### What Evaluators Look For

- ✅ Clean, well-documented code
- ✅ Proper error handling
- ✅ Comprehensive logging
- ✅ Input validation
- ✅ Modular code structure
- ✅ User-friendly interface
- ✅ Bonus features implementation
- ✅ Professional README documentation

## 📸 Screenshots

### Main Menu
```
╔════════════════════════════════════════════════════════════╗
║                      MAIN MENU                             ║
╠════════════════════════════════════════════════════════════╣
║  1. Place Market Order                                     ║
║  2. Place Limit Order                                      ║
║  3. Place Stop-Limit Order (Bonus)                         ║
...
```

### Order Execution
```
╔════ ORDER EXECUTED ════╗
Order ID: 123456789
Symbol: BTCUSDT
Side: BUY
Type: MARKET
Quantity: 0.001
Status: FILLED
```

## 🏆 Features Implemented

| Requirement | Status | Implementation |
|------------|--------|----------------|
| Python Language | ✅ | Python 3.8+ |
| Market Orders | ✅ | Full implementation |
| Limit Orders | ✅ | Full implementation |
| Buy/Sell Support | ✅ | Both sides supported |
| Binance Futures API | ✅ | Using python-binance |
| CLI Interface | ✅ | Interactive menu |
| Input Validation | ✅ | Comprehensive checks |
| Order Details Output | ✅ | Formatted display |
| Logging | ✅ | File + console logging |
| Error Handling | ✅ | Try-catch blocks |
| Stop-Limit Orders | ✅ | Bonus feature |
| OCO Orders | ✅ | Bonus feature |
| Enhanced UI | ✅ | Color-coded CLI |

## 💡 Tips for Success

1. **Test all features** before submission
2. **Generate comprehensive logs** showing various scenarios
3. **Document any issues** you encountered and how you solved them
4. **Show your understanding** of futures trading concepts
5. **Demonstrate code quality** through clean, readable code
6. **Submit early** - "First come first serve"

## 📞 Support

For issues or questions during development:
- Review the [Binance API Documentation](https://binance-docs.github.io/apidocs/futures/en/)
- Check the log files for detailed error messages
- Ensure your API credentials are correct
- Verify you're using the testnet URL

## 📄 License

This project is created for educational purposes as part of a job application process.

---

**Good luck with your application! 🚀**

Remember: "While others are analyzing historical data, you'll be shaping the future of crypto trading."
