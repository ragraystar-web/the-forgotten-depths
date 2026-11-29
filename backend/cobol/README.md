
# COBOL Business Logic

This directory contains the COBOL programs used for pricing
calculations in The Forgotten Depths bookstore application.

COBOL is integrated with the Node.js backend to handle subtotal
calculations during checkout.

## Programs

### PRICE-CALCULATOR.cob

Interactive calculator used for manual price and quantity input.

- Accepts unit price from the user.
- Accepts quantity from the user.
- Calculates the subtotal.
- Displays the result in Philippine peso-style numeric format.

Compile:

```bash
cobc -x -o price-calculator backend/cobol/PRICE-CALCULATOR.cob
```

Run:

```bash
./price-calculator
```

### PRICE-CALCULATOR-BATCH.cob

Batch calculator used by the Node.js backend.

- Accepts unit price through standard input.
- Accepts quantity through standard input.
- Calculates the subtotal.
- Returns a numeric result for Node.js processing.

Compile:

```bash
cobc -x -o price-calculator-batch backend/cobol/PRICE-CALCULATOR-BATCH.cob
```

Test:

```bash
printf "350\n10\n" | ./price-calculator-batch
```

Expected output:

```text
3500.00
```

## Node.js Integration

The `cobolCalculator.js` file serves as a bridge between the Node.js
backend and the compiled COBOL batch calculator.

It uses the Node.js child process functionality to:

- Execute the compiled COBOL program.
- Pass unit price and quantity through standard input.
- Capture the subtotal returned through standard output.
- Convert the result into a JavaScript numeric value.

## Checkout Process

1. React sends the checkout request to the Express backend.
2. Node.js validates cart items and quantities.
3. Node.js checks available inventory.
4. The COBOL program calculates each item subtotal.
5. Node.js receives the calculated subtotal.
6. Node.js accumulates the order total.
7. Inventory is deducted after successful validation.
8. The completed order is returned to React.

## Responsibilities

**COBOL**
- Calculates item subtotals.

**Node.js / Express**
- Validates cart items.
- Checks inventory.
- Accumulates order totals.
- Deducts stock.
- Handles API requests and responses.

**React**
- Displays the bookstore catalog.
- Manages the shopping cart.
- Displays checkout review.
- Displays order confirmation.

## Project Limitations

- The bookstore is a proof-of-concept application.
- Inventory is stored in memory.
- Inventory resets when the backend restarts.
- No actual payment processing is implemented.
