#include <stdio.h>

int main(void) {
	printf("health check: ");
	return 2;
}

// Run the ff in the terminal. Try both return 0; and return 2;(anything other than 0)
// Don't forget to recompile each time before running the terminal command.
// $ if ./status.exe; then echo "HEALTHY"; else echo "UNHEALTHY"; fi