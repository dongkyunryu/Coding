# -*- coding: utf-8 -*-
"""Simple backtesting module."""
import pandas as pd


def backtest(df: pd.DataFrame, signals: pd.DataFrame) -> pd.DataFrame:
    """Execute backtest with generated signals."""
    df = df.copy()
    df["signal"] = signals["signal"]
    df["position"] = df["signal"].replace(to_replace=0, method="ffill").fillna(0)
    df["strategy_return"] = df["등락률"] / 100 * df["position"].shift(1)
    df["cumulative_return"] = (1 + df["strategy_return"]).cumprod()
    return df

