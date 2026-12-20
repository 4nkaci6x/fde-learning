#include <stddef.h>   /* NULL, ptrdiff_t */
#include <stdio.h>

int *first_over(int *w, int n, int limit);
void report(const char *label, int *w, int n, int limit);

int main(void) {
    int night[] = {1200, 450, 9800, 3100, 12500};
    int n = sizeof night / sizeof night[0];   /* works here: night is a real array */

    report("match in the middle", night, n, 9000);
    report("no match",            night, n, 20000);
    report("empty (n = 0)",       night, 0, 9000);
    report("NULL array",          NULL,  5, 9000);
    return 0;
}

int *first_over(int *w, int n, int limit) {
    /* guard: if w is NULL or n < 1, return NULL */
	if (w == NULL || n < 1) {
    	return NULL;   /* bad input */
	}
	/* walk from w up to (not including) w + n with a pointer.
	   When the value it points at is > limit, return that pointer. */
	for (int *p = w; p < w + n; p++) {
		if (*p > limit) {
			return p;
		}
	}
	return NULL;
}

void report(const char *label, int *w, int n, int limit) {
    printf("%s (limit %d g): ", label, limit);
    int *found = first_over(w, n, limit);

    /* if found is NULL, print "none over the limit"
	   otherwise print the weight it points at, and its position:
       found - w, the distance in elements from the start */
	if (found == NULL) {
		printf("none over the limit\n");
	} else {
		printf("%d g at position %td\n", *found, found - w);
	}
}