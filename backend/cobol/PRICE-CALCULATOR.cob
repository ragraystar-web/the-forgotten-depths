       IDENTIFICATION DIVISION.
       PROGRAM-ID. PRICE-CALCULATOR.

       DATA DIVISION.
       WORKING-STORAGE SECTION.

       01 UNIT-PRICE        PIC 9(5)V99.
       01 QUANTITY         PIC 9(3).
       01 SUBTOTAL        PIC 9(8)V99.
       01 DISPLAY-SUBTOTAL PIC ZZZ,ZZZ,ZZ9.99.

       PROCEDURE DIVISION.

           DISPLAY "THE FORGOTTEN DEPTHS"
           DISPLAY "PRICE CALCULATOR"
           DISPLAY "------------------------"

           DISPLAY "Enter unit price: "
           ACCEPT UNIT-PRICE

           DISPLAY "Enter quantity: "
           ACCEPT QUANTITY

           COMPUTE SUBTOTAL = UNIT-PRICE * QUANTITY

           MOVE SUBTOTAL TO DISPLAY-SUBTOTAL
           DISPLAY "------------------------"
           DISPLAY "Subtotal: PHP " DISPLAY-SUBTOTAL

           STOP RUN.
