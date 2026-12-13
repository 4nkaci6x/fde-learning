#include <stdio.h>

int main(void) {
	int bill;
	int people;
	printf("How much is the bill in cents? ");
	if (scanf("%d", &bill) != 1) {
		printf("That is not a number.\n");
		return 1;
	}
	if (bill < 0 || bill > 1000000) {
		printf("Enter 0 to 1000000\n");
		return 1;
	}
	printf("How many people? ");
	if (scanf("%d", &people) != 1) {
		printf("That is not a number\n");
		return 1;
	}
	if (people <= 0) {
		printf("Number of people must be at least 1.\n");
		return 1;
	}
	int bill_per_person = bill / people;
	int remainder = bill % people;

	printf("Each person will pay $%d.%02d, with %d %s left over.\n", bill_per_person / 100, bill_per_person % 100, remainder, remainder == 1 ? "cent" : "cents");
	return 0;
}