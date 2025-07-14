# -*- coding: utf-8 -*-
"""Data collection utilities for stock data and news."""
from datetime import datetime
from typing import List

import pandas as pd
import requests
from bs4 import BeautifulSoup
from pykrx import stock


def get_stock_data(ticker: str, start: str, end: str) -> pd.DataFrame:
    """Retrieve OHLCV data for a ticker between start and end date.

    Parameters
    ----------
    ticker : str
        Stock ticker code.
    start : str
        Start date in YYYY-MM-DD format.
    end : str
        End date in YYYY-MM-DD format.
    """
    df = stock.get_market_ohlcv_by_date(start, end, ticker)
    df.index = pd.to_datetime(df.index)
    return df


def get_top_volume_stocks(date: str, market: str = "KOSPI", n: int = 10) -> List[str]:
    """Return top `n` volume tickers for the given date and market."""
    m = {
        "KOSPI": stock.get_market_ticker_list(date, market=market),
        "KOSDAQ": stock.get_market_ticker_list(date, market=market),
    }
    tickers = m.get(market, [])
    volume_data = []
    for t in tickers:
        df = stock.get_market_ohlcv_by_date(date, date, t)
        if not df.empty:
            volume = int(df.iloc[0]["거래량"])
            volume_data.append((t, volume))
    volume_data.sort(key=lambda x: x[1], reverse=True)
    return [t for t, _ in volume_data[:n]]


def fetch_news_headlines(query: str, pages: int = 1) -> List[str]:
    """Fetch news headlines from Naver News."""
    headlines = []
    for page in range(1, pages + 1):
        url = (
            f"https://search.naver.com/search.naver?where=news&query={query}&start={page}"
        )
        resp = requests.get(url, headers={"User-Agent": "Mozilla/5.0"})
        soup = BeautifulSoup(resp.text, "html.parser")
        for title in soup.select("a.news_tit"):
            headlines.append(title.get("title"))
    return headlines


