"""
FastAPI server to connect React frontend with Python trading bot
Enables web-based trading through the bot
"""
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from bot import BasicBot
from logger import setup_logger

# Initialize FastAPI app
app = FastAPI(title="Crypto Trading Bot API", version="1.0.0")

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global bot instance
bot_instance = None
logger = setup_logger()

# Request models
class BotConfig(BaseModel):
    api_key: str
    api_secret: str

class OrderRequest(BaseModel):
    symbol: str = "BTCUSDT"
    side: str
    type: str
    quantity: float
    price: Optional[float] = None
    stopPrice: Optional[float] = None


@app.post("/api/init")
async def initialize_bot(config: BotConfig):
    """Initialize trading bot with API credentials"""
    global bot_instance
    
    try:
        bot_instance = BasicBot(
            api_key=config.api_key,
            api_secret=config.api_secret,
            testnet=True
        )
        logger.info("Bot initialized successfully via API")
        
        return {
            "status": "success",
            "message": "Bot initialized successfully"
        }
    except Exception as e:
        logger.error(f"Failed to initialize bot: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/orders")
async def place_order(order: OrderRequest):
    """Place a trading order"""
    global bot_instance
    
    if not bot_instance:
        raise HTTPException(
            status_code=400,
            detail="Bot not initialized. Call /api/init first."
        )
    
    try:
        logger.info(f"API: Placing {order.type} {order.side} order")
        
        # Route to appropriate order method
        result = None
        
        if order.type == "MARKET":
            result = bot_instance.place_market_order(
                symbol=order.symbol,
                side=order.side,
                quantity=order.quantity
            )
        
        elif order.type == "LIMIT":
            if not order.price:
                raise HTTPException(status_code=400, detail="Price required for LIMIT order")
            
            result = bot_instance.place_limit_order(
                symbol=order.symbol,
                side=order.side,
                quantity=order.quantity,
                price=order.price
            )
        
        elif order.type == "STOP_LIMIT":
            if not order.price or not order.stopPrice:
                raise HTTPException(
                    status_code=400,
                    detail="Price and stopPrice required for STOP_LIMIT order"
                )
            
            result = bot_instance.place_stop_limit_order(
                symbol=order.symbol,
                side=order.side,
                quantity=order.quantity,
                stop_price=order.stopPrice,
                price=order.price
            )
        
        else:
            raise HTTPException(status_code=400, detail="Invalid order type")
        
        if result:
            logger.info(f"API: Order placed successfully - ID: {result.get('orderId')}")
            return {
                "status": "success",
                "message": "Order placed successfully",
                "order": result
            }
        else:
            raise HTTPException(status_code=400, detail="Order placement failed")
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"API: Error placing order: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/account")
async def get_account():
    """Get account information"""
    global bot_instance
    
    if not bot_instance:
        raise HTTPException(status_code=400, detail="Bot not initialized")
    
    try:
        account = bot_instance.get_account_info()
        if account:
            return {
                "status": "success",
                "account": account
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to fetch account info")
    except Exception as e:
        logger.error(f"API: Error fetching account: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/price/{symbol}")
async def get_price(symbol: str = "BTCUSDT"):
    """Get current price for a symbol"""
    global bot_instance
    
    if not bot_instance:
        raise HTTPException(status_code=400, detail="Bot not initialized")
    
    try:
        price = bot_instance.get_current_price(symbol)
        if price:
            return {
                "status": "success",
                "symbol": symbol,
                "price": price
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to fetch price")
    except Exception as e:
        logger.error(f"API: Error fetching price: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/status")
async def get_status():
    """Check if bot is initialized and connected"""
    return {
        "status": "success",
        "initialized": bot_instance is not None,
        "testnet": True
    }


@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "name": "Crypto Trading Bot API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }


if __name__ == "__main__":
    import uvicorn
    
    print("="*60)
    print("Starting Crypto Trading Bot API Server")
    print("="*60)
    print("API Docs: http://localhost:8000/docs")
    print("Frontend: http://localhost:3000")
    print("="*60)
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
