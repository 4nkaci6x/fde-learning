#include <stdio.h>

void swap(int *x, int *y);

int main(void) {
	int m = 1;
	int n = 2;
	printf("Before the swap: m = %d, n = %d\n", m, n);
	swap(&m, &n);
	printf("After the swap:  m = %d, n = %d\n", m, n);
	return 0;
}

void swap(int *x, int *y) {
	int temp = *x;
	*x = *y;
	*y = temp;
}