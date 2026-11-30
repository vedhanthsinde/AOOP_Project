package com.paysmart.service;

import com.paysmart.entity.Transaction;
import com.paysmart.entity.TransactionType;

/**
 * Generic TransactionProcessor interface demonstrating POLYMORPHISM and STRATEGY PATTERN.
 * Different financial actions (Top-Up vs Transfer) provide distinct processing strategies.
 *
 * @param <T> Request payload type
 */
public interface TransactionProcessor<T> {

    TransactionType getSupportedType();

    Transaction execute(String initiatorEmail, T request);
}
