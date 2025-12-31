# 🚀 QUICK START GUIDE

## Get Started in 3 Minutes!

### Step 1: Get Testnet Credentials (2 minutes)
1. Go to: https://testnet.binancefuture.com
2. Login with GitHub or Google
3. Click on API Management
4. Generate New Key (select HMAC_SHA256)
5. Save your API Key and Secret (you'll need these!)

### Step 2: Test the Bot (1 minute)

#### Option A: Command Line Interface (Simplest)
```bash
cd "c:\Users\buvan\Downloads\cryto trading bot"
python bot.py
```

**Follow the prompts:**
- Enter API Key
- Enter API Secret  
- Symbol: `BTCUSDT`
- Side: `BUY`
- Order Type: `MARKET`
- Quantity: `0.001`

**Done!** Your order will be placed on the testnet.

#### Option B: Web Interface (Coolest)

**Terminal 1 - Start API Server:**
```bash
cd "c:\Users\buvan\Downloads\cryto trading bot"
python api_server.py
```

**Terminal 2 - Start Web UI:**
```bash
cd "c:\Users\buvan\Downloads\cryto trading bot\trading-ui"
npm run dev
```

**Open in Browser:**
- Go to: http://localhost:5173
- Enter your API credentials
- Click "Connect"
- Start trading! 🎉

---

## 📸 What to Expect

### CLI Output:
```
============================================================
BINANCE FUTURES TRADING BOT - ORDER PLACEMENT
============================================================

Enter your Binance Testnet API credentials:
API Key: ***
API Secret: ***

Enter order parameters:
Symbol (e.g., BTCUSDT): BTCUSDT
Side (BUY/SELL): BUY
Order Type (MARKET/LIMIT/STOP_LIMIT): MARKET
Quantity: 0.001

Initializing trading bot...
Bot initialized successfully.

Placing MARKET BUY order...

============================================================
ORDER EXECUTED SUCCESSFULLY
============================================================
Order ID:       123456789
Symbol:         BTCUSDT
Side:           BUY
Type:           MARKET
Quantity:       0.001
Status:         FILLED
============================================================
```

### Web UI:
- Modern glassmorphic design
- 3D animated background
- Real-time price updates
- Activity log with all your orders
- Easy-to-use trading panel

---

## 📝 Log Files

Check `logs/` directory for detailed logs:
```
logs/bot_20231231_143022.log
```

Every action is logged for debugging and verification.

---

## ❓ Troubleshooting

### Issue: "Invalid API credentials"
**Solution:** Make sure you're using credentials from testnet.binancefuture.com (NOT regular Binance)

### Issue: "Port already in use"
**Solution:** 
- API Server: Change port in api_server.py (line 217)
- UI: Change port in vite.config.js

### Issue: "Module not found"
**Solution:** 
```bash
# For Python
pip install -r requirements.txt

# For UI
cd trading-ui
npm install
```

---

## 🎯 Test Examples

### Market Order (Instant)
```
Symbol: BTCUSDT
Side: BUY
Order Type: MARKET
Quantity: 0.001
```

### Limit Order (Price Control)
```
Symbol: ETHUSDT
Side: SELL
Order Type: LIMIT
Quantity: 0.01
Limit Price: 2500.00
```

### Stop-Limit Order (Advanced)
```
Symbol: BTCUSDT
Side: BUY
Order Type: STOP_LIMIT
Quantity: 0.001
Stop Price: 45000.00
Limit Price: 45100.00
```

---

## ✅ Ready to Submit!

Once you've tested:
1. Check the `logs/` folder for log files
2. Take screenshots of successful orders (optional)
3. Email everything to the recruitment team

**Good luck!** 🚀
