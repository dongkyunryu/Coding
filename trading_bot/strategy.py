# -*- coding: utf-8 -*-
"""Trading strategies using technical indicators."""
import pandas as pd
import ta


def apply_indicators(df: pd.DataFrame) -> pd.DataFrame:
    """Add RSI and moving averages to the DataFrame."""
    df = df.copy()
    df["rsi"] = ta.momentum.rsi(df["종가"], window=14)
    df["ma5"] = df["종가"].rolling(window=5).mean()
    df["ma20"] = df["종가"].rolling(window=20).mean()
    return df


def generate_signals(df: pd.DataFrame) -> pd.DataFrame:
    """Generate trading signals based on MA crossovers and RSI."""
    df = apply_indicators(df)
    df["signal"] = 0
    buy_cond = (df["ma5"] > df["ma20"]) & (df["ma5"].shift(1) <= df["ma20"].shift(1))
    sell_cond = (df["ma5"] < df["ma20"]) & (df["ma5"].shift(1) >= df["ma20"].shift(1))
    df.loc[buy_cond, "signal"] = 1
    df.loc[sell_cond, "signal"] = -1
    return df

