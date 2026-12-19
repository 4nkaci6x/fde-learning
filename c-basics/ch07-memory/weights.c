#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

bool push_weight(int **arr, int *count, int *capacity, int value);
bool pallet_summary(const int *grams, int n,
                    int *lightest, int *heaviest, long long *total);

int main(void) {
    int capacity = 2;
    int count = 0;
    int *weights = malloc(capacity * sizeof *weights);
    if (weights == NULL) {
        fprintf(stderr, "Out of memory\n");
        return 1;
    }
	int result;
    int w = 0;
    while ((result = scanf("%d", &w)) == 1) {
        if (!push_weight(&weights, &count, &capacity, w)) {
			fprintf(stderr, "Out of memory\n");
			free(weights);
			return 1;
        }
    }

	/* Why did the loop stop? Anything but EOF means bad data. */
    if (result != EOF) {
        char word[32];
        if (scanf("%31s", word) == 1) {
            fprintf(stderr, "error: bad weight \"%s\" after %d good %s; "
                            "night is incomplete\n",
                    word, count, count == 1 ? "weight" : "weights");
        } else {
            fprintf(stderr, "error: could not read the bad value\n");
        }
        free(weights);
        return 1;
    }

    int lightest = 0;
    int heaviest = 0;
    long long total = 0;
	if (pallet_summary(weights, count, &lightest, &heaviest, &total)) {
		printf("%d %s: lightest %d g, heaviest %d g, total %lld g\n", count, 
			count == 1 ? "weight" : "weights", lightest, heaviest, total );
	} else {
		printf("No weights\n");
	}
	free(weights);
    return 0;
}

bool push_weight(int **arr, int *count, int *capacity, int value) {
    if (*count == *capacity) {
        int new_capacity = *capacity * 2;
        int *bigger = realloc(*arr, new_capacity * sizeof **arr);
		if (bigger == NULL) {
			return false;
		}
		*arr = bigger;
		*capacity = new_capacity;
		printf("(room for %d now)\n", new_capacity);
    }
	(*arr)[*count] = value;
	(*count)++;
    return true;
}

bool pallet_summary(const int *grams, int n,
	int *lightest, int *heaviest, long long *total) {
	if (grams == NULL || n < 1) {
		return false;
	}
	if (lightest == NULL || heaviest == NULL || total == NULL) {
		return false;
	}
	// 1. Work in LOCAL variables, starting from the first package
	int lo = grams[0];
	int hi = grams[0];
	long long sum = 0;

	for (int i = 0; i < n; i++) {
		if (grams[i] < lo) {
			lo = grams[i];
		}
		if (grams[i] > hi) {
			hi = grams[i];
		}
		sum += grams[i];
	}
	// 2. Only now, when everything worked, write the answers out
	*lightest = lo;
	*heaviest = hi;
	*total = sum;
	return true;
}
