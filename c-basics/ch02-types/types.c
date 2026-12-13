#include <stdio.h>
#include <stdbool.h>

int main(void) {
	printf("%d\n", 7 / 2);
	printf("%d\n", -7 / 2);
	printf("%.2f\n", (double)(7 / 2));
	printf("%.2f\n", (double)7 / 2);
	printf("%zu\n", sizeof(long));
	printf("%d\n", 'B' - 'A');
	printf("%d\n", 10 > 3 > 1);
	printf("%zu %zu %zu %zu", sizeof(int), sizeof(double), sizeof(char), sizeof(bool));
	return 0;
}