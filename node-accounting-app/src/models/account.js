import Decimal from 'decimal.js';

// Configure Decimal for financial precision
// PIC 9(6)V99 = max 999999.99, 2 decimal places
Decimal.set({
  precision: 8,
  rounding: Decimal.ROUND_HALF_UP
});

/**
 * Account domain model with Decimal-based arithmetic
 * Preserves COBOL PIC 9(6)V99 numeric behavior
 */
class Account {
  /**
   * Create an Account instance
   * @param {string|number} balance - Initial balance (default: '1000.00')
   */
  constructor(balance = '1000.00') {
    this._balance = new Decimal(balance);
  }

  /**
   * Get current balance as formatted string
   * @returns {string} Balance formatted to 2 decimal places
   */
  getBalance() {
    return this._balance.toFixed(2);
  }

  /**
   * Set balance to a new value
   * @param {string|number} amount - New balance amount
   */
  setBalance(amount) {
    this._balance = new Decimal(amount);
  }

  /**
   * Credit (add) amount to balance
   * Equivalent to COBOL: ADD AMOUNT TO FINAL-BALANCE
   * @param {string|number} amount - Amount to credit
   * @returns {string} New balance after credit
   */
  credit(amount) {
    const creditAmount = new Decimal(amount);
    this._balance = this._balance.plus(creditAmount);
    return this.getBalance();
  }

  /**
   * Debit (subtract) amount from balance if sufficient funds exist
   * Equivalent to COBOL: IF FINAL-BALANCE >= AMOUNT SUBTRACT AMOUNT FROM FINAL-BALANCE
   * @param {string|number} amount - Amount to debit
   * @returns {Object} { success: boolean, balance: string }
   */
  debit(amount) {
    const debitAmount = new Decimal(amount);
    
    if (this._balance.greaterThanOrEqualTo(debitAmount)) {
      this._balance = this._balance.minus(debitAmount);
      return { success: true, balance: this.getBalance() };
    }
    
    return { success: false, balance: this.getBalance() };
  }

  /**
   * Check if balance is sufficient for a given amount
   * @param {string|number} amount - Amount to check
   * @returns {boolean} True if sufficient funds, false otherwise
   */
  hasSufficientFunds(amount) {
    const checkAmount = new Decimal(amount);
    return this._balance.greaterThanOrEqualTo(checkAmount);
  }
}

export default Account;
