#include <stdbool.h>
#include <stddef.h>   /* NULL, ptrdiff_t */
#include <stdio.h>

bool extremes(const int *w, int n, const int **lo, const int **hi);
void report(const char *label, const int *w, int n);

int main(void) {
    int night[] = {1200, 450, 9800, 3100, 700};
    int single[] = {700};
    int ties[] = {450, 9800, 450, 9800};

    report("night", night, sizeof night / sizeof night[0]);
    report("single", single, 1);
    report("ties", ties, 4);
    report("empty", night, 0);
    report("null", NULL, 3);
    return 0;
}

void report(const char *label, const int *w, int n) {
    const int *lo = NULL;    /* will point AT the lightest element */
    const int *hi = NULL;    /* will point AT the heaviest element */

    if (!extremes(w, n, &lo, &hi)) {
        printf("%s: no weights\n", label);
        return;
    }
    /* print the lightest and heaviest values and their positions.
       The value is what the pointer points at; the position is how far
       it is from the start of the array (pointer subtraction, %td). */
	printf("%s: lightest %d at %td, heaviest %d at %td\n", label, *lo, lo - w, *hi, hi - w);
}

bool extremes(const int *w, int n, const int **lo, const int **hi) {
    /* w, lo or hi is NULL, or n < 1 -> return false
       (and write nothing) */
	if (w == NULL || lo == NULL || hi == NULL || n < 1) {
		return false;
	}
    /* Work in local pointers, starting at the first element */
    const int *min = w;
    const int *max = w;

    /* walk with a pointer from the second element to w + n.
       If the current value is smaller than *min, point min at it.
       If it is larger than *max, point max at it. */
	for (const int *p = w + 1; p < w + n; p++) {
		if (*p < *min) {
			min = p;
		}
		if (*p > *max) {
			max = p;
		}
	}
    /* write the answers through lo and hi (one star each),
       then return true */
	*lo = min;
	*hi = max;
	
	return true;
}