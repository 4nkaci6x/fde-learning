#include <ctype.h>
#include <stdio.h>

void make_upper(char s[]);

int main(void) {
    char name[] = "latte";
    printf("before: %s (sizeof name = %zu)\n", name, sizeof name);
    make_upper(name);
    printf("after:  %s\n", name);
    return 0;
}

void make_upper(char s[]) {
    for (int i = 0; s[i] != '\0'; i++) {
        s[i] = (char)toupper((unsigned char)s[i]);
    }
}