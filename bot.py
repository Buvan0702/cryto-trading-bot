"""
Binance Futures Trading Bot - Production Grade
Supports Market, Limit, and Stop-Limit orders on Binance Futures Testnet (USDT-M)
"""
import sys
from binance.client import Client
from binance.exceptions import BinanceAPIException, BinanceRequestException
from logger import setup_logger
from config import (
    TESTNET_API_URL,
    ORDER_TYPE_MARKET,
    ORDER_TYPE_LIMIT,
    ORDER_TYPE_STOP,
    SIDE_BUY,
    SIDE_SELL,
    TIME_IN_FORCE_GTC,
    VALID_ORDER_TYPES,
    VALID_SIDES
)


class BasicBot:
    """
    Professional trading bot for Binance Futures Testnet.
    Supports Market, Limit, and Stop-Limit orders.
    """
    
    def __init__(self, api_key, api_secret, testnet=True):
        """
        Initialize the trading bot with API credentials.
        
        Args:
            api_key (str): Binance API key
            api_secret (str): Binance API secret key
            testnet (bool): Use testnet environment (default: True)
        
        Raises:
            Exception: If connection to Binance API fails
        """
        self.logger = setup_logger()
        self.testnet = testnet
        
        try:
            self.logger.info("Initializing BasicBot...")
            self.logger.debug(f"Testnet mode: {testnet}")
            
            # Initialize Binance client
            self.client = Client(api_key, api_secret, testnet=testnet)
            
            # Configure for Futures trading on testnet
            if testnet:
                self.client.API_URL = TESTNET_API_URL
                self.logger.info("Configured for Binance Futures Testnet")
            
            # Test connection
            self._test_connection()
            self.logger.info("BasicBot initialized successfully")
            
        except BinanceAPIException as e:
            self.logger.error(f"Binance API error during initialization: {e.message}")
            raise
        except Exception as e:
            self.logger.error(f"Failed to initialize bot: {str(e)}")
            raise
    
    def _test_connection(self):
        """
        Test API connection and log server status.
        
        Raises:
            Exception: If connection test fails
        """
        try:
            self.logger.info("Testing API connection...")
            server_time = self.client.futures_time()
            self.logger.info(f"Connected to Binance Futures. Server time: {server_time['serverTime']}")
            
            # Get account info to verify credentials
            account = self.client.futures_account()
            balance = account.get('totalWalletBalance', 'N/A')
            self.logger.info(f"Account verified. Total balance: {balance} USDT")
            
        except BinanceAPIException as e:
            self.logger.error(f"API connection test failed: {e.message}")
            raise
        except Exception as e:
            self.logger.error(f"Connection test failed: {str(e)}")
            raise
    
    def place_market_order(self, symbol, side, quantity):
        """
        Place a market order on Binance Futures.
        
        Args:
            symbol (str): Trading pair (e.g., 'BTCUSDT')
            side (str): Order side ('BUY' or 'SELL')
            quantity (float): Order quantity
        
        Returns:
            dict: Order response with order details, or None if failed
        """
        try:
            self.logger.info(f"Placing MARKET order: {side} {quantity} {symbol}")
            
            # Log API request intent
            self.logger.debug(f"API Request: POST /fapi/v1/order")
            self.logger.debug(f"Parameters: symbol={symbol}, side={side}, type=MARKET, quantity={quantity}")
            
            # Place order via Binance API
            order = self.client.futures_create_order(
                symbol=symbol,
                side=side,
                type=ORDER_TYPE_MARKET,
                quantity=quantity
            )
            
            # Log full response
            self.logger.info(f"Market order placed successfully. Order ID: {order['orderId']}")
            self.logger.debug(f"Full API Response: {order}")
            
            return order
            
        except BinanceAPIException as e:
            self.logger.error(f"Binance API error placing market order: {e.message}")
            self.logger.error(f"Error code: {e.code}, Status: {e.status_code}")
            return None
        except BinanceRequestException as e:
            self.logger.error(f"Binance request error: {str(e)}")
            return None
        except Exception as e:
            self.logger.error(f"Unexpected error placing market order: {str(e)}", exc_info=True)
            return None
    
    def place_limit_order(self, symbol, side, quantity, price):
        """
        Place a limit order on Binance Futures.
        
        Args:
            symbol (str): Trading pair (e.g., 'BTCUSDT')
            side (str): Order side ('BUY' or 'SELL')
            quantity (float): Order quantity
            price (float): Limit price
        
        Returns:
            dict: Order response with order details, or None if failed
        """
        try:
            self.logger.info(f"Placing LIMIT order: {side} {quantity} {symbol} @ {price}")
            
            # Log API request intent
            self.logger.debug(f"API Request: POST /fapi/v1/order")
            self.logger.debug(f"Parameters: symbol={symbol}, side={side}, type=LIMIT, quantity={quantity}, price={price}, timeInForce=GTC")
            
            # Place order via Binance API
            order = self.client.futures_create_order(
                symbol=symbol,
                side=side,
                type=ORDER_TYPE_LIMIT,
                quantity=quantity,
                price=price,
                timeInForce=TIME_IN_FORCE_GTC
            )
            
            # Log full response
            self.logger.info(f"Limit order placed successfully. Order ID: {order['orderId']}")
            self.logger.debug(f"Full API Response: {order}")
            
            return order
            
        except BinanceAPIException as e:
            self.logger.error(f"Binance API error placing limit order: {e.message}")
            self.logger.error(f"Error code: {e.code}, Status: {e.status_code}")
            return None
        except BinanceRequestException as e:
            self.logger.error(f"Binance request error: {str(e)}")
            return None
        except Exception as e:
            self.logger.error(f"Unexpected error placing limit order: {str(e)}", exc_info=True)
            return None
    
    def place_stop_limit_order(self, symbol, side, quantity, stop_price, price):
        """
        Place a stop-limit order on Binance Futures.
        
        A stop-limit order will be placed at the limit price once the stop price is triggered.
        
        Args:
            symbol (str): Trading pair (e.g., 'BTCUSDT')
            side (str): Order side ('BUY' or 'SELL')
            quantity (float): Order quantity
            stop_price (float): Stop/trigger price
            price (float): Limit price (after stop is triggered)
        
        Returns:
            dict: Order response with order details, or None if failed
        """
        try:
            self.logger.info(f"Placing STOP-LIMIT order: {side} {quantity} {symbol}")
            self.logger.info(f"Stop Price: {stop_price}, Limit Price: {price}")
            
            # Log API request intent
            self.logger.debug(f"API Request: POST /fapi/v1/order")
            self.logger.debug(f"Parameters: symbol={symbol}, side={side}, type=STOP, quantity={quantity}, stopPrice={stop_price}, price={price}, timeInForce=GTC")
            
            # Place order via Binance API
            order = self.client.futures_create_order(
                symbol=symbol,
                side=side,
                type=ORDER_TYPE_STOP,  # STOP type for stop-limit orders
                quantity=quantity,
                price=price,
                stopPrice=stop_price,
                timeInForce=TIME_IN_FORCE_GTC
            )
            
            # Log full response
            self.logger.info(f"Stop-limit order placed successfully. Order ID: {order['orderId']}")
            self.logger.debug(f"Full API Response: {order}")
            
            return order
            
        except BinanceAPIException as e:
            self.logger.error(f"Binance API error placing stop-limit order: {e.message}")
            self.logger.error(f"Error code: {e.code}, Status: {e.status_code}")
            return None
        except BinanceRequestException as e:
            self.logger.error(f"Binance request error: {str(e)}")
            return None
        except Exception as e:
            self.logger.error(f"Unexpected error placing stop-limit order: {str(e)}", exc_info=True)
            return None
    
    def get_account_info(self):
        """
        Get and return account information.
        
        Returns:
            dict: Account information including balances, or None if failed
        """
        try:
            account = self.client.futures_account()
            self.logger.info("Account information retrieved successfully")
            return account
        except BinanceAPIException as e:
            self.logger.error(f"API error getting account info: {e}")
            return None
        except Exception as e:
            self.logger.error(f"Error getting account info: {e}")
            return None
    
    def get_symbol_info(self, symbol):
        """
        Get trading rules for a symbol.
        
        Args:
            symbol (str): Trading pair (e.g., 'BTCUSDT')
        
        Returns:
            dict: Symbol information, or None if failed
        """
        try:
            exchange_info = self.client.futures_exchange_info()
            for s in exchange_info['symbols']:
                if s['symbol'] == symbol:
                    self.logger.info(f"Symbol info retrieved for {symbol}")
                    return s
            self.logger.warning(f"Symbol {symbol} not found")
            return None
        except Exception as e:
            self.logger.error(f"Error getting symbol info: {e}")
            return None
    
    def get_current_price(self, symbol):
        """
        Get current market price for a symbol.
        
        Args:
            symbol (str): Trading pair (e.g., 'BTCUSDT')
        
        Returns:
            float: Current price, or None if failed
        """
        try:
            ticker = self.client.futures_symbol_ticker(symbol=symbol)
            price = float(ticker['price'])
            self.logger.info(f"Current price for {symbol}: {price}")
            return price
        except Exception as e:
            self.logger.error(f"Error getting price for {symbol}: {e}")
            return None
    
    def get_order_status(self, symbol, order_id):
        """
        Get status of a specific order.
        
        Args:
            symbol (str): Trading pair
            order_id (int): Order ID
        
        Returns:
            dict: Order status information, or None if failed
        """
        try:
            order = self.client.futures_get_order(symbol=symbol, orderId=order_id)
            status = order.get('status')
            self.logger.info(f"Order {order_id} status: {status}")
            return order
        except Exception as e:
            self.logger.error(f"Error getting order status: {str(e)}")
            return None
    
    def cancel_order(self, symbol, order_id):
        """
        Cancel a specific order.
        
        Args:
            symbol (str): Trading pair
            order_id (int): Order ID
        
        Returns:
            dict: Cancellation response, or None if failed
        """
        try:
            result = self.client.futures_cancel_order(symbol=symbol, orderId=order_id)
            self.logger.info(f"✓ Order {order_id} cancelled successfully")
            return result
        except Exception as e:
            self.logger.error(f"Error cancelling order: {str(e)}")
            return None
    
    def get_open_orders(self, symbol=None):
        """
        Get all open orders or for a specific symbol.
        
        Args:
            symbol (str, optional): Trading pair. If None, returns all open orders.
        
        Returns:
            list: Open orders, or None if failed
        """
        try:
            if symbol:
                orders = self.client.futures_get_open_orders(symbol=symbol)
            else:
                orders = self.client.futures_get_open_orders()
            
            self.logger.info(f"Retrieved {len(orders)} open orders")
            return orders
        except Exception as e:
            self.logger.error(f"Error getting open orders: {str(e)}")
            return None
    
    def get_position_info(self, symbol=None):
        """
        Get current position information.
        
        Args:
            symbol (str, optional): Trading pair. If None, returns all positions.
        
        Returns:
            list: Position information, or None if failed
        """
        try:
            positions = self.client.futures_position_information(symbol=symbol)
            self.logger.info(f"Retrieved position info for {symbol if symbol else 'all symbols'}")
            return positions
        except Exception as e:
            self.logger.error(f"Error getting position info: {str(e)}")
            return None


