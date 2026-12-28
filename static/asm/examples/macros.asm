; #define gives a name to a piece of text, optionally with parameters.
; " \ " separates statements inside a macro.
; #ifdef includes or leaves out lines at build time and emits no code.

#define WITH_STARS              ; comment out and re-assemble

#define PUTC    0f809h
#define PUTS    0f818h
#define MONITOR 0f86ch

#define PRINT(str) lxi h, str \ call PUTS
#define CHAR(ch)   mvi c, ch \ call PUTC
#define NEWLINE    CHAR(13) \ CHAR(10)

    org 0100h

start:
    NEWLINE
#ifdef WITH_STARS
    CHAR('*') \ CHAR(' ')
#endif
    PRINT(hello)
    NEWLINE
    jmp MONITOR

hello: db "HELLO FROM MACROS", 0
