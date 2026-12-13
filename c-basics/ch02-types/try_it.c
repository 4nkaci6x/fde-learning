#include <stdio.h>

int main(void) {
	int ounces = 28;
	printf("%d lb %d oz\n", ounces / 16, ounces % 16);
	printf("The average of %d + %d + %d is %.2f", 325, 475, 275, (double)(325 + 475 + 275) / 3);
	return 0;
}