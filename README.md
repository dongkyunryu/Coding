# Coding Project

This repository includes a simple prototype of a stock trading bot for the Korean stock market. The bot fetches data using `pykrx`, applies a moving-average based strategy, and performs a basic backtest.

## Modules
- `trading_bot/data_collection.py` – fetch OHLCV data and recent news headlines.
- `trading_bot/strategy.py` – generate trading signals.
- `trading_bot/broker.py` – abstract broker and paper trading implementation.
- `trading_bot/backtest.py` – backtesting helper.
- `trading_bot/main.py` – example usage script.

Install dependencies with `pip install -r requirements.txt`.

This code is for educational purposes only. Always backtest thoroughly before real trading.
