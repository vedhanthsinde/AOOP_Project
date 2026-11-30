package com.paysmart.dto.response;

public class RecipientLookupResponse {

    private boolean exists;
    private String fullName;
    private String email;
    private String walletNumber;

    public RecipientLookupResponse() {
    }

    public RecipientLookupResponse(boolean exists, String fullName, String email, String walletNumber) {
        this.exists = exists;
        this.fullName = fullName;
        this.email = email;
        this.walletNumber = walletNumber;
    }

    public static RecipientLookupResponse notFound() {
        return new RecipientLookupResponse(false, null, null, null);
    }

    public static RecipientLookupResponse found(String fullName, String email, String walletNumber) {
        return new RecipientLookupResponse(true, fullName, email, walletNumber);
    }

    public boolean isExists() {
        return exists;
    }

    public void setExists(boolean exists) {
        this.exists = exists;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getWalletNumber() {
        return walletNumber;
    }

    public void setWalletNumber(String walletNumber) {
        this.walletNumber = walletNumber;
    }
}