# ============================================================================
# CLI IMPLEMENTATION
# ============================================================================

def validate_side(side_input):
    """
    Validate order side input.
    
    Args:
        side_input (str): User input for order side
    
    Returns:
        str: Validated side ('BUY' or 'SELL')
    
    Raises:
        ValueError: If side is invalid
    """
    side = side_input.strip().upper()
    if side not in VALID_SIDES:
        raise ValueError(f"Invalid side. Must be BUY or SELL.")
    return side


def validate_order_type(order_type_input):
    """
    Validate order type input.
    
    Args:
        order_type_input (str): User input for order type
    
    Returns:
        str: Validated order type
    
    Raises:
        ValueError: If order type is invalid
    """
    order_type = order_type_input.strip().upper()
    if order_type not in VALID_ORDER_TYPES:
        raise ValueError(f"Invalid order type. Must be MARKET, LIMIT, or STOP_LIMIT.")
    return order_type


def validate_positive_float(value_input, field_name):
    """
    Validate that input is a positive float.
    
    Args:
        value_input (str): User input
        field_name (str): Name of the field for error messages
    
    Returns:
        float: Validated positive float value
    
    Raises:
        ValueError: If value is not a positive number
    """
    try:
        value = float(value_input.strip())
        if value <= 0:
            raise ValueError(f"{field_name} must be greater than 0.")
        return value
    except ValueError as e:
        if "could not convert" in str(e):
            raise ValueError(f"{field_name} must be a valid number.")
        raise


