#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *trimmed_copy(const char *raw);
void show(const char *raw);

int main(void) {
    show("west    ");
    show("EAST");
    show("    ");
    show("");
    return 0;
}

void show(const char *raw) {
    char *copy = trimmed_copy(raw);
    if (copy == NULL) {
        printf("Out of memory\n");
        return;
    }
    printf("'%s' -> '%s'\n", raw, copy);
    // free the copy (show is done with it)
    free(copy);
}

char *trimmed_copy(const char *raw) {
    // 1. Find where the text ends, without changing raw
    const char *end = raw;
    // walk end forward to the '\0'
    while (*end != '\0') {end++;}
    // step end back over trailing spaces (safe check first: end > raw)
    while (end > raw && *(end - 1) == ' ') {end--;}
    // 2. How many characters to keep
    size_t len = end - raw; /* pointer subtraction */

    // 3. Exactly len + 1 bytes (the + 1 is for '\0')
    char *copy = malloc(len + 1);
    // if malloc failed, return NULL
    if (copy == NULL) {return NULL;}
    // 4. Copy len characters, then end the copy with '\0'
    memcpy(copy, raw, len); // needs string.h
    // alternative for memcpy: loop i from 0 to len - 1: copy[i] = raw[i];
    // put '\0' at copy[len]
    copy[len] = '\0';

    return copy;
}