# -*- coding: utf-8 -*-
"""Broker interface for placing orders."""
from abc import ABC, abstractmethod
from typing import Dict


class Broker(ABC):
    """Abstract base Broker class."""

    @abstractmethod
    def buy(self, ticker: str, quantity: int) -> Dict:
        pass

    @abstractmethod
    def sell(self, ticker: str, quantity: int) -> Dict:
        pass


class PaperBroker(Broker):
    """Simulated broker for paper trading."""

    def __init__(self, cash: float = 1_000_000):
        self.cash = cash
        self.positions = {}

    def buy(self, ticker: str, quantity: int) -> Dict:
        self.positions[ticker] = self.positions.get(ticker, 0) + quantity
        return {"action": "buy", "ticker": ticker, "qty": quantity}

    def sell(self, ticker: str, quantity: int) -> Dict:
        self.positions[ticker] = self.positions.get(ticker, 0) - quantity
        return {"action": "sell", "ticker": ticker, "qty": quantity}

