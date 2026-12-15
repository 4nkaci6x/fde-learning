#include <stdio.h>

int read_int(int min, int max);

int main(void) {
	int bill = 0;
	int people = 0;
	printf("How much is the bill in cents? ");
	bill = read_int(0, 1000000);
	if (bill == -1) {
		printf("\nNo valid bill entered before input ended. Exiting.\n");
		return 1;
	}
	
	printf("How many people split this bill? ");
	people = read_int(1, 100);
	if (people == -1) {
		printf("\nNo valid number of people entered before input ended. Exiting.\n");
		return 1;
	}

	int bill_per_person = bill / people;
	int remainder = bill % people;

	printf("Each person will pay $%d.%02d, with %d %s left over.\n", bill_per_person / 100, bill_per_person % 100, remainder, remainder == 1 ? "cent" : "cents");
	return 0;
}

int read_int(int min, int max) {
	int value = 0;
	while ((scanf("%d", &value) != 1) || (value < min || value > max)) {
		int ch;
		while ((ch = getchar()) != '\n' && ch != EOF) {
			// throw away the rest of the bad line
		}
		if (ch == EOF) {
			return -1;
		}
		printf("Please enter a number between %d and %d inclusive: ", min, max);
	}
	return value;
}

// To send separate lines through a pipe, use printf, which understands \n (plain echo doesn't, reliably)
// printf "%s\n" -5 2000 0 3 | ./build/split.exe; echo $?
// printf "%s\n" prints each value followed by a newline. Run it, and you should get 0.