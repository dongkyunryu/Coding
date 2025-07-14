# -*- coding: utf-8 -*-
"""Example main script to tie everything together."""
from datetime import datetime, timedelta

import matplotlib.pyplot as plt
from matplotlib import rcParams

from data_collection import get_stock_data
from strategy import generate_signals
from backtest import backtest


def main():
    start = (datetime.now() - timedelta(days=90)).strftime("%Y%m%d")
    end = datetime.now().strftime("%Y%m%d")
    ticker = "005930"  # Samsung Electronics example
    df = get_stock_data(ticker, start, end)
    signals = generate_signals(df)
    result = backtest(df, signals)
    print(result.tail())
    rcParams["axes.unicode_minus"] = False
    result["cumulative_return"].plot(title="Cumulative Return")
    plt.show()


if __name__ == "__main__":
    main()

