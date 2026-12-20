#include <stddef.h>   /* NULL */
#include <stdio.h>

void cap_weights(int *w, int n, int max);
void print_weights(const char *label, const int *w, int n);

int main(void) {
    int night[] = {1200, 14500, 9800, 22000, 450};
    int n = sizeof night / sizeof night[0];
    int max = 10000;
   
    print_weights("before", night, n);
    cap_weights(night, n, max);
    print_weights("after ", night, n);

    cap_weights(NULL, 3, max);    /* must not crash */
    cap_weights(night, 0, max);   /* must change nothing */
    return 0;
}

void cap_weights(int *w, int n, int max) {
	if (w == NULL || n < 1) {
		return;
	}
	for (int *p = w; p < w + n; p++) {
		if (*p > max) {
			*p = max;
		}
	}
}

void print_weights(const char *label, const int *w, int n) {
    printf("%s:", label);
	for (const int *p = w; p < w + n; p++) {
		printf(" %d", *p);
	}
	printf("\n");
}