# Data Flow

## Overview

The application uses a simple three-program flow:

- `main.cob` controls the menu loop
- `operations.cob` applies business behavior
- `data.cob` owns the authoritative balance

## Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant MainProgram
    participant Operations
    participant DataProgram

    User->>MainProgram: Start application
    loop Until user chooses exit
        MainProgram->>User: Display menu and prompt
        User->>MainProgram: Enter choice
        alt View Balance
            MainProgram->>Operations: CALL USING "TOTAL "
            Operations->>DataProgram: CALL USING "READ", balance
            DataProgram-->>Operations: Return current balance
            Operations->>User: Display current balance
        else Credit Account
            MainProgram->>Operations: CALL USING "CREDIT"
            Operations->>User: Prompt for credit amount
            User->>Operations: Enter amount
            Operations->>DataProgram: CALL USING "READ", balance
            DataProgram-->>Operations: Return current balance
            Operations->>Operations: Add amount
            Operations->>DataProgram: CALL USING "WRITE", new balance
            Operations->>User: Display credited balance
        else Debit Account
            MainProgram->>Operations: CALL USING "DEBIT "
            Operations->>User: Prompt for debit amount
            User->>Operations: Enter amount
            Operations->>DataProgram: CALL USING "READ", balance
            DataProgram-->>Operations: Return current balance
            alt Sufficient funds
                Operations->>Operations: Subtract amount
                Operations->>DataProgram: CALL USING "WRITE", new balance
                Operations->>User: Display debited balance
            else Insufficient funds
                Operations->>User: Display insufficient funds
            end
        else Invalid Menu Choice
            MainProgram->>User: Display invalid choice message
        else Exit
            MainProgram->>MainProgram: Set continue flag to NO
        end
    end
    MainProgram->>User: Display goodbye message
```

## State Flow

| Step | Owner | Behavior |
|---|---|---|
| Initialization | `DataProgram` | Sets the initial `STORAGE-BALANCE` to `1000.00`. |
| Read balance | `Operations` through `DataProgram` | Requests the authoritative balance before displaying or updating it. |
| Credit flow | `Operations` then `DataProgram` | Reads balance, adds amount, writes updated balance back to storage. |
| Debit flow | `Operations` then `DataProgram` | Reads balance, checks available funds, writes only when debit is allowed. |
| Exit flow | `MainProgram` | Stops the loop without touching stored balance. |

## Modernization Takeaways

- `DataProgram` maps naturally to a repository or store boundary in Node.js.
- `Operations` should become testable domain services instead of handling raw CLI I/O directly.
- `MainProgram` maps to a CLI runner or menu controller.
