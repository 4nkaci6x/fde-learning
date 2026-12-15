#include <stdio.h>

int max_index(int values[], int n);

int main(void) {
	char codes[5][4] = {"ESP", "LAT", "CLD", "DRP", "MUF"};
	int prices[5] = {325, 475, 425, 275, 350};
	int count = sizeof codes / sizeof codes[0];

	int index = max_index(prices, count);
	if (index == -1) {
		printf("There must be at least 1 value in the array.\n");
		return 1;
	}
	printf("The most expensive item is %s at $%d.%02d\n", codes[index], prices[index] / 100, prices[index] % 100);

	return 0;
}

int max_index(int values[], int n) {
	if (n <= 0) {
		return -1;
	}
	int best = 0;
	for (int i = 1; i < n; i++) {
		if (values[i] > values[best]) {
			best = i;
		}
	}
	return best;
}