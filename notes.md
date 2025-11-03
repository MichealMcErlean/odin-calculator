# layout
screen
clearall    backspace
7   8   9   /
4   5   6   *
1   2   3   -
.   0   =   +

# states
READY1: 1stOp, oper, 2ndOp empty
    waiting for input
    enter numbers into Screen
    end by CE
        empty all variables
        clear Screen
        go back to top
     or an operator
        Write Screen to 1stOp
        Write operator to oper
        clear Screen
        Go to READY2
READY2: 1stOp & oper full, 2ndOp empty
    waiting for input
    enter numbers into Screen
    end by CE
        empty all variables
        clear Screen
        go back to top
    or equals
        write Screen to 2ndOp
        send vars to Operation for result

# Problem
If the screen is currently showing the result of an operation (whether triggered by 'equals' or an operator button), then attempts to make further input add to that result, rather than clearing the screen and starting fresh.
DESIRED BEHAVIOUR:
    If the result of an operation is being shown, new input should clear the result before proceeding.
SOLUTION: Set a flag when printing a result so that the next input will first clear the input and unset the flag.
