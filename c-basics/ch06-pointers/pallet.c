#include <stdbool.h>
#include <stdio.h>

bool pallet_summary(const int *grams, int n,
                    int *lightest, int *heaviest, long long *total);

void report(const char *label, const int *grams, int n);

int main(void) {
    int pallet[] = {1200, 450, 9800, 3100};
    int single[] = {700};
   
    report("Full pallet", pallet, 4);
    report("One package", single, 1);
    report("Empty pallet", pallet, 0);   // same array, but n = 0
    return 0;
}

bool pallet_summary(const int *grams, int n,
                    int *lightest, int *heaviest, long long *total) {
    // 1. Guard checks first, as early returns:
    if (grams == NULL || n < 1) {
        return false;
    }
    if (lightest == NULL || heaviest == NULL || total == NULL) {
        return false;
    }
    // 2. Work in LOCAL variables, starting from the first package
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
    // 3. Only now, when everything worked, write the answers out
    *lightest = lo;
    *heaviest = hi;
    *total = sum;
    return true;
}

void report(const char *label, const int *grams, int n) {
    int lightest = 0;
    int heaviest = 0;
    long long total = 0;

    if (pallet_summary(grams, n, &lightest, &heaviest, &total)) {
        printf("%s: lightest %d g, heaviest %d g, total %lld g\n",
               label, lightest, heaviest, total);
    } else if (n == 0) {
        printf("%s: pallet empty\n", label);
    }
}