#include <stdio.h>

int main(void) {
	const int MAX_WAIT = 30;
	const int BUDGET = 120;
	int attempt = 1;
	int wait = 1;
	int total = 0;
	
	while (total + wait <= BUDGET) {
		total += wait;
		printf("attempt %d: wait %ds (total %ds)\n", attempt, wait, total);
		attempt++;
		wait = wait * 2 > MAX_WAIT ? MAX_WAIT : wait * 2;
	}

	return 0;
}
