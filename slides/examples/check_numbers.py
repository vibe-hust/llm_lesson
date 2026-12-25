"""Check the illustrative calculations in the slides. Only Python 3 is needed."""

from math import exp, isclose, log, sqrt


def check(label, result, target):
    assert isclose(result, target, abs_tol=0.0005), (label, result, target)
    print(label, round(result, 5))


def main():
    for lr, expected in [(0.1, 0.16), (0.25, 4), (0.3, 7.84)]:
        check(f"L01 loss at learning rate {lr}", (2 * (1 + 8 * lr) - 4)**2, expected)
    loss = lambda w: sum((w*x-y)**2 for x in (1, 2) for y in (2, 4))/4
    check("L02 broadcast loss", loss(1), 3.5)
    check("L02 minimum broadcast loss", loss(1.8), 1.9)
    first = 1/(1+exp(1/sqrt(2)))
    check("L03 first attention weight", first, .330)
    check("L03 first output coordinate", 2*first, .660)
    check("L05 mean cross entropy in nats", -log(.5*.8*.25)/3, .7675)
    check("L05 second token probability at T=0.5", 1/(1+exp(-log(3)/.5)), .9)
    for n, d in [(1, 20), (2, 10), (4, 5)]:
        check(f"L06 FLOPs for {n}B parameters", 6*n*10**9*d*10**9, 1.2e20)
    check("L08 DPO loss", log(1+exp(-(log(4)-log(2)))), .405)
    similarity = [[.9, .2, .1], [.3, .5, .7], [.1, .4, .8]]
    for matrix, k, goal in [(similarity, 1, 2/3), (similarity, 2, 1), (list(zip(*similarity)), 1, 1)]:
        hits = sum(i in sorted(range(3), key=row.__getitem__, reverse=True)[:k]
                   for i, row in enumerate(matrix))
        check(f"L09 recall at {k}", hits/3, goal)
    for power, target in [(.64, .925), (.04, .510)]:
        noisy = sqrt(power) + sqrt(1-power)*(-.5)
        recovered = (noisy - sqrt(1-power)*(-.4))/sqrt(power)
        check(f"L10 clean estimate at retained power {power}", recovered, target)
    check("L10 deterministic DDIM update", .9*.925 + sqrt(.19)*(-.4), .658)
    for length, batch, target in [(1024, 1, 24), (2048, 2, 96), (3072, 1, 72)]:
        check("L11 KV cache in MiB", 2*12*batch*length*8*64*2/1024**2, target)
    check("L11 decode tokens per second", (41-1)/(2.4-.4), 20)
    check("L12 extra output tokens", 1200-400, 800)
    a, b, c = "11100000", "11110100", "11011111"
    assert [s.count("1") for s in [a, b, c]] == [3, 5, 7]
    assert [i+1 for i, (x, y) in enumerate(zip(b, c)) if x > y] == [3]
    check("L16 cost per net additional pass", (1600-800)/(c.count("1")-b.count("1")), 400)


if __name__ == "__main__":
    main()
