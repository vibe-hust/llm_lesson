"""One fixed prefix probability and one scalar noise-prediction example."""
import math

# P(A), P(B | A), P(C | A, B) for the observed tokens
PROBS = [0.5, 0.8, 0.25]
CLEAN = 1.0
ALPHA_BAR = 0.64
NOISE = -0.5      # one illustrative draw, known during training
ESTIMATE = -0.4   # one illustrative prediction from a denoiser


def score(probs):
    if not probs or not all(0 < p <= 1 for p in probs):
        raise ValueError("Provide positive probabilities up to 1.")
    loss = -sum(math.log(p) for p in probs) / len(probs)
    return math.prod(probs), loss


def mix(clean, alpha_bar, noise):
    return math.sqrt(alpha_bar) * clean + math.sqrt(1 - alpha_bar) * noise


def recover(noisy, alpha_bar, estimate):
    return (noisy - math.sqrt(1 - alpha_bar) * estimate) / math.sqrt(alpha_bar)


if __name__ == "__main__":
    joint, loss = score(PROBS)
    noisy = mix(CLEAN, ALPHA_BAR, NOISE)
    recovered = recover(noisy, ALPHA_BAR, ESTIMATE)
    print(f"AR prefix probability = {joint:.4f}")
    print(f"Mean loss (nats) = {loss:.4f}")
    print(f"Noisy value = {noisy:.4f}")
    print(f"Estimated clean value = {recovered:.4f}")
    print(f"Absolute error = {abs(recovered - CLEAN):.4f}")