def validate_symbol(symbol_input):
    """
    Validate trading symbol format.
    
    Args:
        symbol_input (str): User input for symbol
    
    Returns:
        str: Validated and formatted symbol
    
    Raises:
        ValueError: If symbol format is invalid
    """
    if not symbol_input:
        raise ValueError("Symbol cannot be empty")
    
    symbol = symbol_input.strip().upper()
    
    # Basic format validation (should end with USDT for USDT-M futures)
    if not symbol.endswith('USDT'):
        raise ValueError(f"Invalid symbol: {symbol}. Must be a USDT pair (e.g., BTCUSDT, ETHUSDT, SOLUSDT)")
    
    if len(symbol) < 6:  # Minimum: BTUSDT (6 chars)
        raise ValueError(f"Invalid symbol: {symbol}")
    
    return symbol


def get_user_input():
    """
    Get and validate trading parameters from user via CLI.
    
    Returns:
        dict: Validated trading parameters
    
    Raises:
        KeyboardInterrupt: If user cancels input
        ValueError: If validation fails
    """
    print("\n" + "="*60)
    print("BINANCE FUTURES TRADING BOT - ORDER PLACEMENT")
    print("="*60)
    
    # Get API credentials
    print("\nEnter your Binance Testnet API credentials:")
    api_key = input("API Key: ").strip()
    api_secret = input("API Secret: ").strip()
    
    if not api_key or not api_secret:
        raise ValueError("API credentials cannot be empty.")
    
    # Get trading parameters
    print("\nEnter order parameters:")
    symbol = input("Symbol (e.g., BTCUSDT): ").strip().upper()
    if not symbol:
        raise ValueError("Symbol cannot be empty.")
    
    side = validate_side(input("Side (BUY/SELL): "))
    order_type = validate_order_type(input("Order Type (MARKET/LIMIT/STOP_LIMIT): "))
    quantity = validate_positive_float(input("Quantity: "), "Quantity")
    
    # Get price parameters based on order type
    price = None
    stop_price = None
    
    if order_type == "LIMIT":
        price = validate_positive_float(input("Limit Price: "), "Limit Price")
    
    elif order_type == "STOP_LIMIT":
        stop_price = validate_positive_float(input("Stop Price (trigger): "), "Stop Price")
        price = validate_positive_float(input("Limit Price: "), "Limit Price")
    
    return {
        'api_key': api_key,
        'api_secret': api_secret,
        'symbol': symbol,
        'side': side,
        'order_type': order_type,
        'quantity': quantity,
        'price': price,
        'stop_price': stop_price
    }


