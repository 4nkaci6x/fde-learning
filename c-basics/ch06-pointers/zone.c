#include <ctype.h>
#include <stdbool.h>
#include <stdio.h>

void trim_right(char *s);
bool equals_ignore_case(const char *a, const char *b);
bool find_rate(const char *zone, int *cents_per_kg);
void ship(char *raw, int kg);

int main(void) {
	// char arrays, because trim_right writes a '\0' into the string. String
	// literals are read-only: trimming one through a pointer is undefined behavior.
    char west[]  = "west    ";
    char east[]  = "EAST";
    char blank[] = "    ";
    char mars[]  = "mars  ";
	char empty[] = "";

    ship(west, 12);
    ship(east, 12);
    ship(blank, 12);
    ship(mars, 12);
	ship(empty, 12);
    return 0;
}

void trim_right(char *s) {
    char *end = s;
    // move end forward until it points at the '\0'
	while (*end != '\0') {
		end += 1;
	}
    // while end is past the start (end > s) AND the character
    // just before end is a space: step end back one.
    // The character just before end is *(end - 1).
	while(end > s && *(end - 1) == ' ') {
		end -= 1;
	}
    // write '\0' where end now points
	*end = '\0';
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

bool find_rate(const char *zone, int *cents_per_kg) {
    const char *zones[] = {"EAST", "WEST", "NORTH", "SOUTH"};
    const int rates[] = {125, 140, 160, 110};
    int count = sizeof zones / sizeof zones[0];

    // loop over the zones. On a match, write the rate
    // through cents_per_kg and return true.
	for (int i = 0; i < count; i++) {
		if (equals_ignore_case(zone, zones[i])) {
			*cents_per_kg = rates[i];
			return true;
		}
	}
    return false;
}

void ship(char *raw, int kg) {
    trim_right(raw);
    int rate = 0;
    if (!find_rate(raw, &rate)) {
        printf("Unknown zone: '%s'\n", raw);
        return;
    }
    int cents = rate * kg;
    printf("%s, %d kg: $%d.%02d\n", raw, kg, cents / 100, cents % 100);
}