"""L02 and L03. Check the slide calculations on a CPU with PyTorch."""

from math import isclose
import torch


def train_step():
    X = torch.tensor([[1.0], [2.0]])
    Y = torch.tensor([[2.0], [4.0]])
    W = torch.nn.Parameter(torch.tensor([[1.0]]))
    optimizer = torch.optim.SGD([W], lr=0.1)
    optimizer.zero_grad()
    pred = X @ W
    assert pred.shape == Y.shape
    loss = ((pred - Y)**2).mean()
    loss.backward()
    assert loss.item() == 2.5 and W.grad.item() == -5.0
    print("loss, gradient", loss.item(), W.grad.item())
    optimizer.step()
    with torch.no_grad():
        new_loss = ((X @ W - Y)**2).mean().item()
        assert W.item() == 1.5 and new_loss == 0.625
        print("new weight, new loss", W.item(), new_loss)
        # Reuse the old predictions to demonstrate the broadcasting error.
        wrong = pred - Y.flatten()
        assert wrong.shape == (2, 2) and wrong.square().mean().item() == 3.5
        print("broadcast residuals, wrong loss", wrong.tolist(), 3.5)


def attention_check():
    Q = torch.tensor([[0.0, 1.0]])
    K = torch.eye(2)
    V = torch.tensor([[2.0, 0.0], [0.0, 1.0]])
    scores = (Q @ K.T) / (Q.shape[-1] ** 0.5)
    A = scores.softmax(dim=-1)
    assert torch.allclose(A.sum(-1), torch.ones_like(A[:, 0]))
    assert (A @ V).shape == (Q.size(0), V.size(1))
    assert torch.count_nonzero(A @ torch.zeros_like(V)) == 0
    assert isclose(A[0, 0].item(), .33023845, abs_tol=1e-6)
    print("weights, weighted values", A.tolist(), (A @ V).tolist())


if __name__ == "__main__":
    train_step()
    attention_check()