def display_order_result(order):
    """
    Display order execution result in a clean, professional format.
    
    Args:
        order (dict): Order response from Binance API
    """
    if order is None:
        print("\n" + "="*60)
        print("ORDER FAILED")
        print("="*60)
        print("Check logs for detailed error information.")
        return
    
    print("\n" + "="*60)
    print("ORDER EXECUTED SUCCESSFULLY")
    print("="*60)
    print(f"Order ID:       {order.get('orderId')}")
    print(f"Symbol:         {order.get('symbol')}")
    print(f"Side:           {order.get('side')}")
    print(f"Type:           {order.get('type')}")
    print(f"Quantity:       {order.get('origQty')}")
    print(f"Status:         {order.get('status')}")
    
    if order.get('price'):
        print(f"Price:          {order.get('price')}")
    
    if order.get('stopPrice'):
        print(f"Stop Price:     {order.get('stopPrice')}")
    
    if order.get('executedQty'):
        print(f"Executed Qty:   {order.get('executedQty')}")
    
    print(f"Timestamp:      {order.get('updateTime')}")
    print("="*60)


def main():
    """
    Main CLI application entry point.
    Handles user input, order placement, and error display.
    """
    logger = setup_logger()
    
    try:
        # Get user input
        params = get_user_input()
        
        # Initialize bot
        print("\nInitializing trading bot...")
        bot = BasicBot(
            api_key=params['api_key'],
            api_secret=params['api_secret'],
            testnet=True
        )
        
        print("Bot initialized successfully.\n")
        print(f"Placing {params['order_type']} {params['side']} order...")
        
        # Place order based on type
        order = None
        
        if params['order_type'] == "MARKET":
            order = bot.place_market_order(
                symbol=params['symbol'],
                side=params['side'],
                quantity=params['quantity']
            )
        
        elif params['order_type'] == "LIMIT":
            order = bot.place_limit_order(
                symbol=params['symbol'],
                side=params['side'],
                quantity=params['quantity'],
                price=params['price']
            )
        
        elif params['order_type'] == "STOP_LIMIT":
            order = bot.place_stop_limit_order(
                symbol=params['symbol'],
                side=params['side'],
                quantity=params['quantity'],
                stop_price=params['stop_price'],
                price=params['price']
            )
        
        # Display result
        display_order_result(order)
        
    except KeyboardInterrupt:
        print("\n\nOperation cancelled by user.")
        logger.info("User cancelled operation")
        sys.exit(0)
    
    except ValueError as e:
        print(f"\nValidation Error: {str(e)}")
        logger.error(f"Validation error: {str(e)}")
        sys.exit(1)
    
    except Exception as e:
        print(f"\nError: {str(e)}")
        logger.error(f"Unexpected error in main: {str(e)}", exc_info=True)
        sys.exit(1)


if __name__ == "__main__":
    main()

