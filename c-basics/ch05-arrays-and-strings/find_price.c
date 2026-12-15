#include <ctype.h>
#include <stdbool.h>
#include <stdio.h>
#include <string.h>

bool equals_ignore_case(const char a[], const char b[]);
int find_index(char codes[][4], int n, const char code[]);

int main(void) {
	char codes[5][4] = {"ESP", "LAT", "CLD", "DRP", "MUF"};
	int prices[5] = {325, 475, 425, 275, 350};
	char code[16];
	int count = sizeof codes / sizeof codes[0];

	printf("Menu code: ");
	if (fgets(code, sizeof code, stdin) == NULL) {		
		printf("Needs a product code to run\n");
		return 1;
	}
	code[strcspn(code, "\n")] = '\0';
	int index = find_index(codes, count, code);
	if (index == -1) {
		printf("No item with code %s\n", code);
		return 1;
	}
	printf("%s costs $%d.%02d\n", codes[index],
	prices[index] / 100, prices[index] % 100);
	return 0;
}

bool equals_ignore_case(const char a[], const char b[]) {
	int i = 0;
	while (a[i] != '\0' && b[i] != '\0') {
		if (tolower((unsigned char)a[i]) != tolower((unsigned char)b[i])) {
			return false;
		}
		i++;
	}
	return a[i] == b[i];
}

int find_index(char codes[][4], int n, const char code[]) {
	for (int i = 0; i < n; i++) {
		if (equals_ignore_case(code, codes[i])) {
			return i;
		}
	}
	return -1;
}
