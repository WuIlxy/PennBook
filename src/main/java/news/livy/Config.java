/**
 * Spark Configuration Constants
 * Configuration values for local Spark execution and parallelism.
 */
package news.livy;

/**
 * Configuration for SparkConnector
 */
public class Config {
    /** Local Spark master URL (uses all available cores) */
    public static String LOCAL_SPARK = "local[*]";

    /** Default number of partitions for RDD operations */
    public static int PARTITIONS = 5;
}
