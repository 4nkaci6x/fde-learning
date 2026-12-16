#include <stdbool.h>
#include <stdio.h>

bool pallet_summary(const int *grams, int n,
                    int *lightest, int *heaviest, long long *total);

int main(void) {
    int pallet[] = {1200, 450, 9800, 3100};
    int count = sizeof pallet / sizeof pallet[0];
    int lightest = 0;
    int heaviest = 0;
    long long total = 0;

    if (pallet_summary(pallet, count, &lightest, &heaviest, &total)) {
        printf("Lightest %d g, heaviest %d g, total %lld g\n",
               lightest, heaviest, total);
    }

    // TODO: test a one-package pallet {700}
    // TODO: test an empty pallet (n = 0): print "Pallet empty"
    //       and never print the three variables

    return 0;
}

bool pallet_summary(const int *grams, int n,
                    int *lightest, int *heaviest, long long *total) {
    // 1. Guard checks first, as early returns:
    // TODO: grams is NULL, or n < 1  -> return false
    // TODO: any of the three output pointers is NULL -> return false

    // 2. Work in LOCAL variables, starting from the first package
    int lo = grams[0];
    int hi = grams[0];
    long long sum = 0;

    // TODO: loop over all n packages: update lo, hi and sum

    // 3. Only now, when everything worked, write the answers out
    // TODO: put lo, hi and sum into the caller's variables
    return true;
}