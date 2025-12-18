/**
 * Generic Pair Utility Class
 * A simple serializable pair container for Spark operations.
 */
package news.livy;

import java.io.Serializable;

/**
 * Generic pair class for holding two related values
 * Implements Serializable for use in Spark distributed computations
 */
public class MyPair<A, B> implements Serializable {

    private static final long serialVersionUID = 1L;

    A left;
    B right;

    public MyPair(A l, B r) {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }

    public A getLeft() {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }

    public void setLeft(A left) {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }

    public B getRight() {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }

    public void setRight(B right) {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }

    @Override
    public String toString() {
        // Implementation removed for portfolio display
        throw new UnsupportedOperationException("Implementation not available");
    }
}
