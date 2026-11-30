package com.paysmart.dto.response;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class DashboardAnalyticsResponse {

    private BigDecimal walletBalance;
    private BigDecimal totalReceived;
    private BigDecimal totalSent;
    private long totalTransactions;
    private List<MonthlyTrend> monthlyTrends = new ArrayList<>();
    private List<TransactionResponse> recentTransactions = new ArrayList<>();

    public DashboardAnalyticsResponse() {
        this.walletBalance = BigDecimal.ZERO;
        this.totalReceived = BigDecimal.ZERO;
        this.totalSent = BigDecimal.ZERO;
        this.totalTransactions = 0;
    }

    public DashboardAnalyticsResponse(BigDecimal walletBalance, BigDecimal totalReceived,
                                      BigDecimal totalSent, long totalTransactions,
                                      List<MonthlyTrend> monthlyTrends,
                                      List<TransactionResponse> recentTransactions) {
        this.walletBalance = walletBalance;
        this.totalReceived = totalReceived;
        this.totalSent = totalSent;
        this.totalTransactions = totalTransactions;
        this.monthlyTrends = monthlyTrends;
        this.recentTransactions = recentTransactions;
    }

    public static class MonthlyTrend {
        private String month;
        private BigDecimal moneyIn;
        private BigDecimal moneyOut;

        public MonthlyTrend() {
        }

        public MonthlyTrend(String month, BigDecimal moneyIn, BigDecimal moneyOut) {
            this.month = month;
            this.moneyIn = moneyIn;
            this.moneyOut = moneyOut;
        }

        public String getMonth() {
            return month;
        }

        public void setMonth(String month) {
            this.month = month;
        }

        public BigDecimal getMoneyIn() {
            return moneyIn;
        }

        public void setMoneyIn(BigDecimal moneyIn) {
            this.moneyIn = moneyIn;
        }

        public BigDecimal getMoneyOut() {
            return moneyOut;
        }

        public void setMoneyOut(BigDecimal moneyOut) {
            this.moneyOut = moneyOut;
        }
    }

    public BigDecimal getWalletBalance() {
        return walletBalance;
    }

    public void setWalletBalance(BigDecimal walletBalance) {
        this.walletBalance = walletBalance;
    }

    public BigDecimal getTotalReceived() {
        return totalReceived;
    }

    public void setTotalReceived(BigDecimal totalReceived) {
        this.totalReceived = totalReceived;
    }

    public BigDecimal getTotalSent() {
        return totalSent;
    }

    public void setTotalSent(BigDecimal totalSent) {
        this.totalSent = totalSent;
    }

    public long getTotalTransactions() {
        return totalTransactions;
    }

    public void setTotalTransactions(long totalTransactions) {
        this.totalTransactions = totalTransactions;
    }

    public List<MonthlyTrend> getMonthlyTrends() {
        return monthlyTrends;
    }

    public void setMonthlyTrends(List<MonthlyTrend> monthlyTrends) {
        this.monthlyTrends = monthlyTrends;
    }

    public List<TransactionResponse> getRecentTransactions() {
        return recentTransactions;
    }

    public void setRecentTransactions(List<TransactionResponse> recentTransactions) {
        this.recentTransactions = recentTransactions;
    }
}
