import Account from '../../src/models/account.js';

describe('Account', () => {
  describe('constructor', () => {
    test('should initialize with default balance 1000.00', () => {
      const account = new Account();
      expect(account.getBalance()).toBe('1000.00');
    });

    test('should initialize with custom balance', () => {
      const account = new Account('2500.50');
      expect(account.getBalance()).toBe('2500.50');
    });

    test('should handle numeric initial balance', () => {
      const account = new Account(1500.75);
      expect(account.getBalance()).toBe('1500.75');
    });
  });

  describe('getBalance', () => {
    test('should return balance formatted to 2 decimal places', () => {
      const account = new Account('1234.56');
      expect(account.getBalance()).toBe('1234.56');
    });

    test('should format single decimal to 2 places', () => {
      const account = new Account('100.5');
      expect(account.getBalance()).toBe('100.50');
    });

    test('should format integer to 2 decimal places', () => {
      const account = new Account('1000');
      expect(account.getBalance()).toBe('1000.00');
    });
  });

  describe('setBalance', () => {
    test('should update balance to new value', () => {
      const account = new Account();
      account.setBalance('2000.00');
      expect(account.getBalance()).toBe('2000.00');
    });
  });

  describe('credit', () => {
    test('should add amount to balance', () => {
      const account = new Account('1000.00');
      const newBalance = account.credit('500.00');
      expect(newBalance).toBe('1500.00');
      expect(account.getBalance()).toBe('1500.00');
    });

    test('should maintain precision with small amounts', () => {
      const account = new Account('100.00');
      account.credit('0.01');
      expect(account.getBalance()).toBe('100.01');
    });

    test('should handle multiple credit operations', () => {
      const account = new Account('1000.00');
      account.credit('100.50');
      account.credit('200.25');
      account.credit('50.10');
      expect(account.getBalance()).toBe('1350.85');
    });

    test('should maintain precision with 0.10 additions', () => {
      const account = new Account('1000.00');
      account.credit('0.10');
      account.credit('0.10');
      account.credit('0.10');
      expect(account.getBalance()).toBe('1000.30');
    });
  });

  describe('debit', () => {
    test('should subtract amount when sufficient funds exist', () => {
      const account = new Account('1000.00');
      const result = account.debit('300.00');
      expect(result.success).toBe(true);
      expect(result.balance).toBe('700.00');
      expect(account.getBalance()).toBe('700.00');
    });

    test('should reject debit when insufficient funds', () => {
      const account = new Account('1000.00');
      const result = account.debit('1500.00');
      expect(result.success).toBe(false);
      expect(result.balance).toBe('1000.00');
      expect(account.getBalance()).toBe('1000.00');
    });

    test('should succeed when debit amount equals balance', () => {
      const account = new Account('1000.00');
      const result = account.debit('1000.00');
      expect(result.success).toBe(true);
      expect(result.balance).toBe('0.00');
    });

    test('should fail when debit exceeds balance by 0.01', () => {
      const account = new Account('100.00');
      const result = account.debit('100.01');
      expect(result.success).toBe(false);
      expect(result.balance).toBe('100.00');
    });

    test('should maintain precision with small debits', () => {
      const account = new Account('100.00');
      const result = account.debit('0.01');
      expect(result.success).toBe(true);
      expect(result.balance).toBe('99.99');
    });

    test('should handle multiple debit operations', () => {
      const account = new Account('1000.00');
      account.debit('100.50');
      account.debit('200.25');
      account.debit('50.10');
      expect(account.getBalance()).toBe('649.15');
    });
  });

  describe('hasSufficientFunds', () => {
    test('should return true when balance exceeds amount', () => {
      const account = new Account('1000.00');
      expect(account.hasSufficientFunds('500.00')).toBe(true);
    });

    test('should return true when balance equals amount', () => {
      const account = new Account('1000.00');
      expect(account.hasSufficientFunds('1000.00')).toBe(true);
    });

    test('should return false when balance is less than amount', () => {
      const account = new Account('1000.00');
      expect(account.hasSufficientFunds('1500.00')).toBe(false);
    });

    test('should handle edge case with 0.01 difference', () => {
      const account = new Account('100.00');
      expect(account.hasSufficientFunds('100.01')).toBe(false);
      expect(account.hasSufficientFunds('99.99')).toBe(true);
    });
  });

  describe('integration scenarios', () => {
    test('should handle credit then debit sequence', () => {
      const account = new Account('1000.00');
      account.credit('500.00');
      expect(account.getBalance()).toBe('1500.00');
      
      const debitResult = account.debit('300.00');
      expect(debitResult.success).toBe(true);
      expect(account.getBalance()).toBe('1200.00');
    });

    test('should maintain precision through multiple operations', () => {
      const account = new Account('1000.00');
      account.credit('0.33');
      account.credit('0.33');
      account.credit('0.34');
      expect(account.getBalance()).toBe('1001.00');
    });
  });
});
