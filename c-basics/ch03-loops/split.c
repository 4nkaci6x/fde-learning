#include <stdio.h>

int main(void) {
	int bill = 0;
	int people = 0;
	printf("How much is the bill in cents? ");
	while ((scanf("%d", &bill) != 1) || (bill < 0 || bill > 1000000)) {
		int ch;
		while ((ch = getchar()) != '\n' && ch != EOF) {
			// throw away the rest of the bad line
		}
		if (ch == EOF) {
			printf("\nNo valid bill entered before input ended. Exiting.\n");
			return 1;
		}
		printf("Please type a number between 0 and 1000000: ");
	}
	
	printf("How many people? ");
	while ((scanf("%d", &people) != 1) || (people < 1)) {
		int ch;
		while ((ch = getchar()) != '\n' && ch != EOF) {
			// throw away the rest of the bad line
		}
		if (ch == EOF) {
			printf("\nNo valid number of people entered before input ended. Exiting.\n");
			return 1;
		}
		printf("Please type a number that is at least 1: ");
	}
	
	int bill_per_person = bill / people;
	int remainder = bill % people;

	printf("Each person will pay $%d.%02d, with %d %s left over.\n", bill_per_person / 100, bill_per_person % 100, remainder, remainder == 1 ? "cent" : "cents");
	return 0;
}