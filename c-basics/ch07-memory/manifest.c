#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *trimmed_copy(const char *raw);
void free_lines(char **lines, int count);

int main(void) {
    char buf[64];
    int capacity = 2;
    int count = 0;
    char **lines = malloc(capacity * sizeof *lines);   /* array of char * */
    if (lines == NULL) {
        fprintf(stderr, "Out of memory\n");
        return 1;
    }

    while (fgets(buf, sizeof buf, stdin) != NULL) {
        // TODO: remove the '\n' that fgets keeps (strcspn, chapter 5)
		buf[strcspn(buf, "\n")] = '\0';
        // make a trimmed copy of buf.
		// If it failed: print to stderr, free_lines(lines, count), return 1
		char *copy = trimmed_copy(buf);
        if (copy == NULL) {
            fprintf(stderr, "Out of memory\n");
            free_lines(lines, count);
            return 1;
        }

        if (count == capacity) {
            int new_capacity = capacity * 2;
            char **bigger = realloc(lines, new_capacity * sizeof *lines);
            // if bigger is NULL: free the copy you just made
            // (it isn't in the array yet!), free_lines(lines, count),
            // print to stderr, return 1
			if (bigger == NULL) {
                free(copy);
                free_lines(lines, count);
                fprintf(stderr, "Out of memory\n");
                return 1;
            }
            // lines = bigger; capacity = new_capacity;
			lines = bigger;
            capacity = new_capacity;
        }

        // store the copy in the next slot, then add 1 to count
		lines[count] = copy;
		count++;
    }

    // print each line numbered from 1, in quotes:  1: 'west'
	for (int i = 0; i < count; i++) {
        printf("%d: '%s'\n", i + 1, lines[i]);
    }

    free_lines(lines, count);
    lines = NULL;
    return 0;
}

/* Frees every string the array points to, then the array itself.
   Strings first: once the array is freed, their addresses are gone. */
void free_lines(char **lines, int count) {
    // if lines is NULL, return (free(NULL) is safe, but the loop isn't)
	if (lines == NULL) {
		return;
	}
    // free lines[0] .. lines[count - 1]
	for (int i=0; i < count; i++) {
		free(lines[i]);
	}
    // free the array
	free(lines);
}

/* Returns a new string without trailing spaces; the caller must free it. */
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