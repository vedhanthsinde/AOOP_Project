package com.paysmart.util;

import java.security.SecureRandom;

/**
 * Utility class demonstrating STATIC METHODS and ENCAPSULATION for unique identifiers.
 */
public final class WalletNumberGenerator {

    private static final SecureRandom RANDOM = new SecureRandom();
    private static final String PREFIX = "PS";

    // Private constructor to prevent direct instantiation
    private WalletNumberGenerator() {
    }

    /**
     * Generates a 12-digit human-readable wallet identifier formatted as PS-XXXX-XXXX.
     */
    public static String generateWalletNumber() {
        int part1 = 1000 + RANDOM.nextInt(9000);
        int part2 = 1000 + RANDOM.nextInt(9000);
        return String.format("%s-%04d-%04d", PREFIX, part1, part2);
    }
}
